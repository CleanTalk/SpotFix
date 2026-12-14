const SPOTFIX_NATIVE_SCREENSHOT_SETTLE_DELAY = 300;
const SPOTFIX_SCREENSHOT_ERROR = 'Screenshot is blocked by the site\'s security rules.';
const SPOTFIX_SCREENSHOT_TIMEOUT_BEFORE_NATIVE = 4000;
const SPOTFIX_AUTO_SCREENSHOT_TIMEOUT = 15000;
const SPOTFIX_FONT_URL_REGEXP = /\.(woff2?|ttf|otf|eot)([?#]|$)/i;

/**
 * Cross-origin images without CORS headers (e.g. avatars on S3) are not requested: the request would fail
 * anyway and the browser logs a CORS error that can not be muted. Fonts and images with the crossorigin
 * attribute are always loaded with CORS, so they are safe.
 *
 * @param {string} url
 * @return {boolean}
 */
function spotfixIsSafeToFetch(url) {
    let parsed;
    try {
        parsed = new URL(url, document.baseURI);
    } catch (e) {
        return false;
    }
    if (parsed.protocol === 'data:' || parsed.protocol === 'blob:' || parsed.origin === window.location.origin) {
        return true;
    }
    if (SPOTFIX_FONT_URL_REGEXP.test(parsed.pathname)) {
        return true;
    }
    return Array.from(document.querySelectorAll('img[crossorigin]'))
        .some((img) => img.currentSrc === parsed.href || img.src === parsed.href);
}

/**
 * @param {object} lib - domtoimage
 */
function spotfixDomToImageSkipCrossOrigin(lib) {
    const util = lib?.impl?.util;
    if (!util || typeof util.getAndEncode !== 'function' || util.getAndEncode.spotfixWrapped) {
        return;
    }
    const originalGetAndEncode = util.getAndEncode;
    const wrapped = (url, ...rest) => {
        return spotfixIsSafeToFetch(url) ? originalGetAndEncode.call(util, url, ...rest) : Promise.resolve('');
    };
    wrapped.spotfixWrapped = true;
    util.getAndEncode = wrapped;
}

/**
 * dom-to-image logs an error for every cross-origin stylesheet (e.g. Google Fonts) it cannot read
 * and for every resource it cannot download. The screenshot is not affected (the resource is just empty),
 * so these messages are muted while a render runs.
 * Renders can overlap (automatic capture and the screenshot button), so the filter is shared
 * and reference-counted: the original console.error comes back when the last render settles.
 */
const spotfixDomToImageConsoleFilter = {
    activeRenders: 0,
    originalConsoleError: null,
    filteredConsoleError: null,

    /**
     * Turn the filter on for one render
     * @return {Function} release callback; calling it more than once has no effect
     */
    acquire() {
        if (this.activeRenders === 0) {
            const originalConsoleError = console.error;
            this.originalConsoleError = originalConsoleError;
            this.filteredConsoleError = function(...args) {
                if (typeof args[0] === 'string' && (args[0].startsWith('domtoimage: Error while reading CSS rules') ||
                    args[0].startsWith('cannot fetch resource:') || args[0].startsWith('timeout of '))) {
                    return;
                }
                return originalConsoleError.apply(console, args);
            };
            console.error = this.filteredConsoleError;
        }
        this.activeRenders++;

        let released = false;
        return () => {
            if (released) return;
            released = true;
            this.activeRenders--;
            if (this.activeRenders === 0) {
                // Do not overwrite a logger that someone else installed after us
                if (console.error === this.filteredConsoleError) {
                    console.error = this.originalConsoleError;
                }
                this.originalConsoleError = null;
                this.filteredConsoleError = null;
            }
        };
    },
};

/**
 * File uploader handler for managing file attachments with validation and upload capabilities
 */
class FileUploader {
    /**
     * Create a new FileUploader instance
     * @param {function} escapeHtmlHandler - Function to escape HTML strings for security
     */
    constructor(escapeHtmlHandler) {
        /** @type {Array<{id: string, file: File}>} */
        this.files = [];

        /** @type {number} Maximum allowed file size in bytes */
        this.maxFileSize = 5 * 1024 * 1024; // 5MB

        /** @type {number} Maximum total size for all files in bytes */
        this.maxTotalSize = 25 * 1024 * 1024; // 25MB

        /** @type {number} Maximum number of files allowed */
        this.maxFiles = 5;

        /** @type {string[]} Allowed MIME types for files */
        this.allowedTypes = ['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

        /** @type {function} HTML escaping function for XSS protection */
        this.escapeHtmlHandler = escapeHtmlHandler;

        /** @type {string[]} File size units for display */
        this.SIZE_UNITS = ['Bytes', 'KB', 'MB', 'GB'];
    }

    /**
     * Initialize elements and bindings. Should be called only for comments.
     * @returns {void}
     */
    init() {
        this.initializeElements();

        if (!this.uploaderWrapper) {
            return;
        }

        this.bindFilesInputChange();
    }

    /**
     * Define widget elements to work with uploader.
     * @returns {void}
     */
    initializeElements() {
        /** @type {HTMLInputElement|null} */
        this.fileInput = document.getElementById('doboard_task_widget__file-upload__file-input-button');

        /** @type {HTMLElement|null} */
        this.fileList = document.getElementById('doboard_task_widget__file-upload__file-list');

        this.uploaderWrapper = document.getElementById('doboard_task_widget__file-upload__wrapper');

        /** @type {HTMLElement|null} */
        this.errorMessage = document.getElementById('doboard_task_widget__file-upload__error');

        if (!this.fileInput || !this.fileList || !this.errorMessage || !this.uploaderWrapper) {
            console.warn('File uploader elements not found');
        }
    }

    /**
     * Define hidden file input change to run uploader logic.
     * @returns {void}
     */
    bindFilesInputChange() {
        if (this.fileInput) {
            this.fileInput.addEventListener('change', (e) => this.handleFileInputChange(e));
        }
    }

    /**
     * Bind action to paperclip button.
     * @param {HTMLElement} element - The paperclip button element
     * @returns {void}
     */
    bindPaperClipAction(element) {
        element.addEventListener('click', (e) => {
            e.preventDefault();
            if (this.fileInput) {
                this.fileInput.click();
            }
        });
    }

    /**
     * Handle file input change event
     * @param {Event} event - File input change event
     * @returns {void}
     */
    handleFileInputChange(event) {
        this.clearError();

        const selectedFiles = Array.from(event.target.files);
        if (this.files.length + selectedFiles.length > this.maxFiles) {
            this.showError(`Maximum ${this.maxFiles} files can be attached.`);
            return;
        }
        const validFiles = selectedFiles.filter(file => this.validateFile(file));

        validFiles.forEach(file => this.addFile(file));

        // Reset input to allow selecting same files again
        event.target.value = '';

        // show wrapper
        if (this.uploaderWrapper && this.uploaderWrapper.style) {
            this.uploaderWrapper.style.display = 'block';
        }
    }

    /**
     * Validate a file against upload constraints
     * @param {File} file - File to validate
     * @returns {boolean} True if file is valid, false otherwise
     */
    validateFile(file) {
        // Check file size
        if (file.size > this.maxFileSize) {
            this.showError(`File "${file.name}" is too large. Maximum size: ${this.formatFileSize(this.maxFileSize)}`);
            return false;
        }

        // Check total size
        const totalSize = this.getTotalSize() + file.size;
        if (totalSize > this.maxTotalSize) {
            this.showError(`Total files size exceeded. Maximum: ${this.formatFileSize(this.maxTotalSize)}`);
            return false;
        }

        // Check file type
        if (this.allowedTypes.length > 0 && !this.allowedTypes.includes(file.type)) {
            this.showError(`File type "${file.type}" for "${file.name}" is not supported.`);
            return false;
        }

        return true;
    }

    /**
     * Calculate total size of all files
     * @returns {number} Total size in bytes
     */
    getTotalSize() {
        return this.files.reduce((sum, fileData) => sum + fileData.file.size, 0);
    }

    /**
     * Add a file to the upload queue
     * @param {File} file - File to add
     * @returns {void}
     */
    addFile(file) {
        const fileWithId = {
            id: this.generateFileId(),
            file: file
        };

        this.files.push(fileWithId);
        this.renderFileList();
    }

    /**
     * Generate a unique file ID
     * @returns {string} Unique file identifier
     * @private
     */
    generateFileId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Remove a file from the upload queue
     * @param {string} fileId - ID of the file to remove
     * @returns {void}
     */
    removeFile(fileId) {
        this.files = this.files.filter(f => f.id !== fileId);
        this.renderFileList();
        this.clearError();
    }

    /**
     * Render the file list in the UI
     * @returns {void}
     */
    renderFileList() {
        if (!this.fileList) return;

        if (this.files.length === 0) {
            this.fileList.innerHTML = ksesFilter('<div style="text-align: center; color: #444c529e;">No files attached</div>');
            return;
        }

        const fileItems = this.files.map(fileData => this.createFileItem(fileData));
        this.fileList.innerHTML = ksesFilter('');
        fileItems.forEach(item => this.fileList.appendChild(item));
    }

    /**
     * Create file item element for display
     * @param {object} fileData - File data object
     * @param {string} fileData.id - File identifier
     * @param {File} fileData.file - File object
     * @returns {HTMLDivElement} File item DOM element
     */
    createFileItem(fileData) {
        const { file, id } = fileData;
        const fileItem = document.createElement('div');
        fileItem.className = 'doboard_task_widget__file-upload__file-item';

        fileItem.innerHTML = ksesFilter(`
            <div class="doboard_task_widget__file-upload__file-item-content">
                <div class="doboard_task_widget__file-upload__file_info">
                    <div class="doboard_task_widget__file-upload__file-name">${this.escapeHtmlHandler(String(file.name))}</div>
                    <div class="doboard_task_widget__file-upload__file_size">${this.formatFileSize(file.size)}</div>
                </div>
            </div>
            <button type="button" class="doboard_task_widget__file-upload__remove-btn" data-file-id="${id}" aria-label="Remove file">×</button>
        `);

        const removeBtn = fileItem.querySelector('.doboard_task_widget__file-upload__remove-btn');
        removeBtn.addEventListener('click', () => this.removeFile(id));

        if (this.isEditableImage(file)) {
            this.addImageEditControls(fileItem, fileData);
        }

        return fileItem;
    }

    /**
     * @param {File} file
     * @return {boolean}
     */
    isEditableImage(file) {
        return typeof SpotFixImageEditor !== 'undefined' &&
            ['image/png', 'image/jpeg', 'image/gif'].includes(file?.type);
    }

    /**
     * Adds a thumbnail and an "Edit" button to an image in the file list.
     *
     * @param {HTMLElement} fileItem
     * @param {{id: string, file: File}} fileData
     */
    addImageEditControls(fileItem, fileData) {
        const {file, id} = fileData;
        const openEditor = () => SpotFixImageEditor.open(file, (blob) => this.replaceFileWithImage(id, blob));

        const thumbUrl = URL.createObjectURL(file);
        const thumb = document.createElement('img');
        thumb.className = 'doboard_task_widget__file-upload__thumb';
        thumb.alt = '';
        thumb.title = 'Edit image';
        thumb.addEventListener('load', () => URL.revokeObjectURL(thumbUrl));
        thumb.addEventListener('error', () => URL.revokeObjectURL(thumbUrl));
        thumb.addEventListener('click', openEditor);
        thumb.src = thumbUrl;

        const info = fileItem.querySelector('.doboard_task_widget__file-upload__file_info');
        if (info) {
            info.insertBefore(thumb, info.firstChild);
        }

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'doboard_task_widget__file-upload__edit-btn';
        editBtn.title = 'Edit image';
        editBtn.setAttribute('aria-label', 'Edit image');
        editBtn.textContent = '✎';
        editBtn.addEventListener('click', openEditor);

        const removeBtn = fileItem.querySelector('.doboard_task_widget__file-upload__remove-btn');
        fileItem.insertBefore(editBtn, removeBtn);
    }

    /**
     * Replaces a file in the list with the edited image (PNG).
     *
     * @param {string} fileId
     * @param {Blob} blob - edited PNG
     */
    replaceFileWithImage(fileId, blob) {
        const index = this.files.findIndex((f) => f.id === fileId);
        if (index === -1 || !blob) {
            return;
        }
        const oldFile = this.files[index].file;
        const name = String(oldFile.name).replace(/\.[^.]+$/, '') + '.png';
        const newFile = new File([blob], name, {type: 'image/png', lastModified: Date.now()});

        if (newFile.size > this.maxFileSize) {
            this.showError(`File "${newFile.name}" is too large. Maximum size: ${this.formatFileSize(this.maxFileSize)}`);
            return;
        }
        if (this.getTotalSize() - oldFile.size + newFile.size > this.maxTotalSize) {
            this.showError(`Total files size exceeded. Maximum: ${this.formatFileSize(this.maxTotalSize)}`);
            return;
        }

        this.files[index] = {id: fileId, file: newFile};
        this.clearError();
        this.renderFileList();
    }

    /**
     * Format file size for display
     * @param {number} bytes - File size in bytes
     * @returns {string} Formatted file size string
     */
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + this.SIZE_UNITS[i];
    }

    /**
     * Show uploader error message
     * @param {string} message - Error message to display
     * @returns {void}
     */
    showError(message) {
        if (this.errorMessage) {
            this.errorMessage.textContent = message;
            this.errorMessage.style.display = 'block';
        }
    }

    /**
     * Clear uploader error message
     * @returns {void}
     */
    clearError() {
        if (this.errorMessage) {
            this.errorMessage.textContent = '';
            this.errorMessage.style.display = 'none';
        }
    }

    /**
     * Check if there are files to send
     * @returns {boolean} True if files are present, false otherwise
     */
    hasFiles() {
        return this.files.length > 0;
    }

    /**
     * Clear all files from upload queue
     * @returns {void}
     */
    clearFiles() {
        this.files = [];
        this.renderFileList();
    }

    /**
     * Validate file data structure before upload
     * @param {object} fileData - File data object to validate
     * @param {string} fileData.sessionId - Session identifier
     * @param {object} fileData.params - Additional parameters
     * @param {string} fileData.params.accountId - Account identifier
     * @param {string} fileData.params.projectToken - Project token
     * @param {string} fileData.commentId - Comment identifier
     * @param {string} fileData.fileName - File name
     * @param {File} fileData.fileBinary - File binary data
     * @returns {object} Validated file data
     * @throws {Error} When file data validation fails
     */
    validateFileData(fileData) {
        const validations = [
            { field: 'sessionId', type: 'string', message: 'No valid session found.' },
            { field: 'params.accountId', type: 'string', message: 'No valid account ID found.' },
            { field: 'params.projectToken', type: 'string', message: 'No valid project token found.' },
            { field: 'commentId', type: 'string', message: 'No valid commentId found.' },
            { field: 'fileName', type: 'string', message: 'No valid filename found.' }
        ];

        for (const validation of validations) {
            const value = this.getNestedValue(fileData, validation.field);
            if (!value || typeof value !== validation.type) {
                throw new Error(validation.message);
            }
        }

        if (!fileData.fileBinary || !(fileData.fileBinary instanceof File)) {
            throw new Error('No valid file object found.');
        }

        return fileData;
    }

    /**
     * Helper to get nested object values
     * @param {object} obj - Object to traverse
     * @param {string} path - Dot notation path to value
     * @returns {*} Value at the specified path
     * @private
     */
    getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => current?.[key], obj);
    }

    /**
     * Send single file attachment
     * @param {object} fileData - File data for upload
     * @returns {Promise<object>} Upload response
     */
    async sendSingleAttachment(fileData) {
        const validatedFileData = await this.validateFileData(fileData);
        return await attachmentAddDoboard(validatedFileData);
    }

    /**
     * Send all attachments for a comment
     * @param {object} params - Upload parameters
     * @param {string} sessionId - Session identifier
     * @param {string} commentId - Comment identifier
     * @returns {Promise<object>} Upload results
     */
    async sendAttachmentsForComment(params, sessionId, commentId) {
        /** @type {object} */
        const results = {
            preparedFilesCount: this.files.length,
            sentFilesCount: 0,
            fileResults: [],
            success: true
        };

        for (let i = 0; i < this.files.length; i++) {
            const fileData = this.files[i];
            /** @type {object} */
            const result = {
                success: false,
                response: null,
                error: null
            };

            try {
                const attachmentData = {
                    params,
                    sessionId,
                    commentId,
                    fileName: fileData.file.name,
                    fileBinary: fileData.file,
                    attachmentOrder: i
                };

                const response = await this.sendSingleAttachment(attachmentData);
                result.response = response;
                result.success = response.status === 200;

                if (result.success) {
                    results.sentFilesCount++;
                }
            } catch (error) {
                result.error = error.message;
            }

            results.fileResults.push(result);
        }

        results.success = results.preparedFilesCount === results.sentFilesCount;
        this.clearFiles();

        return results;
    }

    /**
     * Shows an error toast at the bottom of the page.
     *
     * @param {string} message
     */
    showErrorNotification(message) {
        const toast = document.createElement('div');
        toast.textContent = message;

        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#ff4d4f',
            color: '#ffffff',
            padding: '12px 24px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: '999999',
            fontFamily: 'sans-serif',
            fontSize: '14px',
            transition: 'opacity 0.3s ease, bottom 0.3s ease',
            opacity: '0',
        });

        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.bottom = '40px';
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.bottom = '30px';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    /**
     * Whether the browser can take a real (pixel) screenshot via the Screen Capture API.
     * Not available on mobile browsers and on non-secure (http) pages.
     *
     * @return {boolean}
     */
    canCaptureNatively() {
        return !!(window.isSecureContext && navigator.mediaDevices &&
            typeof navigator.mediaDevices.getDisplayMedia === 'function');
    }

    /**
     * Takes a real screenshot of the current tab via getDisplayMedia.
     * The browser asks the user to confirm which tab/window to capture.
     * Must be called from a user gesture (click). Throws if the user cancels or capture is blocked.
     *
     * @return {Promise<Blob>} PNG image of the visible viewport without the widget
     */
    async captureNativeScreenshot() {
        // Hide the widget before the stream starts, so it never gets into the frame.
        const hidden = [];
        document.querySelectorAll('.doboard_task_widget').forEach((el) => {
            hidden.push([el, el.style.getPropertyValue('visibility'), el.style.getPropertyPriority('visibility')]);
            el.style.setProperty('visibility', 'hidden', 'important');
        });

        let stream = null;
        const video = document.createElement('video');
        try {
            stream = await navigator.mediaDevices.getDisplayMedia({
                video: {displaySurface: 'browser'},
                audio: false,
                preferCurrentTab: true, // Chrome/Edge: offer the current tab in the dialog
                selfBrowserSurface: 'include',
                surfaceSwitching: 'exclude',
                monitorTypeSurfaces: 'exclude',
            });

            video.muted = true;
            video.playsInline = true;
            video.srcObject = stream;
            await video.play();

            // Let the page settle: the browser shows a "sharing this tab" bar, which may resize the viewport.
            await new Promise((resolve) => setTimeout(resolve, SPOTFIX_NATIVE_SCREENSHOT_SETTLE_DELAY));

            if (!video.videoWidth || !video.videoHeight) {
                throw new Error('Empty video frame');
            }

            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);

            const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
            if (!blob || blob.size < 100) {
                throw new Error('Empty screenshot');
            }
            return blob;
        } finally {
            if (stream) {
                stream.getTracks().forEach((track) => track.stop());
            }
            video.srcObject = null;
            hidden.forEach(([el, value, priority]) => {
                if (value) {
                    el.style.setProperty('visibility', value, priority);
                } else {
                    el.style.removeProperty('visibility');
                }
            });
        }
    }

    /**
     * @return {Promise<boolean>}
     */
    async makeNativeScreenshot() {
        if (!this.canCaptureNatively() || (navigator.userActivation && !navigator.userActivation.isActive)) {
            return false;
        }
        try {
            const blob = await this.captureNativeScreenshot();
            this.addScreenshotFile(blob);
            return true;
        } catch (error) {
            return false;
        }
    }

    /**
     * @param {Blob} blob - PNG image
     */
    addScreenshotFile(blob) {
        if (!blob) {
            return;
        }
        const now = new Date();
        const fileName = `Screenshot_${now.getHours()}-${now.getMinutes()}_${now.getDate()}_` +
            `${now.getMonth() + 1}_${now.getFullYear()}.png`;
        const file = new File([blob], fileName, {type: 'image/png', lastModified: Date.now()});

        if (typeof this.validateFile === 'function' && this.validateFile(file)) {
            if (this.uploaderWrapper?.style) this.uploaderWrapper.style.display = 'block';
            if (typeof this.clearError === 'function') this.clearError();
            if (typeof this.addFile === 'function') this.addFile(file);
        }
    }

    /**
     * @param {boolean} showError - show a notification if the screenshot fails
     * @param {boolean} tryNative - if the usual screenshot fails, take a real one via getDisplayMedia
     *                              (the browser asks the user for permission). Only for the screenshot button:
     *                              the automatic screenshot passes showError = false and uses the usual way only.
     */
    async makeScreenshot(showError = true, tryNative = showError) {
        if (!this.files || !Array.isArray(this.files) || this.files.length >= this.maxFiles) {
            console.log('SpotFix: File count limit reached.');
            return;
        }

        if (typeof this.getTotalSize === 'function' && this.getTotalSize() >= this.maxTotalSize) {
            console.log('SpotFix: Size limit reached.');
            return;
        }

        let blob = null;

        let bgColor = window.getComputedStyle(document.body).backgroundColor;
        if (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') bgColor = '#ffffff';

        const domtoimageLib = typeof domtoimage !== 'undefined' ? domtoimage : window.domtoimage;

        if (domtoimageLib) {
            spotfixDomToImageSkipCrossOrigin(domtoimageLib);
            const releaseConsoleFilter = spotfixDomToImageConsoleFilter.acquire();
            let renderStarted = false;

            // The render blocks the page, so a timer can not stop it in time. dom-to-image calls the filter
            // for every node: past the deadline the filter throws and the render stops.
            // The button has a short limit: the browser opens the native dialog only ~5 s after the click.
            const deadline = Date.now() +
                (tryNative ? SPOTFIX_SCREENSHOT_TIMEOUT_BEFORE_NATIVE : SPOTFIX_AUTO_SCREENSHOT_TIMEOUT);

            try {
                const renderPromise = spotfixTechRunIgnored(() => domtoimageLib.toBlob(document.documentElement, {
                    bgcolor: bgColor,
                    width: window.innerWidth,
                    height: window.innerHeight,
                    style: {
                        transform: `translate(${-window.scrollX}px, ${-window.scrollY}px)`,
                        backgroundColor: bgColor
                    },
                    filter: (node) => {
                        if (Date.now() > deadline) {
                            throw new Error('SpotFix: screenshot render timeout');
                        }
                        if (node.classList && node.classList.contains('doboard_task_widget')) return false;
                        if (node.tagName === 'NOSCRIPT' || node.tagName === 'IFRAME') return false;
                        return true;
                    }
                }));
                // The render may outlive the timeout below, so the filter is released only when it really ends.
                renderStarted = true;
                Promise.resolve(renderPromise).then(releaseConsoleFilter, releaseConsoleFilter);

                if (tryNative) {
                    const timeoutPromise = new Promise((resolve) => {
                        setTimeout(() => resolve(null), SPOTFIX_SCREENSHOT_TIMEOUT_BEFORE_NATIVE);
                    });
                    blob = await Promise.race([renderPromise, timeoutPromise]);
                } else {
                    blob = await renderPromise;
                }
            } catch (error) {
                // The render failed before it started: nothing else will release the filter
                if (!renderStarted) releaseConsoleFilter();
                blob = null;
            }
        }

        if (blob && blob.size >= 100) {
            this.addScreenshotFile(blob);
            return;
        }
        if (tryNative && await this.makeNativeScreenshot()) {
            return;
        }
        if (showError) {
            this.showErrorNotification(SPOTFIX_SCREENSHOT_ERROR);
        }
    }
}
