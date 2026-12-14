/**
 * Image editor for screenshots and attached images: arrows, rectangles, text and blur (pixelation).
 * Plain canvas, no dependencies. The result is a flat PNG: blurred areas are pixelated in the image itself,
 * so the hidden data can not be restored.
 *
 * Usage:
 *   SpotFixImageEditor.open(file, (editedBlob) => { ... });
 */

const SPOTFIX_EDITOR_CLASS = 'spotfix-image-editor';
const SPOTFIX_EDITOR_COLORS = ['#ff3b30', '#ffcc00', '#34c759', '#007aff', '#000000', '#ffffff'];
const SPOTFIX_EDITOR_MIN_SHAPE = 4; // px in image coordinates: ignore accidental clicks

const SPOTFIX_EDITOR_ICONS = {
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"' +
        ' stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="19" x2="19" y2="5"/>' +
        '<polyline points="9 5 19 5 19 15"/></svg>',
    rect: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">' +
        '<rect x="4" y="6" width="16" height="12" rx="1"/></svg>',
    text: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"' +
        ' stroke-linecap="round"><polyline points="5 7 5 5 19 5 19 7"/><line x1="12" y1="5" x2="12" y2="19"/>' +
        '<line x1="9" y1="19" x2="15" y2="19"/></svg>',
    blur: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">' +
        '<rect x="4" y="4" width="5" height="5"/><rect x="14" y="4" width="5" height="5" opacity=".4"/>' +
        '<rect x="9" y="9" width="5" height="5" opacity=".7"/><rect x="4" y="14" width="5" height="5" opacity=".4"/>' +
        '<rect x="14" y="14" width="5" height="5"/></svg>',
    undo: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"' +
        ' stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/>' +
        '<path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
};

/**
 * Full screen image editor (see the file comment above).
 */
class SpotFixImageEditor {
    /**
     * Opens the editor for an image file.
     *
     * @param {File|Blob} file - image to edit
     * @param {function(Blob)} onSave - called with the edited PNG when the user presses "Done"
     * @return {SpotFixImageEditor|null}
     */
    static open(file, onSave) {
        if (!file || !String(file.type).startsWith('image/')) {
            return null;
        }
        if (SpotFixImageEditor.current) {
            SpotFixImageEditor.current.close();
        }
        SpotFixImageEditor.current = new SpotFixImageEditor(file, onSave);
        return SpotFixImageEditor.current;
    }

    /**
     * @param {File|Blob} file
     * @param {function(Blob)} onSave
     */
    constructor(file, onSave) {
        this.onSave = onSave;
        this.tool = 'arrow';
        this.color = SPOTFIX_EDITOR_COLORS[0];
        this.shapes = [];
        this.draft = null; // the shape being drawn right now
        this.textInput = null;
        this.image = null;

        this.build();
        this.loadImage(file);
    }

    /**
     * Creates the overlay: toolbar and canvas.
     */
    build() {
        const root = document.createElement('div');
        root.className = SPOTFIX_EDITOR_CLASS;
        root.tabIndex = -1;
        root.setAttribute('role', 'dialog');
        root.setAttribute('aria-label', 'Edit image');

        // Keep the page and the widget from reacting to clicks, double clicks, selection and keys inside the editor.
        ['mousedown', 'mouseup', 'click', 'dblclick', 'keydown', 'keyup', 'touchstart', 'touchend']
            .forEach((type) => root.addEventListener(type, (event) => event.stopPropagation()));
        root.addEventListener('keydown', (event) => this.handleKeydown(event));

        const toolbar = document.createElement('div');
        toolbar.className = `${SPOTFIX_EDITOR_CLASS}__toolbar`;

        const tools = document.createElement('div');
        tools.className = `${SPOTFIX_EDITOR_CLASS}__group`;
        this.toolButtons = {};
        [['arrow', 'Arrow'], ['rect', 'Rectangle'], ['text', 'Text'], ['blur', 'Blur']].forEach(([tool, title]) => {
            const button = this.createButton(SPOTFIX_EDITOR_ICONS[tool], title, () => this.setTool(tool));
            this.toolButtons[tool] = button;
            tools.appendChild(button);
        });

        const colors = document.createElement('div');
        colors.className = `${SPOTFIX_EDITOR_CLASS}__group`;
        this.colorButtons = [];
        SPOTFIX_EDITOR_COLORS.forEach((color) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `${SPOTFIX_EDITOR_CLASS}__color`;
            button.style.backgroundColor = color;
            button.title = color;
            button.setAttribute('aria-label', `Color ${color}`);
            button.addEventListener('click', () => this.setColor(color));
            this.colorButtons.push([color, button]);
            colors.appendChild(button);
        });

