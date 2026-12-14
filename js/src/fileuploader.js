const SPOTFIX_NATIVE_SCREENSHOT_SETTLE_DELAY = 300;
const SPOTFIX_DOM_SCREENSHOT_TIMEOUT = 8000;
// Compression of images that do not fit into the size limit: JPEG qualities, then downscaling
const SPOTFIX_IMAGE_JPEG_QUALITIES = [0.92, 0.85, 0.75];
const SPOTFIX_IMAGE_DOWNSCALE_STEP = 0.75;
const SPOTFIX_IMAGE_MIN_SIDE = 480;
const SPOTFIX_SCREENSHOT_NOTICE_TIMEOUT = 30000;
const SPOTFIX_SCREENSHOT_NOTICE_CLASS = 'spotfix-screenshot-notice';
const SPOTFIX_SCREENSHOT_CORS_ERROR = 'Unable to take a screenshot due to the site\'s security settings (CORS).';
const SPOTFIX_SCREENSHOT_TIMEOUT_ERROR = 'Unable to create a built-in screenshot: the page is too large.';
const SPOTFIX_SCREENSHOT_TRY_NATIVE = 'Take a browser screenshot instead.';
const SPOTFIX_NATIVE_SCREENSHOT_ERROR = 'Unable to take a browser screenshot.';
const SPOTFIX_NATIVE_SCREENSHOT_LABEL = 'Take browser screenshot';

/**
 * dom-to-image logs an error for every cross-origin stylesheet (e.g. Google Fonts) it cannot read
 * and for every resource it cannot download or that times out. The screenshot is not affected
 * (the resource is just empty), so these messages are muted while a render runs.
 * The browser's own CORS errors for such resources can not be muted.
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
                if (typeof args[0] === 'string' && (
                    args[0].startsWith('domtoimage: Error while reading CSS rules') ||
                    args[0].startsWith('cannot fetch resource: ') ||
                    args[0].startsWith('timeout of '))) {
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
 * @param {string} type - MIME type
 * @return {string} file extension
 */
function spotfixImageExtension(type) {
    return type === 'image/jpeg' ? 'jpg' : 'png';
}

/**
 * Fits an image into the size limit. An image that fits is returned as it is. Otherwise it is
 * re-encoded as JPEG (transparent areas become white) with lower and lower quality, then downscaled
 * until it fits or reaches SPOTFIX_IMAGE_MIN_SIDE. If nothing fits, the smallest result is returned,
 * so the caller shows its usual size error. Never throws: on any failure the original is returned.
 *
 * @param {Blob} blob - image
 * @param {number} maxBytes
 * @return {Promise<Blob>}
 */