        const history = document.createElement('div');
        history.className = `${SPOTFIX_EDITOR_CLASS}__group`;
        this.undoButton = this.createButton(SPOTFIX_EDITOR_ICONS.undo, 'Undo (Ctrl+Z)', () => this.undo());
        history.appendChild(this.undoButton);

        const actions = document.createElement('div');
        actions.className = `${SPOTFIX_EDITOR_CLASS}__group ${SPOTFIX_EDITOR_CLASS}__actions`;
        const cancel = this.createButton(null, 'Cancel', () => this.close(), 'Cancel');
        cancel.classList.add(`${SPOTFIX_EDITOR_CLASS}__btn-secondary`);
        const done = this.createButton(null, 'Done', () => this.save(), 'Done');
        done.classList.add(`${SPOTFIX_EDITOR_CLASS}__btn-primary`);
        actions.appendChild(cancel);
        actions.appendChild(done);

        toolbar.appendChild(tools);
        toolbar.appendChild(colors);
        toolbar.appendChild(history);
        toolbar.appendChild(actions);

        const stage = document.createElement('div');
        stage.className = `${SPOTFIX_EDITOR_CLASS}__stage`;

        const canvas = document.createElement('canvas');
        canvas.className = `${SPOTFIX_EDITOR_CLASS}__canvas`;
        canvas.addEventListener('pointerdown', (event) => this.handlePointerDown(event));
        canvas.addEventListener('pointermove', (event) => this.handlePointerMove(event));
        canvas.addEventListener('pointerup', (event) => this.handlePointerUp(event));
        canvas.addEventListener('pointercancel', () => this.cancelDraft());
        stage.appendChild(canvas);

        root.appendChild(toolbar);
        root.appendChild(stage);

        this.root = root;
        this.stage = stage;
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');

        this.setTool(this.tool);
        this.setColor(this.color);
        this.updateUndo();