async function spotfixFitImage(blob, maxBytes) {
    if (!blob || blob.size <= maxBytes || maxBytes <= 0) {
        return blob;
    }
    let bitmap = null;
    const url = URL.createObjectURL(blob);
    try {
        bitmap = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('SpotFix: unable to read the image'));
            image.src = url;
        });
        const width = bitmap.naturalWidth;
        const height = bitmap.naturalHeight;
        if (!width || !height) {
            return blob;
        }

        const encode = (scale, quality) => {
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(width * scale));
            canvas.height = Math.max(1, Math.round(height * scale));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
            return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
        };

        let smallest = blob;
        const keep = (result) => {
            if (result && result.size < smallest.size) {
                smallest = result;
            }
            return !!result && result.size <= maxBytes;
        };

        for (const quality of SPOTFIX_IMAGE_JPEG_QUALITIES) {
            if (keep(await encode(1, quality))) {
                return smallest;
            }
        }
        const lastQuality = SPOTFIX_IMAGE_JPEG_QUALITIES[SPOTFIX_IMAGE_JPEG_QUALITIES.length - 1];
        for (let scale = SPOTFIX_IMAGE_DOWNSCALE_STEP;
            Math.min(width, height) * scale >= SPOTFIX_IMAGE_MIN_SIDE;
            scale *= SPOTFIX_IMAGE_DOWNSCALE_STEP) {
            if (keep(await encode(scale, lastQuality))) {
                return smallest;
            }
        }
        return smallest;
    } catch (error) {
        return blob;
    } finally {
        URL.revokeObjectURL(url);
    }
}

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

        /** @type {Set<Promise>} Edited images that are still being put into the list */
        this.pendingEdits = new Set();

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
        // A previous edit of this image may still be compressing: wait for it and open the current file,
        // otherwise the editor gets the old image and the older result may overwrite the newer one.
        const openEditor = async () => {
            await this.waitForPendingEdits();
            const current = this.files.find((f) => f.id === id)?.file;
            if (current) {
                SpotFixImageEditor.open(current, (blob) => this.replaceFileWithImage(id, blob));
            }
        };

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
     * Replaces a file in the list with the edited image (PNG, or JPEG if PNG does not fit into the limits).
     * Until the replacement ends, sending waits for it (see waitForPendingEdits). If the edited image can not
     * be used, the original is removed from the list: it may contain what the user has just blurred.
     *
     * @param {string} fileId
     * @param {Blob} blob - edited PNG
     * @return {Promise<void>}
     */
    replaceFileWithImage(fileId, blob) {
        const task = this.applyEditedImage(fileId, blob)
            .catch(() => 'Unable to save the edited image.')
            .then((error) => {
                if (error && this.files.some((f) => f.id === fileId)) {
                    this.files = this.files.filter((f) => f.id !== fileId);
                    this.renderFileList();
                    this.showError(`${error} The image was removed from the attachments.`);
                }
            });
        this.pendingEdits.add(task);
        return task.finally(() => this.pendingEdits.delete(task));
    }

    /**
     * @param {string} fileId
     * @param {Blob} blob - edited PNG
     * @return {Promise<string|null>} error message, or null when the file is replaced or no longer in the list
     */
    async applyEditedImage(fileId, blob) {
        const findOld = () => this.files.find((f) => f.id === fileId)?.file;
        let oldFile = findOld();
        if (!oldFile) {
            return null;
        }
        if (!blob) {
            return 'Unable to save the edited image.';
        }
        const image = await spotfixFitImage(blob,
            Math.min(this.maxFileSize, this.maxTotalSize - this.getTotalSize() + oldFile.size));

        // The list may have changed while the image was compressed
        oldFile = findOld();
        if (!oldFile) {
            return null;
        }
        const index = this.files.findIndex((f) => f.id === fileId);
        const name = String(oldFile.name).replace(/\.[^.]+$/, '') + '.' + spotfixImageExtension(image.type);
        const newFile = new File([image], name, {type: image.type || 'image/png', lastModified: Date.now()});

        if (newFile.size > this.maxFileSize) {
            return `File "${newFile.name}" is too large. Maximum size: ${this.formatFileSize(this.maxFileSize)}.`;
        }
        if (this.getTotalSize() - oldFile.size + newFile.size > this.maxTotalSize) {
            return `Total files size exceeded. Maximum: ${this.formatFileSize(this.maxTotalSize)}.`;
        }

        this.files[index] = {id: fileId, file: newFile};
        this.clearError();
        this.renderFileList();
        return null;
    }

    /**
     * Waits until all edited images are put into the list, so the originals are never sent instead of them.
     *
     * @return {Promise<void>}
     */
    async waitForPendingEdits() {
        while (this.pendingEdits.size) {
            await Promise.all(Array.from(this.pendingEdits));
        }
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
        await this.waitForPendingEdits();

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
     * Shows an error notice at the bottom of the page: a message, a close button and action buttons.
     * Only one notice is shown at a time.
     *
     * @param {string} message
     * @param {object} [options]
     * @param {Array<object>} [options.actions] - buttons: {label: string, primary: boolean, onClick: Function}
     * @return {HTMLElement}
     */
    showScreenshotNotice(message, options = {}) {
        const {actions = []} = options;
        const cls = SPOTFIX_SCREENSHOT_NOTICE_CLASS;
        document.querySelectorAll('.' + cls).forEach((el) => el.remove());

        const notice = document.createElement('div');
        notice.className = `${cls} ${cls}--error`;
        notice.setAttribute('role', 'alert');
        // Keep the page and the widget from reacting to clicks inside the notice
        ['mousedown', 'mouseup', 'click', 'dblclick'].forEach((eventType) => {
            notice.addEventListener(eventType, (event) => event.stopPropagation());
        });

        let timer = null;
        const hide = () => {
            clearTimeout(timer);
            notice.remove();
        };

        const text = document.createElement('div');
        text.className = `${cls}__text`;
        text.textContent = message;

        const close = document.createElement('button');
        close.type = 'button';
        close.className = `${cls}__close`;
        close.title = 'Close';
        close.setAttribute('aria-label', 'Close');
        close.textContent = '×';
        close.addEventListener('click', hide);

        notice.appendChild(text);
        notice.appendChild(close);

        if (actions.length) {
            const buttons = document.createElement('div');
            buttons.className = `${cls}__actions`;
            actions.forEach((action) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = `${cls}__btn` + (action.primary ? ` ${cls}__btn--primary` : '');
                button.textContent = action.label;
                button.addEventListener('click', () => {
                    hide();
                    action.onClick();
                });
                buttons.appendChild(button);
            });
            notice.appendChild(buttons);
        }

        document.body.appendChild(notice);
        requestAnimationFrame(() => notice.classList.add(`${cls}--visible`));

        timer = setTimeout(() => {
            notice.classList.remove(`${cls}--visible`);
            setTimeout(() => notice.remove(), 300);
        }, SPOTFIX_SCREENSHOT_NOTICE_TIMEOUT);
        return notice;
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
        // Opacity too: some children (tech data checkboxes) force "visibility: visible" and would stay in the frame.
        const hiddenProps = ['visibility', 'opacity'];
        const hidden = [];
        document.querySelectorAll(`.doboard_task_widget, .${SPOTFIX_SCREENSHOT_NOTICE_CLASS}`).forEach((el) => {
            hidden.push([el, hiddenProps.map((prop) =>
                [prop, el.style.getPropertyValue(prop), el.style.getPropertyPriority(prop)])]);
            el.style.setProperty('visibility', 'hidden', 'important');
            el.style.setProperty('opacity', '0', 'important');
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
            hidden.forEach(([el, saved]) => saved.forEach(([prop, value, priority]) => {
                if (value) {
                    el.style.setProperty(prop, value, priority);
                } else {
                    el.style.removeProperty(prop);
                }
            }));
        }
    }

    /**
     * Takes a browser screenshot. Must be called right from a click.
     * If the user cancels the browser dialog, nothing is shown.
     */
    async makeNativeScreenshot() {
        if (!this.canCaptureNatively() || !this.canAddScreenshot()) {
            return;
        }
        let blob;
        try {
            blob = await this.captureNativeScreenshot();
        } catch (error) {
            // The user closed the dialog. The same error comes when the site forbids capture, that one is shown.
            const cancelled = (error?.name === 'NotAllowedError' && !/polic/i.test(error.message || '')) ||
                error?.name === 'AbortError';
            if (!cancelled) {
                this.showScreenshotNotice(SPOTFIX_NATIVE_SCREENSHOT_ERROR);
            }
            return;
        }
        await this.addScreenshotFile(blob);
    }

    /**
     * @return {boolean} true while the form this uploader was initialized for is on the page
     */
    isAttached() {
        return Boolean(this.fileList && this.fileList.isConnected);
    }

    /**
     * @return {boolean} whether one more file fits into the limits
     */
    canAddScreenshot() {
        if (!this.files || !Array.isArray(this.files) || this.files.length >= this.maxFiles) {
            console.log('SpotFix: File count limit reached.');
            return false;
        }
        if (typeof this.getTotalSize === 'function' && this.getTotalSize() >= this.maxTotalSize) {
            console.log('SpotFix: Size limit reached.');
            return false;
        }
        return true;
    }

    /**
     * @param {Blob} blob - PNG image
     */
    async addScreenshotFile(blob) {
        if (!blob) {
            return;
        }
        // Compressed only if it does not fit, otherwise validateFile shows the size error
        const image = await spotfixFitImage(blob, Math.min(this.maxFileSize, this.maxTotalSize - this.getTotalSize()));
        const now = new Date();
        const fileName = `Screenshot_${now.getHours()}-${now.getMinutes()}_${now.getDate()}_` +
            `${now.getMonth() + 1}_${now.getFullYear()}.${spotfixImageExtension(image.type)}`;
        const file = new File([image], fileName, {type: image.type || 'image/png', lastModified: Date.now()});

        if (typeof this.validateFile === 'function' && this.validateFile(file)) {
            if (this.uploaderWrapper?.style) this.uploaderWrapper.style.display = 'block';
            if (typeof this.clearError === 'function') this.clearError();
            if (typeof this.addFile === 'function') this.addFile(file);
        }
    }

    /**
     * Nodes that dom-to-image does not copy: SpotFix's own UI and iframes.
     * The whole page is copied, as on master: cutting off what is off the screen lost fixed elements
     * placed in containers below the screen (portals, modal roots) and shifted flex layouts.
     *
     * @param {Node} node
     * @return {boolean}
     */
    isSkippedInScreenshot(node) {
        if (node.classList && (node.classList.contains('doboard_task_widget') ||
            node.classList.contains(SPOTFIX_SCREENSHOT_NOTICE_CLASS) ||
            node.classList.contains('spotfix-image-editor'))) {
            return true;
        }
        return node.tagName === 'NOSCRIPT' || node.tagName === 'IFRAME';
    }

    /**
     * Renders the visible part of the page with dom-to-image.
     * The page is copied in promise callbacks, so a timer can not fire until the copying ends. That is why
     * the time limit is checked by the clock at every copied node and after the downloads (onclone):
     * once it is over, the render throws there and stops.
     *
     * @param {number} timeout - ms
     * @return {Promise<object>} {blob: Blob|null, timedOut: boolean}
     */
    async renderDomScreenshot(timeout) {
        const domtoimageLib = typeof domtoimage !== 'undefined' ? domtoimage : window.domtoimage;
        if (!domtoimageLib) {
            return {blob: null, timedOut: false};
        }

        const deadline = performance.now() + timeout;
        let timedOut = false;
        const checkTimeout = () => {
            if (timedOut || performance.now() > deadline) {
                timedOut = true;
                throw new Error('SpotFix: screenshot render timeout');
            }
        };

        let bgColor = window.getComputedStyle(document.body).backgroundColor;
        if (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') bgColor = '#ffffff';

        const releaseConsoleFilter = spotfixDomToImageConsoleFilter.acquire();
        let render;
        try {
            render = Promise.resolve(spotfixTechRunIgnored(() => domtoimageLib.toBlob(document.documentElement, {
                bgcolor: bgColor,
                width: window.innerWidth,
                height: window.innerHeight,
                style: {
                    transform: `translate(${-window.scrollX}px, ${-window.scrollY}px)`,
                    backgroundColor: bgColor,
                },
                httpTimeout: timeout,
                onclone: checkTimeout,
                filter: (node) => {
                    checkTimeout();
                    return !this.isSkippedInScreenshot(node);
                },
            })));
        } catch (error) {
            render = Promise.reject(error);
        }
        // The filter is released only when the render really ends, even if it outlives the limit
        const result = render.then((blob) => (blob && blob.size >= 100 ? blob : null), () => null);
        result.then(releaseConsoleFilter);

        let timer = null;
        const limit = new Promise((resolve) => {
            timer = setTimeout(() => {
                timedOut = true; // stops the render at its next check
                resolve(null);
            }, timeout);
        });
        const blob = await Promise.race([result, limit]);
        clearTimeout(timer);

        return blob ? {blob, timedOut: false} : {blob: null, timedOut};
    }

    /**
     * Takes a screenshot with dom-to-image. The render is stopped after SPOTFIX_DOM_SCREENSHOT_TIMEOUT,
     * so the page never hangs longer than that.
     *
     * @param {boolean} manual - true for the screenshot button: if the render fails or runs out of time,
     *                           an error is shown with a button for a browser screenshot (where the browser
     *                           has one). The automatic screenshot (false) shows nothing then.
     */
    async makeScreenshot(manual = true) {
        if (!this.canAddScreenshot()) {
            return;
        }
        const {blob, timedOut} = await this.renderDomScreenshot(SPOTFIX_DOM_SCREENSHOT_TIMEOUT);
        // The form was closed or replaced while the page was rendered: the screenshot belongs to nothing now
        if (!manual && !this.isAttached()) {
            return;
        }
        if (blob) {
            await this.addScreenshotFile(blob);
            return;
        }
        if (!manual) {
            return;
        }
        const canCaptureNatively = this.canCaptureNatively();
        let message = timedOut ? SPOTFIX_SCREENSHOT_TIMEOUT_ERROR : SPOTFIX_SCREENSHOT_CORS_ERROR;
        if (canCaptureNatively) {
            message += ' ' + SPOTFIX_SCREENSHOT_TRY_NATIVE;
        }
        const actions = canCaptureNatively ?
            [{label: SPOTFIX_NATIVE_SCREENSHOT_LABEL, primary: true, onClick: () => this.makeNativeScreenshot()}] :
            [];
        this.showScreenshotNotice(message, {actions});
    }
}