        // Focus returns here when the editor closes
        this.previousFocus = document.activeElement;
        document.body.appendChild(root);
        root.focus();
    }

    /**
     * @param {string|null} iconSvg - trusted static SVG markup
     * @param {string} title
     * @param {Function} onClick
     * @param {string} label - visible text (for buttons without icon)
     * @return {HTMLButtonElement}
     */
    createButton(iconSvg, title, onClick, label = '') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `${SPOTFIX_EDITOR_CLASS}__btn`;
        button.title = title;
        button.setAttribute('aria-label', title);
        if (iconSvg) {
            button.innerHTML = iconSvg; // static markup from SPOTFIX_EDITOR_ICONS
        } else {
            button.textContent = label;
        }
        button.addEventListener('click', onClick);
        return button;
    }

    /**
     * @param {File|Blob} file
     */
    loadImage(file) {
        const url = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
            URL.revokeObjectURL(url);
            this.image = image;
            this.canvas.width = image.naturalWidth;
            this.canvas.height = image.naturalHeight;
            // Line width and font size depend on the image size, so marks look the same on any screenshot.
            this.lineWidth = Math.max(3, Math.round(Math.max(image.naturalWidth, image.naturalHeight) / 300));
            this.fontSize = Math.max(16, this.lineWidth * 7);
            this.render();
        };
        image.onerror = () => {
            URL.revokeObjectURL(url);
            console.error('SpotFix: Unable to open the image in the editor.');
            this.close();
        };
        image.src = url;
    }

    /**
     * @param {string} tool - arrow | rect | text | blur
     */
    setTool(tool) {
        this.commitText();
        this.tool = tool;
        Object.entries(this.toolButtons).forEach(([name, button]) => {
            button.classList.toggle(`${SPOTFIX_EDITOR_CLASS}__btn--active`, name === tool);
            button.setAttribute('aria-pressed', name === tool ? 'true' : 'false');
        });
        this.canvas.style.cursor = tool === 'text' ? 'text' : 'crosshair';
    }

    /**
     * @param {string} color - #rrggbb
     */
    setColor(color) {
        this.color = color;
        this.colorButtons.forEach(([value, button]) => {
            button.classList.toggle(`${SPOTFIX_EDITOR_CLASS}__color--active`, value === color);
        });
        if (this.textInput) {
            this.textInput.style.color = color;
        }
    }

    /**
     * Removes the last shape (or the text being typed).
     */
    undo() {
        if (this.textInput) {
            this.removeTextInput();
            return;
        }
        this.shapes.pop();
        this.updateUndo();
        this.render();
    }

    /**
     * Disables the undo button when there is nothing to undo.
     */
    updateUndo() {
        if (this.undoButton) {
            this.undoButton.disabled = this.shapes.length === 0;
        }
    }

    /**
     * Converts a pointer position to image coordinates (the canvas is scaled down to fit the screen).
     *
     * @param {PointerEvent} event
     * @return {{x: number, y: number}}
     */
    toImagePoint(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = (event.clientX - rect.left) * (this.canvas.width / rect.width);
        const y = (event.clientY - rect.top) * (this.canvas.height / rect.height);
        return {
            x: Math.min(Math.max(x, 0), this.canvas.width),
            y: Math.min(Math.max(y, 0), this.canvas.height),
        };
    }

    /**
     * @param {PointerEvent} event
     */
    handlePointerDown(event) {
        if (!this.image || event.button > 0) {
            return;
        }
        event.preventDefault();
        const point = this.toImagePoint(event);

        if (this.tool === 'text') {
            this.commitText();
            this.openTextInput(point, event);
            return;
        }

        this.draft = {type: this.tool, color: this.color, x1: point.x, y1: point.y, x2: point.x, y2: point.y};
        try {
            // Keep receiving moves when the pointer leaves the canvas. Not critical if the browser refuses.
            this.canvas.setPointerCapture(event.pointerId);
        } catch (error) {
            // ignore
        }
    }

    /**
     * @param {PointerEvent} event
     */
    handlePointerMove(event) {
        if (!this.draft) {
            return;
        }
        const point = this.toImagePoint(event);
        this.draft.x2 = point.x;
        this.draft.y2 = point.y;
        this.render();
    }

    /**
     * @param {PointerEvent} event
     */
    handlePointerUp(event) {
        if (!this.draft) {
            return;
        }
        const draft = this.draft;
        this.draft = null;
        if (Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) >= SPOTFIX_EDITOR_MIN_SHAPE) {
            this.shapes.push(draft);
            this.updateUndo();
        }
        this.render();
    }

    /**
     * Drops the shape being drawn.
     */
    cancelDraft() {
        this.draft = null;
        this.render();
    }

    /**
     * @param {{x: number, y: number}} point - image coordinates
     * @param {PointerEvent} event
     */
    openTextInput(point, event) {
        const stageRect = this.stage.getBoundingClientRect();
        const canvasRect = this.canvas.getBoundingClientRect();
        const scale = canvasRect.width / this.canvas.width;

        const input = document.createElement('input');
        input.type = 'text';
        input.className = `${SPOTFIX_EDITOR_CLASS}__text-input`;
        input.placeholder = 'Type text…';
        input.style.left = `${event.clientX - stageRect.left}px`;
        input.style.top = `${event.clientY - stageRect.top}px`;
        input.style.fontSize = `${Math.max(12, this.fontSize * scale)}px`;
        input.style.color = this.color;
        input.addEventListener('keydown', (keyEvent) => {
            keyEvent.stopPropagation();
            if (keyEvent.key === 'Enter' || keyEvent.key === 'Tab') {
                keyEvent.preventDefault();
                this.commitText();
            } else if (keyEvent.key === 'Escape') {
                keyEvent.preventDefault();
                this.removeTextInput();
            }
        });
        input.addEventListener('blur', () => this.commitText());

        this.textInput = input;
        this.textPoint = point;
        this.stage.appendChild(input);
        // Focus after the current pointer event, otherwise the browser moves focus back to the canvas.
        setTimeout(() => input.focus(), 0);
    }

    /**
     * Turns the typed text into a shape.
     */
    commitText() {
        if (!this.textInput) {
            return;
        }
        const text = this.textInput.value.trim();
        const point = this.textPoint;
        const color = this.color;
        this.removeTextInput();
        if (text) {
            this.shapes.push({type: 'text', color, x1: point.x, y1: point.y, text});
            this.updateUndo();
            this.render();
        }
    }

    /**
     * Removes the text field without adding the text.
     */
    removeTextInput() {
        if (!this.textInput) {
            return;
        }
        const input = this.textInput;
        const hadFocus = document.activeElement === input;
        this.textInput = null;
        input.remove();
        // Otherwise focus falls to the page and Escape / Ctrl+Z stop working
        if (hadFocus && this.root) {
            this.root.focus();
        }
    }

    /**
     * Escape closes the editor, Ctrl+Z undoes.
     *
     * @param {KeyboardEvent} event
     */
    handleKeydown(event) {
        if (event.key === 'Tab') {
            this.trapFocus(event);
        } else if (event.key === 'Escape') {
            event.preventDefault();
            this.close();
        } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
            event.preventDefault();
            this.undo();
        }
    }

    /**
     * Keeps Tab focus inside the editor: from the last button to the first and back.
     *
     * @param {KeyboardEvent} event
     */
    trapFocus(event) {
        const focusable = Array.from(this.root.querySelectorAll('button:not([disabled])'));
        if (!focusable.length) {
            event.preventDefault();
            return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !focusable.includes(active))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (active === last || !focusable.includes(active))) {
            event.preventDefault();
            first.focus();
        }
    }

    /**
     * Redraws the image with all shapes.
     */
    render() {
        if (!this.image) {
            return;
        }
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.drawImage(this.image, 0, 0);

        const shapes = this.draft ? this.shapes.concat([this.draft]) : this.shapes;
        shapes.forEach((shape) => this.drawShape(shape, shape === this.draft));
    }

    /**
     * @param {Object} shape
     * @param {boolean} isDraft - the shape is still being drawn
     */
    drawShape(shape, isDraft) {
        switch (shape.type) {
        case 'arrow':
            this.drawArrow(shape);
            break;
        case 'rect':
            this.drawRect(shape);
            break;
        case 'text':
            this.drawText(shape);
            break;
        case 'blur':
            this.drawBlur(shape, isDraft);
            break;
        }
    }

    /**
     * @param {Object} shape
     */
    drawArrow({x1, y1, x2, y2, color}) {
        const ctx = this.ctx;
        const width = this.lineWidth;
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const length = Math.hypot(x2 - x1, y2 - y1);
        const head = Math.min(width * 5, length * 0.6);

        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Shaft stops at the base of the head, so the tip stays sharp.
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2 - Math.cos(angle) * head * 0.8, y2 - Math.sin(angle) * head * 0.8);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 7), y2 - head * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 7), y2 - head * Math.sin(angle + Math.PI / 7));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    /**
     * @param {Object} shape
     */
    drawRect({x1, y1, x2, y2, color}) {
        const ctx = this.ctx;
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = this.lineWidth;
        ctx.lineJoin = 'round';
        ctx.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
        ctx.restore();
    }

    /**
     * @param {Object} shape
     */
    drawText({x1, y1, text, color}) {
        const ctx = this.ctx;
        ctx.save();
        ctx.font = `bold ${this.fontSize}px 'SpotFix Inter', Inter, Arial, sans-serif`;
        ctx.textBaseline = 'top';
        // Contrast outline keeps the text readable on any background.
        ctx.lineWidth = Math.max(2, Math.round(this.fontSize / 6));
        ctx.lineJoin = 'round';
        ctx.strokeStyle = this.isLight(color) ? 'rgba(0, 0, 0, 0.85)' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeText(text, x1, y1);
        ctx.fillStyle = color;
        ctx.fillText(text, x1, y1);
        ctx.restore();
    }

    /**
     * Pixelates the area: scales it down and back up without smoothing. The original pixels are lost.
     *
     * @param {Object} shape
     * @param {boolean} isDraft - also draw a frame, so the user sees the area while dragging
     */
    drawBlur({x1, y1, x2, y2}, isDraft) {
        // Round outwards, so no edge row or column of the selection stays sharp
        const x = Math.floor(Math.min(x1, x2));
        const y = Math.floor(Math.min(y1, y2));
        const w = Math.ceil(Math.max(x1, x2)) - x;
        const h = Math.ceil(Math.max(y1, y2)) - y;
        if (w < 1 || h < 1) {
            return;
        }

        const block = Math.max(8, Math.round(Math.max(this.canvas.width, this.canvas.height) / 100));
        const smallW = Math.max(1, Math.ceil(w / block));
        const smallH = Math.max(1, Math.ceil(h / block));

        const small = document.createElement('canvas');
        small.width = smallW;
        small.height = smallH;
        const smallCtx = small.getContext('2d');
        smallCtx.imageSmoothingEnabled = true;
        smallCtx.drawImage(this.canvas, x, y, w, h, 0, 0, smallW, smallH);

        const ctx = this.ctx;
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        // Transparent images: without clearing, the original would show through semi-transparent blocks
        ctx.clearRect(x, y, w, h);
        ctx.drawImage(small, 0, 0, smallW, smallH, x, y, w, h);
        if (isDraft) {
            ctx.setLineDash([this.lineWidth * 2, this.lineWidth * 2]);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.lineWidth = Math.max(1, Math.round(this.lineWidth / 2));
            ctx.strokeRect(x, y, w, h);
        }
        ctx.restore();
    }

    /**
     * @param {string} hex - #rrggbb
     * @return {boolean}
     */
    isLight(hex) {
        const value = parseInt(hex.slice(1), 16);
        const r = (value >> 16) & 255;
        const g = (value >> 8) & 255;
        const b = value & 255;
        return (r * 299 + g * 587 + b * 114) / 1000 > 150;
    }

    /**
     * Exports the result as PNG and passes it to onSave.
     */
    save() {
        this.commitText();
        this.draft = null;
        this.render();
        if (!this.image) {
            this.close();
            return;
        }
        const onSave = this.onSave;
        this.canvas.toBlob((blob) => {
            this.close();
            // A null blob (encoding failed) is passed on too: the uploader then removes the unedited original
            if (typeof onSave === 'function') {
                onSave(blob);
            }
        }, 'image/png');
    }

    /**
     * Closes the editor without saving.
     */
    close() {
        this.removeTextInput();
        if (this.root) {
            this.root.remove();
            this.root = null;
        }
        if (SpotFixImageEditor.current === this) {
            SpotFixImageEditor.current = null;
        }
        const previousFocus = this.previousFocus;
        this.previousFocus = null;
        if (previousFocus && previousFocus.isConnected && typeof previousFocus.focus === 'function') {
            previousFocus.focus();
        }
    }
}

SpotFixImageEditor.current = null;
