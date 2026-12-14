/**
 * SELECTION will be grouped into three types:
 * 1 - Simple text within a single tag
 * 2 - Image tags
 * 3 - Any tag containing nested content
 * Each type will be processed differently.
 */
const SPOTFIX_SELECTION_TYPE_TEXT = 'text';
const SPOTFIX_SELECTION_TYPE_IMG = 'image';
const SPOTFIX_SELECTION_TYPE_ELEMENT = 'element';
const SPOTFIX_HIGHLIGHT_CLASS = 'doboard_task_widget-text_selection';
const SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS = 'doboard_task_widget-text_selection_tooltip';
const SPOTFIX_IMAGE_HIGHLIGHT_CLASS = 'doboard_task_widget-image_selection';
const SPOTFIX_ELEMENT_HIGHLIGHT_CLASS = 'doboard_task_widget-element_selection';
const SPOTFIX_WIDGET_ROOT_CLASS = 'doboard_task_widget';
// Attribute marking the page nodes highlighted for a task (to scroll to the actual spot place)
const SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE = 'data-spotfix-task-id';
// Characters of the text around a text spot kept in its metadata
const SPOTFIX_TEXT_CONTEXT_LENGTH = 32;
// The closest part of that context: still matching when the text a bit farther from the spot was edited
const SPOTFIX_TEXT_NEAR_CONTEXT_LENGTH = 8;
// A spot without stored context (or an element spot) is looked for on the whole page only if its text is
// at least this long: a short text may occur once on the page by chance, in an unrelated place
const SPOTFIX_PAGE_SEARCH_MIN_LENGTH = 20;
// A shorter text without context is looked for on the whole page only in an element whose path ends the same way
// (see spotFixIsPathTailMatching); a text shorter than this is never looked for on the whole page
const SPOTFIX_PAGE_SEARCH_SHORT_LENGTH = 6;
// The number of the last path indexes that must match
const SPOTFIX_PATH_TAIL_LENGTH = 1;
// The largest index of a node path step (a sanity limit for the stored metadata)
const SPOTFIX_NODE_PATH_MAX_INDEX = 100000;
// Longer image addresses are not stored
const SPOTFIX_IMAGE_URL_MAX_LENGTH = 2048;
// Query parameters of signed (temporary access) links: S3, CloudFront, Google Cloud Storage, Azure SAS, tokens.
// They are removed from a stored image address, so the spot metadata never gives access to a private image.
const SPOTFIX_URL_SECRET_PARAM = new RegExp('^(x-amz-.*|x-goog-.*|signature|key-pair-id|policy|expires|' +
    'googleaccessid|awsaccesskeyid|ossaccesskeyid|sig|se|sp|sv|sr|ss|srt|st|spr|skoid|sktid|skt|ske|sks|skv|' +
    'token|access_token|auth|authorization|jwt|hmac)$', 'i');
// The text the widget's tooltip added to element spots stored by the old code (textContent with the tooltip)
const SPOTFIX_LEGACY_TOOLTIP_TEXT =
    /(This issue already fixed\.|We are already working on this issue\.)\s*You can see history\s*Here/g;
// Elements whose text is not a page content, or where a highlight <span> cannot be inserted
const SPOTFIX_NON_CONTENT_TAGS = [
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA', 'SELECT', 'OPTION', 'OPTGROUP',
];
const SPOTFIX_HTML_NAMESPACE = 'http://www.w3.org/1999/xhtml';
// Raw page characters around an element read to get its context (markup indentation is collapsed afterwards)
const SPOTFIX_ELEMENT_CONTEXT_WINDOW = 2000;
// More elements than this matching the cheap signals of a changed element spot: too ambiguous to check the context
const SPOTFIX_ELEMENT_CANDIDATES_MAX = 50;

/**
 * Determines the type of selection
 * @param {Selection} selection - The DOM Selection object
 * @returns {string|null} Selection type
 */
function spotFixGetSelectionType(selection) {
    const range = selection.getRangeAt(0);
    const commonAncestor = range.commonAncestorContainer;

    // Case 1: Image selection
    if (spotFixGetSelectedImage(selection)) {
        return SPOTFIX_SELECTION_TYPE_IMG;
    }

    // Case 2: Element with nested content
    if (commonAncestor.nodeType === Node.ELEMENT_NODE &&
        commonAncestor.childNodes.length > 1 &&
        range.toString().trim() === '' &&
        range.startContainer === range.endContainer &&
        range.startContainer.nodeType === Node.ELEMENT_NODE) {
        return SPOTFIX_SELECTION_TYPE_ELEMENT;
    }

    // Case 3: Simple text
    const hasTextContent = range.toString().trim().length > 0;
    const isTextNode = commonAncestor.nodeType === Node.TEXT_NODE;
    const isCollapsed = range.collapsed;

    if (hasTextContent && (isTextNode || !isCollapsed)) {
        return SPOTFIX_SELECTION_TYPE_TEXT;
    }

    return null;
}

/**
 * Extracts selection data from DOM Selection object
 * @param {Selection} selection - The DOM Selection object
 * @returns {Object|null} Selection data with text, positions, URL and node path OR null (nothing)
 */
function spotFixGetSelectedData(selection) {
    // Prechecks:
    // Selection not provided
    if (!selection) {spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection not provided`'); return null;  }
    // Range not provided
    if (selection.rangeCount === 0) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Range not provided`'); return null; }
    // Several ranges provided
    if (selection.rangeCount > 1) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Several ranges provided`'); return null; }

    const range = selection.getRangeAt(0);
    // Selection must be within a single DOM element.
    const commonNode = range.commonAncestorContainer;
    const commonElement = commonNode.nodeType === Node.ELEMENT_NODE ? commonNode : commonNode.parentElement;
    if (commonElement === document.body && range.startContainer !== range.endContainer) {
        spotFixDebugLog('`spotFixGetSelectedData` skip: Selection is too broad');
        return null;
    }
    // The widget and the tooltips of highlights are not the page content: a spot there could not be found again
    if (spotFixIsWidgetNode(commonNode)) {
        spotFixDebugLog('`spotFixGetSelectedData` skip: Selection is inside the widget');
        return null;
    }

    // if (range.startContainer !== range.endContainer) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection within several tags nodes`'); return null; }

    // FIRST - check selection type
    const selectionType = spotFixGetSelectionType(selection);

    // Selection type not determined
    if (!selectionType) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection type not determined`'); return null; }

    // SECOND - generate selectedData for each selectionType
    let selectedText = '';
    let startSelectPosition = 0;
    let endSelectPosition = 0;
    let nodePath = '';
    let imageUrl = '';
    let textPrefix = '';
    let textSuffix = '';
    let elementTags = '';
    let elementSignals = {};

    switch (selectionType) {
        case SPOTFIX_SELECTION_TYPE_TEXT: {
            if (range.toString().trim().length === 0) {
                spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection text is empty`');
                return null;
            }
            // Positions are counted in the text of the anchor element (the one nodePath points to),
            // the same way spotFixLocateText / spotFixFindTextBounds read them back.
            const anchorElement = spotFixGetAnchorElement(commonNode);
            const textNodes = spotFixGetTextNodes(anchorElement);
            const anchorText = textNodes.map((node) => node.data).join('');
            const rawStart = spotFixGetTextOffset(textNodes, range.startContainer, range.startOffset);
            const rawEnd = spotFixGetTextOffset(textNodes, range.endContainer, range.endOffset);
            const rawText = anchorText.slice(rawStart, rawEnd);
            selectedText = rawText.trim();
            if (selectedText.length === 0) {
                spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection text is empty`');
                return null;
            }
            // Trim the positions together with the text
            startSelectPosition = rawStart + (rawText.length - rawText.trimStart().length);
            endSelectPosition = startSelectPosition + selectedText.length;
            nodePath = spotFixCalculateNodePath(anchorElement);
            // The page text around the selection (not limited by the anchor element, which may be a short <b> or <i>):
            // finds the right place when the text repeats or the content has moved
            ({textPrefix, textSuffix} = spotFixGetTextContext(range, rawText.length - rawText.trimStart().length,
                selectedText));
            break;
        }

        case SPOTFIX_SELECTION_TYPE_IMG:
            const imgElement = range.startContainer;
            const selectedImage = spotFixGetSelectedImage(selection);
            selectedText = spotFixGetImageLabel(selectedImage);
            nodePath = spotFixCalculateNodePath(selectedImage);
            // The image address (without access tokens): finds the image when the content has moved
            imageUrl = spotFixCleanImageUrl(selectedImage.currentSrc || selectedImage.src || '');
            // For images, positions represent the image element position in parent
            startSelectPosition = Array.from(imgElement.parentNode.children).indexOf(imgElement);
            endSelectPosition = startSelectPosition + 1;
            break;

        case SPOTFIX_SELECTION_TYPE_ELEMENT:
            const element = commonNode.nodeType === Node.ELEMENT_NODE ? commonNode : commonNode.parentElement;
            if (element.childNodes.length <= 1) {
                spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection have not inner data`');
                return null;
            }
            // Without the widget's tooltips: the same text spotFixIsSpotElement compares
            selectedText = spotFixGetTextNodes(element).map((node) => node.data).join('');
            // The tags of the element and its children: tells the element from another one at the same path
            // (an element without text cannot be checked by the text)
            elementTags = spotFixGetElementTags(element);
            // Id, classes and the page text around the element: find it when its own text changes
            // (counters, dates), see spotFixIsChangedSpotElement
            elementSignals = {
                elementId: element.id || '',
                elementClasses: spotFixGetElementClasses(element),
                ...spotFixGetElementContext(element),
            };
            nodePath = spotFixCalculateNodePath(element);
            // For elements, positions represent the element's position in parent
            startSelectPosition = Array.from(element.parentNode.children).indexOf(element);
            endSelectPosition = startSelectPosition + 1;
            break;
    }

    // Get page URL
    const pageURL = window.location.href;

    const selectedData = {
        startSelectPosition,
        endSelectPosition,
        selectedText: selectedText.trim(),
        pageURL,
        nodePath,
        selectionType,
        imageUrl: selectionType === SPOTFIX_SELECTION_TYPE_IMG ? imageUrl : '',
    };
    if (selectionType === SPOTFIX_SELECTION_TYPE_TEXT) {
        selectedData.textPrefix = textPrefix;
        selectedData.textSuffix = textSuffix;
    }
    if (selectionType === SPOTFIX_SELECTION_TYPE_ELEMENT) {
        selectedData.elementTags = elementTags;
        Object.assign(selectedData, elementSignals);
    }
    return selectedData;
}

/**
 * Highlight elements.
 * @param {[object]} spotsToBeHighlighted
 * @param widgetInstance
 */
function spotFixHighlightElements(spotsToBeHighlighted, widgetInstance) {
    const currentUserId = spotfixStorage.getItem('spotfix_user_id');
    const highlightStatuses = spotfixStorage.getItem('spotfix_highlight_statuses');

    if (currentUserId && highlightStatuses) {
        const userHighlightStatuses = JSON.parse(highlightStatuses)[currentUserId];
        if (userHighlightStatuses) {
            spotsToBeHighlighted = spotsToBeHighlighted.filter((spot) => {
                if (userHighlightStatuses[spot?.taskId] === undefined) return true;
                return userHighlightStatuses[spot?.taskId];
            });
        }
    }

    if (spotsToBeHighlighted.length === 0) return;

    // One task is highlighted once: a spot passed twice, or already highlighted, must not be wrapped twice
    const seenTasks = new Set();
    spotsToBeHighlighted = spotsToBeHighlighted.filter((spot) => {
        if (spot?.taskId === undefined || spot?.taskId === null || spot?.taskId === '') {
            return true;
        }
        const taskId = String(spot.taskId);
        if (seenTasks.has(taskId) ||
            document.querySelector(spotFixGetHighlightSelector(taskId))) {
            return false;
        }
        seenTasks.add(taskId);
        return true;
    });

    // Every spot is located and highlighted on its own: several spots in one element are all shown
    spotsToBeHighlighted.forEach((spot) => {
        // nodePath validating: is array
        if (!spot?.nodePath || !Array.isArray(spot?.nodePath)) {
            spotFixDebugLog('Invalid spot: missing or invalid nodePath: ' + spot);
            return;
        }

        // nodePath validating: is valid indexes list
        if (!spotFixIsValidNodePath(spot.nodePath)) {
            spotFixDebugLog('Invalid nodePath format: ' + spot.nodePath);
            return;
        }

        // A spot of another page must not be looked for on this one: its nodePath may point to any element here
        if (spot.pageURL && !spotFixIsCurrentPageUrl(spot.pageURL)) {
            spotFixDebugLog('Spot belongs to another page: ' + spot.pageURL);
            return;
        }

        if ( ! spot.selectionType ) {
            // @ToDo need to apply backward capability here
            // just `spot.selectionType = 'text';` is not able, this opens ability to unauthorized modify website content
            spotFixDebugLog('Selection type is not provided.');
            return;
        }

        // selectionType parameter validating
        if (
            ![
                SPOTFIX_SELECTION_TYPE_TEXT,
                SPOTFIX_SELECTION_TYPE_IMG,
                SPOTFIX_SELECTION_TYPE_ELEMENT,
            ].includes(spot.selectionType)
        ) {
            spotFixDebugLog('Invalid selection type: ' + spot.selectionType);
            return;
        }

        let place = null;
        try {
            place = spotFixLocateSpot(spot);
        } catch (error) {
            spotFixDebugLog('Error locating the spot: ' + error);
        }
        if (!place) {
            spotFixDebugLog('The spot is not found on the page: ' + spot.nodePath);
            return;
        }

        // MAIN LOGIC: highlight for the different types
        switch (place.type) {
        case SPOTFIX_SELECTION_TYPE_IMG:
            spotFixHighlightImageElement(place.element, spot.taskId);
            break;

        case SPOTFIX_SELECTION_TYPE_ELEMENT:
            spotFixHighlightNestedElement(place.element, spot.taskId);
            break;

        case SPOTFIX_SELECTION_TYPE_TEXT:
            try {
                spotFixHighlightText(place, spot, widgetInstance);
            } catch (error) {
                spotFixDebugLog('Error updating element content: ' + error);
            }
            break;
        }
    });
}

/**
 * Find the place of the spot on the current page.
 * The element of nodePath is checked first; when the content has moved (nodePath points to another element),
 * the spot is looked for on the whole page, and only an unambiguous match is used.
 * Only what is already on the page is ever returned: nothing is inserted from the metadata.
 * @param {object} spot Spot metadata
 * @return {{type: string, element: Element}|{type: string, textNodes: Text[], start: int, end: int}|null}
 */
function spotFixLocateSpot(spot) {
    if (!spot || !Array.isArray(spot.nodePath) || !spotFixIsValidNodePath(spot.nodePath)) {
        return null;
    }
    let element = spotFixRetrieveNodeFromPath(spot.nodePath);
    if (element && spotFixIsWidgetNode(element)) {
        element = null;
    }

    switch (spot.selectionType) {
    case SPOTFIX_SELECTION_TYPE_TEXT:
        return spotFixLocateText(spot, element);

    case SPOTFIX_SELECTION_TYPE_IMG: {
        const image = element && spotFixIsSpotImage(spot, element) ? element : spotFixFindSpotImage(spot);
        return image ? {type: SPOTFIX_SELECTION_TYPE_IMG, element: image} : null;
    }

    case SPOTFIX_SELECTION_TYPE_ELEMENT: {
        let found = element && spotFixIsSpotElement(spot, element) ? element : spotFixFindSpotElement(spot);
        if (found && found === element) {
            // The elements were reordered or a look-alike was inserted at the path: if the text around the path
            // element differs on both sides and exactly one other element has the stored text around it, it is that one
            found = spotFixPreferContextMatch(spot, found);
        }
        if (!found) {
            // The element text has changed: found by its other signals
            found = spotFixFindChangedSpotElement(spot, element);
        }
        return found ? {type: SPOTFIX_SELECTION_TYPE_ELEMENT, element: found} : null;
    }
    }
    return null;
}

/**
 * Is the spot of the current page lost: its content was changed, deleted or moved to another URL.
 * Spots without a selection type (they are never highlighted) are checked by the path only.
 * @param {object} meta Spot metadata
 * @return {boolean}
 */
function spotFixIsSpotLost(meta) {
    if (!meta || !meta.nodePath || !spotFixIsCurrentPageUrl(meta.pageURL)) {
        return false;
    }
    if (!meta.selectionType) {
        return !spotFixRetrieveNodeFromPath(meta.nodePath);
    }
    try {
        return !spotFixLocateSpot(meta);
    } catch (e) {
        return true;
    }
}

/**
 * Tags of the element and of its children as they are without highlights, e.g. "DIV>HR,BR,HR"
 * @param {Element} element
 * @return {string}
 */
function spotFixGetElementTags(element) {
    return element.tagName + '>' + spotFixGetCleanChildren(element).map((child) => child.tagName).join(',');
}

/**
 * Text with whitespace collapsed
 * @param {string} text
 * @return {string}
 */
function spotFixCollapseText(text) {
    return text.replace(/\s+/g, ' ').trim();
}

/**
 * The text an element spot is compared by: collapsed, without the tooltip text stored by the old code
 * @param {object} spot
 * @return {string}
 */
function spotFixGetElementSpotText(spot) {
    if (typeof spot.selectedText !== 'string') {
        return '';
    }
    return spotFixCollapseText(spotFixCollapseText(spot.selectedText).replace(SPOTFIX_LEGACY_TOOLTIP_TEXT, ''));
}

/**
 * Find the element of an element spot on the whole page by its text. Used only when it is unambiguous:
 * one element has this text, or the elements that have it are nested in one another (wrappers around the content)
 * and only one of them is as deep as the stored path.
 * @param {object} spot
 * @return {Element|null}
 */
function spotFixFindSpotElement(spot) {
    if (!document.body) {
        return null;
    }
    const spotText = spotFixGetElementSpotText(spot);
    if (spotText.length < SPOTFIX_PAGE_SEARCH_MIN_LENGTH) {
        return spotFixFindSpotElementByTags(spot);
    }
    const candidates = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT, {
        acceptNode(node) {
            if (
                !spotFixCanHoldHighlight(node) ||
                node.classList.contains(SPOTFIX_WIDGET_ROOT_CLASS) ||
                node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS)
            ) {
                return NodeFilter.FILTER_REJECT;
            }
            if (spotFixIsHighlightWrapper(node)) {
                return NodeFilter.FILTER_SKIP;
            }
            // Cheap check first: the element text must contain the spot text. A tooltip of another highlight
            // inside the element breaks its text, so then the text is taken without tooltips (slower)
            const text = node.querySelector('.' + SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS) ?
                spotFixGetTextNodes(node).map((textNode) => textNode.data).join('') :
                node.textContent;
            return spotFixCollapseText(text).includes(spotText) ?
                NodeFilter.FILTER_ACCEPT :
                NodeFilter.FILTER_REJECT;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        if (node.childNodes.length > 1 && spotFixIsSpotElement(spot, node)) {
            candidates.push(node);
        }
    }
    if (candidates.length === 1) {
        return candidates[0];
    }
    const nested = candidates.every((item, i) => i === 0 || candidates[i - 1].contains(item));
    if (candidates.length === 0 || !nested) {
        return null;
    }
    const sameDepth = candidates.filter((item) => spotFixCalculateNodePath(item).length === spot.nodePath.length);
    return sameDepth.length === 1 ? sameDepth[0] : null;
}

/**
 * The element of the path matches the spot, but the page text around it differs from the stored one on both sides:
 * another element that is the spot too and has exactly the stored text around it (the only one) is preferred.
 * Otherwise the path element is kept (e.g. the text around it was edited).
 * @param {object} spot
 * @param {Element} element
 * @return {Element}
 */
function spotFixPreferContextMatch(spot, element) {
    if (!spotFixHasElementSignals(spot) || !spot.elementPrefix || !spot.elementSuffix || !document.body) {
        return element;
    }
    const page = spotFixGetPageText();
    const context = spotFixGetElementContext(element, page);
    if (context.elementPrefix === spot.elementPrefix || context.elementSuffix === spot.elementSuffix) {
        return element;
    }
    const tagName = spot.elementTags.split('>')[0];
    const candidates = Array.from(document.body.getElementsByTagName(tagName)).filter((item) =>
        item !== element && item.childNodes.length > 1 && !spotFixIsWidgetNode(item) &&
        spot.elementTags === spotFixGetElementTags(item));
    if (candidates.length > SPOTFIX_ELEMENT_CANDIDATES_MAX) {
        return element;
    }
    const matches = candidates.filter((item) => {
        const itemContext = spotFixGetElementContext(item, page);
        return itemContext.elementPrefix === spot.elementPrefix && itemContext.elementSuffix === spot.elementSuffix &&
            spotFixIsSpotElement(spot, item);
    });
    return matches.length === 1 ? matches[0] : element;
}

/**
 * Find an element spot with a short or empty text (e.g. a block of <hr>s) by the stored tags of the element
 * and its children. Like a short text spot, it is trusted only if one element on the page matches
 * and it stands where the spot element stood (see spotFixIsPathTailMatching).
 * @param {object} spot
 * @return {Element|null}
 */
function spotFixFindSpotElementByTags(spot) {
    if (typeof spot.elementTags !== 'string' || spot.elementTags === '') {
        return null;
    }
    const tagName = spot.elementTags.split('>')[0];
    const candidates = Array.from(document.body.getElementsByTagName(tagName)).filter((element) =>
        !spotFixIsWidgetNode(element) && spotFixIsSpotElement(spot, element));
    if (candidates.length !== 1) {
        return null;
    }
    return spotFixIsPathTailMatching(spotFixCalculateNodePath(candidates[0]), spot.nodePath) ? candidates[0] : null;
}

/**
 * Is the element of nodePath still the element of the spot: its text is the stored one.
 * The text is compared without the widget's tooltips and with whitespace collapsed;
 * a spot stored with an empty text (an element without text, e.g. <hr>s) needs an element without text;
 * spots stored without a text field are checked by the path only, as before.
 * @param {object} spot
 * @param {Element} element
 * @return {boolean}
 */
function spotFixIsSpotElement(spot, element) {
    // An element spot is created only on an element with several child nodes
    if (element.childNodes.length <= 1) {
        return false;
    }
    if (typeof spot.elementTags === 'string' && spot.elementTags !== '' &&
        spot.elementTags !== spotFixGetElementTags(element)) {
        return false;
    }
    if (typeof spot.selectedText !== 'string') {
        return true;
    }
    const elementText = spotFixCollapseText(spotFixGetTextNodes(element).map((node) => node.data).join(''));
    if (spot.selectedText.trim() === '') {
        // Without a text the tags only would match any identical block (e.g. another divider at the same path)
        return elementText === '' && spotFixIsSameEmptyElement(spot, element);
    }
    // Another element has the stored id: that one is the spot, not this look-alike. An id that is not on the page
    // any more is no evidence (sites often generate ids anew on every load)
    if (spot.elementId && element.id !== spot.elementId && document.getElementById(spot.elementId)) {
        return false;
    }
    // Element spots stored by the old code may contain the text of a highlight tooltip
    return elementText === spotFixCollapseText(spot.selectedText) || elementText === spotFixGetElementSpotText(spot);
}

/**
 * An element spot without a text (e.g. a block of <hr>s): is the element the one of the spot by its stored id
 * and the page text around it. One side of the text is enough (the text on the other side may have been edited);
 * an identical block elsewhere has another text around it. Spots stored without these signals are not checked.
 * @param {object} spot
 * @param {Element} element
 * @return {boolean}
 */
function spotFixIsSameEmptyElement(spot, element) {
    if (spot.elementId && element.id !== spot.elementId) {
        return false;
    }
    // Nothing to tell the element by (no id and no text around it when the spot was made): accepted as before
    if (!spotFixHasElementSignals(spot) || (!spot.elementPrefix && !spot.elementSuffix && !spot.elementId)) {
        return true;
    }
    const context = spotFixGetElementContext(element);
    // An empty side is no evidence: after the first or the last divider is deleted, another one may have no text
    // on that side too
    return (!!spot.elementPrefix && context.elementPrefix === spot.elementPrefix) ||
        (!!spot.elementSuffix && context.elementSuffix === spot.elementSuffix) ||
        (!!spot.elementId && element.id === spot.elementId);
}

/**
 * Classes of the element without the widget's own ones, sorted: "card card--big"
 * @param {Element} element
 * @return {string}
 */
function spotFixGetElementClasses(element) {
    return Array.from(element.classList)
        .filter((name) => !name.startsWith(SPOTFIX_WIDGET_ROOT_CLASS))
        .sort()
        .join(' ');
}

/**
 * The page text right before and right after the element (whitespace collapsed)
 * @param {Element} element
 * @param {{nodes: Text[], text: string}} [page] The page text, when it is already collected
 * @return {{elementPrefix: string, elementSuffix: string}}
 */
function spotFixGetElementContext(element, page) {
    page = page || spotFixGetPageText();
    const start = spotFixGetTextOffset(page.nodes, element, 0);
    const end = spotFixGetTextOffset(page.nodes, element, element.childNodes.length);
    // Markup indentation may take many characters: a wider part is collapsed, then cut
    const before = spotFixCollapseText(page.text.slice(Math.max(0, start - SPOTFIX_ELEMENT_CONTEXT_WINDOW), start));
    const after = spotFixCollapseText(page.text.slice(end, end + SPOTFIX_ELEMENT_CONTEXT_WINDOW));
    return {
        elementPrefix: before.slice(-SPOTFIX_TEXT_CONTEXT_LENGTH),
        elementSuffix: after.slice(0, SPOTFIX_TEXT_CONTEXT_LENGTH),
    };
}

/**
 * Text nodes of the page and their joined text
 * @return {{nodes: Text[], text: string}}
 */
function spotFixGetPageText() {
    // Collected once and reused by all spot lookups until the page changes (the site, a highlight, the widget):
    // pending mutation records are taken synchronously, so a change made just before is never missed
    if (!document.body) {
        return {nodes: [], text: ''};
    }
    if (!spotFixPageTextObserver || spotFixPageTextObserved !== document.body) {
        if (spotFixPageTextObserver) {
            spotFixPageTextObserver.disconnect();
        }
        spotFixPageTextObserver = new MutationObserver(() => {
            spotFixPageTextCache = null;
        });
        spotFixPageTextObserver.observe(document.body, {childList: true, subtree: true, characterData: true});
        spotFixPageTextObserved = document.body;
        spotFixPageTextCache = null;
    }
    if (spotFixPageTextObserver.takeRecords().length > 0) {
        spotFixPageTextCache = null;
    }
    if (!spotFixPageTextCache) {
        const nodes = spotFixGetPageTextNodes();
        spotFixPageTextCache = {nodes, text: nodes.map((node) => node.data).join('')};
    }
    return spotFixPageTextCache;
}

// The page text cache of spotFixGetPageText and the observer that drops it when the page changes
let spotFixPageTextCache = null;
let spotFixPageTextObserver = null;
let spotFixPageTextObserved = null;

/**
 * Is the element the one of an element spot whose own text has changed (a counter, a date).
 * Checked by the signals stored with the spot:
 *  - structure: the tags of the element and its children (elementTags);
 *  - identity: the same id, or the same classes;
 *  - context: the same page text right before and right after the element.
 * Two signals of three are needed, but the classes are not unique (identical cards of a list): classes and structure
 * are trusted only together with the context. An id is unique: id and structure are enough.
 * The context must match on both sides: when the spot element is removed, its neighbour inherits one side.
 * An element with the unchanged text and structure needs only one side (its neighbour was removed or changed).
 * Spots stored without these signals (by older versions) are not checked this way.
 * @param {object} spot
 * @param {Element} element
 * @param {{nodes: Text[], text: string}} [page] The page text, when it is already collected
 * @return {boolean}
 */
function spotFixIsChangedSpotElement(spot, element, page) {
    if (!spotFixHasElementSignals(spot) || element.childNodes.length <= 1 || spotFixIsWidgetNode(element)) {
        return false;
    }
    // Another element has the stored id: that one is the spot (as in spotFixIsSpotElement)
    if (spot.elementId && element.id !== spot.elementId && document.getElementById(spot.elementId)) {
        return false;
    }
    const structure = spot.elementTags === spotFixGetElementTags(element);
    const sameId = !!spot.elementId && element.id === spot.elementId;
    const sameClasses = !!spot.elementClasses && spotFixGetElementClasses(element) === spot.elementClasses;
    if (sameId && structure) {
        return true;
    }
    if (!structure && !sameId && !sameClasses) {
        return false;
    }
    // Both sides: when the spot element is removed, the next element gets its text before it (and the previous one
    // gets its text after it), so one side alone would point to a neighbour
    const context = spotFixGetElementContext(element, page);
    const samePrefix = !!spot.elementPrefix && context.elementPrefix === spot.elementPrefix;
    const sameSuffix = !!spot.elementSuffix && context.elementSuffix === spot.elementSuffix;
    const sameContext = !!(spot.elementPrefix || spot.elementSuffix) &&
        context.elementPrefix === spot.elementPrefix && context.elementSuffix === spot.elementSuffix;
    if (sameContext && (structure || sameId || sameClasses)) {
        return true;
    }
    // The element itself is unchanged (text and structure) and a neighbour was removed or changed: one side is enough
    return (samePrefix || sameSuffix) && spotFixIsSpotElement(spot, element);
}

/**
 * Was the element spot stored with the signals of spotFixIsChangedSpotElement
 * @param {object} spot
 * @return {boolean}
 */
function spotFixHasElementSignals(spot) {
    return typeof spot.elementTags === 'string' && spot.elementTags !== '' &&
        typeof spot.elementPrefix === 'string' && typeof spot.elementSuffix === 'string';
}

/**
 * Find the element of an element spot whose text has changed (see spotFixIsChangedSpotElement):
 * the element of nodePath first, then the only matching element of the same tag on the page
 * @param {object} spot
 * @param {Element|null} pathElement The element of nodePath
 * @return {Element|null}
 */
function spotFixFindChangedSpotElement(spot, pathElement) {
    if (!spotFixHasElementSignals(spot) || !document.body) {
        return null;
    }
    const page = spotFixGetPageText();
    if (pathElement && spotFixIsChangedSpotElement(spot, pathElement, page)) {
        return pathElement;
    }
    // An id is unique: the element with the stored id is checked first, whatever the number of look-alikes
    const byId = spot.elementId ? document.getElementById(spot.elementId) : null;
    if (byId && spotFixIsChangedSpotElement(spot, byId, page)) {
        return byId;
    }
    const tagName = spot.elementTags.split('>')[0];
    // The cheap signals first: the context is checked only for the elements that can still match
    const candidates = Array.from(document.body.getElementsByTagName(tagName)).filter((element) =>
        element.childNodes.length > 1 && !spotFixIsWidgetNode(element) && (
            spot.elementTags === spotFixGetElementTags(element) ||
            (!!spot.elementId && element.id === spot.elementId) ||
            (!!spot.elementClasses && spotFixGetElementClasses(element) === spot.elementClasses)
        ));
    if (candidates.length > SPOTFIX_ELEMENT_CANDIDATES_MAX) {
        return null;
    }
    const matches = candidates.filter((element) => spotFixIsChangedSpotElement(spot, element, page));
    return matches.length === 1 ? matches[0] : null;
}

/**
 * Find the text of a text spot: in the element of nodePath, then on the whole page
 * @param {object} spot
 * @param {Element|null} element The element of nodePath
 * @return {{type: string, textNodes: Text[], start: int, end: int}|null}
 */
function spotFixLocateText(spot, element) {
    const quote = spot.selectedText;
    if (!quote || typeof quote !== 'string') {
        spotFixDebugLog('Provided metadata is invalid.');
        return null;
    }

    if (element) {
        // Only the text that can be highlighted (as on the whole page): a quote left only in a <script> is lost
        const textNodes = spotFixGetContentTextNodes(element);
        const text = textNodes.map((node) => node.data).join('');
        const bounds = spotFixFindTextBounds(
            text,
            quote,
            parseInt(spot.startSelectPosition) || 0,
            parseInt(spot.endSelectPosition) || 0,
            spot,
        );
        if (bounds && spotFixIsPageContextAround(spot, text, textNodes, bounds)) {
            return {type: SPOTFIX_SELECTION_TYPE_TEXT, textNodes, start: bounds.start, end: bounds.end};
        }
    }

    // The content has moved: look for the text on the whole page
    const {nodes: pageTextNodes, text: pageText} = spotFixGetPageText();
    const index = spotFixFindQuote(pageText, quote, spot, false);
    if (index === -1) {
        return null;
    }
    // A short text without context may occur once on the page by chance: it is trusted only in an element
    // that stands where the spot element stood (same depth, same last indexes; content added above changes
    // only the upper part of the path)
    const hasContext = !!(spot.textPrefix || spot.textSuffix);
    if (!hasContext && quote.trim().length < SPOTFIX_PAGE_SEARCH_MIN_LENGTH) {
        const anchor = spotFixGetTextRangeAnchor(pageTextNodes, index, index + quote.length);
        if (!anchor || !spotFixIsPathTailMatching(spotFixCalculateNodePath(anchor), spot.nodePath)) {
            return null;
        }
    }
    return {type: SPOTFIX_SELECTION_TYPE_TEXT, textNodes: pageTextNodes, start: index, end: index + quote.length};
}

/**
 * The text found in the element of nodePath: is its stored context not contradicted by the page.
 * When the quote fills the element (e.g. <i>word</i>), the element has no text around it to compare the context
 * with, so any element with the same word would pass: then the context is compared with the page text around it.
 * Accepted if one side matches there, if there is nothing to compare there either, or if the text occurs
 * only once on the page (the context was edited on both sides).
 * @param {object} spot
 * @param {string} text Element text
 * @param {Text[]} textNodes Element text nodes
 * @param {{start: int, end: int}} bounds The text in the element
 * @return {boolean}
 */
function spotFixIsPageContextAround(spot, text, textNodes, bounds) {
    const prefix = typeof spot.textPrefix === 'string' ? spot.textPrefix : '';
    const suffix = typeof spot.textSuffix === 'string' ? spot.textSuffix : '';
    if (!prefix && !suffix) {
        return true;
    }
    // The element holds the whole stored context around the text: it has been checked there
    // (a part of it, e.g. the spaces of <span> needle </span>, would let an identical element pass)
    const hasFullPrefix = !prefix || bounds.start >= prefix.length;
    const hasFullSuffix = !suffix || text.length - bounds.end >= suffix.length;
    if (hasFullPrefix && hasFullSuffix) {
        return true;
    }

    const quote = text.slice(bounds.start, bounds.end);
    let position = 0;
    let startNode = null;
    let startOffset = 0;
    for (const node of textNodes) {
        if (bounds.start < position + node.data.length) {
            startNode = node;
            startOffset = bounds.start - position;
            break;
        }
        position += node.data.length;
    }
    const {nodes: pageTextNodes, text: pageText} = spotFixGetPageText();
    const pageIndex = startNode ? spotFixGetTextOffset(pageTextNodes, startNode, startOffset) : -1;
    if (pageIndex < 0 || pageText.slice(pageIndex, pageIndex + quote.length) !== quote) {
        // The element text is not a part of the page text (e.g. a hidden element): nothing to compare with
        return true;
    }
    const pageBefore = spotFixIsPrefixMatching(pageText, pageIndex, prefix);
    const pageAfter = spotFixIsSuffixMatching(pageText, pageIndex + quote.length, suffix);
    if (pageBefore === true || pageAfter === true || spotFixIsContextUnknown(pageBefore, pageAfter, prefix, suffix)) {
        return true;
    }
    return pageText.indexOf(quote) === pageText.lastIndexOf(quote);
}

/**
 * The page element the [start, end) part of the joined text is in (as spotFixGetSelectedData anchors a selection)
 * @param {Text[]} textNodes
 * @param {int} start
 * @param {int} end
 * @return {Element|null}
 */
function spotFixGetTextRangeAnchor(textNodes, start, end) {
    let position = 0;
    let first = null;
    let last = null;
    for (const node of textNodes) {
        const nodeStart = position;
        position += node.data.length;
        if (position <= start || nodeStart >= end) {
            continue;
        }
        first = first || node;
        last = node;
    }
    if (!first) {
        return null;
    }
    const range = document.createRange();
    range.setStartBefore(first);
    range.setEndAfter(last);
    let common = range.commonAncestorContainer;
    if (first === last) {
        common = first.parentNode;
    }
    return spotFixGetAnchorElement(common);
}

/**
 * Do two node paths have the same depth and the same last indexes
 * @param {int[]} path
 * @param {int[]} storedPath
 * @return {boolean}
 */
function spotFixIsPathTailMatching(path, storedPath) {
    if (!Array.isArray(path) || !Array.isArray(storedPath) || path.length !== storedPath.length) {
        return false;
    }
    const tail = Math.min(SPOTFIX_PATH_TAIL_LENGTH, path.length);
    return path.slice(-tail).every((index, i) => index === storedPath[storedPath.length - tail + i]);
}

/**
 * Highlight image element by adding class
 * @param {Element} element
 * @param {int|string} taskId
 */
function spotFixHighlightImageElement(element, taskId) {
    if (element.tagName !== 'IMG') {
        spotFixDebugLog('Expected IMG element for image highlight, got: ' + element.tagName);
        return;
    }
    element.classList.add(SPOTFIX_IMAGE_HIGHLIGHT_CLASS);
    spotFixMarkHighlight(element, taskId);
}

/**
 * Highlight nested element by adding class
 * @param {Element} element
 * @param {int|string} taskId
 */
function spotFixHighlightNestedElement(element, taskId) {
    element.classList.add(SPOTFIX_ELEMENT_HIGHLIGHT_CLASS);
    spotFixMarkHighlight(element, taskId);
}

/**
 * Remember which task a highlighted node belongs to. One image or element may be the spot of several tasks:
 * the attribute keeps all of them, separated by spaces (see spotFixGetHighlightSelector)
 * @param {Element} element
 * @param {int|string} taskId
 */
function spotFixMarkHighlight(element, taskId) {
    if (taskId === undefined || taskId === null || taskId === '') {
        return;
    }
    const id = String(taskId).trim();
    const ids = (element.getAttribute(SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE) || '').split(/\s+/).filter(Boolean);
    if (id && !ids.includes(id)) {
        ids.push(id);
        element.setAttribute(SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE, ids.join(' '));
    }
}

/**
 * Selector of the highlighted nodes of the task
 * @param {int|string} taskId
 * @return {string}
 */
function spotFixGetHighlightSelector(taskId) {
    return `[${SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE}~="${CSS.escape(String(taskId).trim())}"]`;
}

/**
 * Highlight the located text of a spot with span wrapping
 * @param {{textNodes: Text[], start: int, end: int}} place
 * @param {object} spot
 * @param {object} widgetInstance
 */
function spotFixHighlightText(place, spot, widgetInstance) {
    // Wrap every text node of the range separately: the page elements are never split, moved or replaced,
    // so spotFixRemoveHighlights() brings the DOM back exactly as it was.
    const wrappers = spotFixWrapTextRange(place.textNodes, place.start, place.end);
    if (wrappers.length === 0) {
        return;
    }
    wrappers.forEach((wrapper) => spotFixMarkHighlight(wrapper, spot.taskId));

    const tooltipTitleText = spot.isFixed ?
        `This issue already fixed.` :
        `We are already working on this issue.`;
    const safeTaskId = String(spot.taskId ?? '').replace(/[^\w-]/g, '');

    const tooltipSpan = document.createElement('span');
    tooltipSpan.className = SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS;
    tooltipSpan.innerHTML = `
        <div class="doboard_task_widget-text_selection_tooltip_element">
            <span class="doboard_task_widget-text_selection_tooltip_icon"></span>
            <span>
                <div>${tooltipTitleText}</div>
                <div>You can see history <span class="doboard_task_widget-see-task doboard_task_widget-see-task__task-id-${safeTaskId}">Here</span></div>
            </span>
        </div>
    `;
    wrappers[0].insertBefore(tooltipSpan, wrappers[0].firstChild);
    // A highlight broken into several lines: the tooltip is put over the start of the text,
    // not in the middle of the box between the first and the last line
    tooltipSpan.classList.toggle(SPOTFIX_TOOLTIP_MULTILINE_CLASS, wrappers[0].getClientRects().length > 1);

    const link = tooltipSpan.querySelector('.doboard_task_widget-see-task');
    if (link && widgetInstance) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            widgetInstance.currentActiveTaskId = safeTaskId;
            widgetInstance.showOneTask();
        });
    }
}

const SPOTFIX_TOOLTIP_MULTILINE_CLASS = 'doboard_task_widget-text_selection_tooltip--multiline';

/**
 * Scroll to the spot: to its actual highlight if it is on the page, otherwise to the element of the path
 * @param {array} path - The path to the element
 * @param {int|string} [taskId] - The task of the spot
 * @return {boolean} - True if the element was found and scrolled to, false otherwise
 */
function spotFixScrollToNodePath(path, taskId) {
    let node = null;
    if (taskId !== undefined && taskId !== null && taskId !== '') {
        node = document.querySelector(spotFixGetHighlightSelector(taskId));
    }
    if (!node) {
        node = spotFixRetrieveNodeFromPath(path);
    }
    if (node && node.scrollIntoView) {
        node.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return true;
    }
    return false;
}

function spotFixRemoveHighlights() {
    const textSelectionclassName = 'doboard_task_widget-text_selection';
    const spans = document.querySelectorAll('.' + textSelectionclassName);
    const affectedParents = new Set(); // Track unique parents

    spans.forEach(span => {
        const parent = span.parentNode;
        affectedParents.add(parent); // Mark parent as affected
        const tooltip = span.querySelector('.doboard_task_widget-text_selection_tooltip');
        if (tooltip) tooltip.remove();

        // Move all child nodes out of the span and into the parent
        while (span.firstChild) {
            parent.insertBefore(span.firstChild, span);
        }
        parent.removeChild(span);
    });

    // Normalize all affected parents to merge adjacent text nodes
    affectedParents.forEach(parent => parent.normalize());

    const elementSelectionClassName = 'doboard_task_widget-element_selection';
    const elements = document.querySelectorAll(`.${elementSelectionClassName}`);
    elements.forEach(element => {
        element.classList.remove(elementSelectionClassName);
    });
    const imageSelectionClassName = 'doboard_task_widget-image_selection';
    const images = document.querySelectorAll(`.${imageSelectionClassName}`);
    images.forEach(element => {
        element.classList.remove(imageSelectionClassName);
    });

    document.querySelectorAll(`[${SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE}]`).forEach((element) => {
        element.removeAttribute(SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE);
    });
}

/**
 * Validate nodePath as array of indices
 * @param {Array} nodePath
 * @returns {boolean}
 */
function spotFixIsValidNodePath(nodePath) {
    if (!Array.isArray(nodePath)) return false;
    if (nodePath.length === 0) return false;

    return nodePath.every(index => {
        // Long lists, tables and feeds can have thousands of siblings
        return Number.isInteger(index) && index >= 0 && index < SPOTFIX_NODE_PATH_MAX_INDEX;
    });
}

/**
 * Try to find selected image in selection.
 * @param selection
 * @returns {Node|*|null}
 */
function spotFixGetSelectedImage(selection) {

    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
        return null;
    }

    const range = selection.getRangeAt(0);

    // Is current end container IMG
    if (range.startContainer === range.endContainer &&
        range.startContainer.nodeType === Node.ELEMENT_NODE &&
        range.startContainer.tagName === 'IMG') {
        return range.startContainer;
    }

    // Get img in the range
    const walker = document.createTreeWalker(
        range.commonAncestorContainer,
        NodeFilter.SHOW_ELEMENT,
        {
            acceptNode: function(node) {
                return node.tagName === 'IMG' &&
                spotFixIsElementInRange(node, range) ?
                    NodeFilter.FILTER_ACCEPT :
                    NodeFilter.FILTER_REJECT;
            }
        }
    );

    let imgNode = walker.nextNode();
    if (imgNode) {
        return imgNode;
    }

    // start/end containers
    const startElement = spotFixGetElementFromNode(range.startContainer);
    const endElement = spotFixGetElementFromNode(range.endContainer);

    // If selection starts on image
    if (startElement && startElement.tagName === 'IMG' &&
        spotFixIsElementPartiallySelected(startElement, range)) {
        return startElement;
    }

    if (endElement && endElement.tagName === 'IMG' &&
        spotFixIsElementPartiallySelected(endElement, range)) {
        return endElement;
    }

    // 4. Get closest IMG
    const nearbyElements = spotFixFindNearbyElements(range);
    for (const element of nearbyElements) {
        if (element.tagName === 'IMG') {
            return element;
        }
    }

    return null;
}

function spotFixIsElementInRange(element, range) {
    const elementRange = document.createRange();
    elementRange.selectNode(element);
    return range.compareBoundaryPoints(Range.START_TO_START, elementRange) <= 0 &&
        range.compareBoundaryPoints(Range.END_TO_END, elementRange) >= 0;
}

function spotFixIsElementPartiallySelected(element, range) {
    const elementRect = element.getBoundingClientRect();
    const rangeRect = range.getBoundingClientRect();

    //  bounding rectangles is crossed
    return !(elementRect.right < rangeRect.left ||
        elementRect.left > rangeRect.right ||
        elementRect.bottom < rangeRect.top ||
        elementRect.top > rangeRect.bottom);
}

function spotFixGetElementFromNode(node) {
    return node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
}

/**
 * Find nearby elements in the range.
 * @param range
 * @returns {*[]}
 */
function spotFixFindNearbyElements(range) {
    const elements = [];
    const container = range.commonAncestorContainer;

    // search elements
    const previousElement = container.previousElementSibling;
    const nextElement = container.nextElementSibling;

    if (previousElement) {
        elements.push(previousElement);
    }
    if (nextElement) {
        elements.push(nextElement);
    }

    // Also check child container
    if (container.nodeType === Node.ELEMENT_NODE) {
        const children = container.children;
        for (let i = 0; i < children.length; i++) {
            if (spotFixIsElementPartiallySelected(children[i], range)) {
                elements.push(children[i]);
            }
        }
    }

    return elements;
}

/**
 * Calculate the path of a DOM node: indexes of element children from document down to the node.
 * The widget's highlight wrappers and tooltips are ignored, so the path is the same as on the page
 * without highlights (that is how spotFixRetrieveNodeFromPath reads it back).
 *
 * @param {Node} node
 * @return {int[]}
 */
function spotFixCalculateNodePath(node) {
    const path = [];
    while (node && node !== document) {
        const parent = spotFixGetCleanParent(node);
        if (!parent) {
            break;
        }
        const siblings = parent === document ? Array.from(document.children) : spotFixGetCleanChildren(parent);
        path.unshift(siblings.indexOf(node));
        node = parent;
    }

    return path;
}

/**
 * Page address without the parts that do not change the page:
 * tracking parameters, a trailing slash and an in-page anchor (#spotfix_..., #section).
 * Other parameters and SPA hash routes (#/page, #!/page) are kept: they can define the page.
 * @param {string} url
 * @return {string}
 */
function spotFixNormalizePageUrl(url) {
    try {
        const parsed = new URL(url, window.location.href);
        const trackingParam = /^(utm_.*|fbclid|gclid|dclid|gbraid|wbraid|msclkid|yclid|_ga|_gl|mc_cid|mc_eid)$/i;
        Array.from(parsed.searchParams.keys())
            .filter((key) => trackingParam.test(key))
            .forEach((key) => parsed.searchParams.delete(key));
        if (!/^#!?\//.test(parsed.hash)) {
            parsed.hash = '';
        }
        // The query is always serialized the same way: deleting a parameter re-encodes the rest (%20 -> +)
        const search = parsed.searchParams.toString();
        return parsed.origin + parsed.pathname.replace(/\/+$/, '') + (search ? '?' + search : '') + parsed.hash;
    } catch (e) {
        return String(url);
    }
}

/**
 * Is the address the same page as the current one
 * @param {string} url
 * @return {boolean}
 */
function spotFixIsCurrentPageUrl(url) {
    if (typeof url !== 'string' || url === '') {
        return false;
    }
    return spotFixNormalizePageUrl(url) === spotFixNormalizePageUrl(window.location.href);
}

/**
 * Is the node a part of the widget itself (not of the page)
 * @param {Node} node
 * @return {boolean}
 */
function spotFixIsWidgetNode(node) {
    const element = node && node.nodeType === Node.ELEMENT_NODE ? node : node && node.parentElement;
    return !!element && !!element.closest('.' + SPOTFIX_WIDGET_ROOT_CLASS + ', .' + SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS);
}

/**
 * Text nodes of the whole page in document order: without the widget, its tooltips and non-content elements
 * @return {Text[]}
 */
function spotFixGetPageTextNodes() {
    const nodes = [];
    if (!document.body) {
        return nodes;
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                return NodeFilter.FILTER_ACCEPT;
            }
            if (
                !spotFixCanHoldHighlight(node) ||
                node.classList.contains(SPOTFIX_WIDGET_ROOT_CLASS) ||
                node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS)
            ) {
                return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_SKIP;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        nodes.push(node);
    }
    return nodes;
}

/**
 * Can a highlight <span> be put into the element: an HTML content element (not SVG / MathML, script, form field)
 * @param {Element} element
 * @return {boolean}
 */
function spotFixCanHoldHighlight(element) {
    return !!element &&
        element.namespaceURI === SPOTFIX_HTML_NAMESPACE &&
        !SPOTFIX_NON_CONTENT_TAGS.includes(element.tagName);
}

/**
 * Find the spot text in a text.
 * Spots created with the text around them (textPrefix / textSuffix) are matched by that context.
 * Inside the element of nodePath a single occurrence is enough; on the whole page an occurrence is used only if
 * its context matches, or (for spots without context) if the text is long enough and occurs once on the page.
 * @param {string} text
 * @param {string} quote The spot text
 * @param {object} spot Spot metadata
 * @param {boolean} insideAnchor Is the text the one of the nodePath element
 * @return {int} Position of the text or -1
 */
function spotFixFindQuote(text, quote, spot, insideAnchor) {
    const occurrences = [];
    let index = text.indexOf(quote);
    while (index !== -1) {
        occurrences.push(index);
        index = text.indexOf(quote, index + 1);
    }
    if (occurrences.length === 0) {
        return -1;
    }

    const prefix = typeof spot.textPrefix === 'string' ? spot.textPrefix : '';
    const suffix = typeof spot.textSuffix === 'string' ? spot.textSuffix : '';
    if (prefix || suffix) {
        const before = (i) => spotFixIsPrefixMatching(text, i, prefix);
        const after = (i) => spotFixIsSuffixMatching(text, i + quote.length, suffix);
        const both = occurrences.filter((i) => spotFixIsContextMatching(before(i), after(i), prefix, suffix));
        if (both.length === 1) {
            return both[0];
        }
        if (both.length > 1) {
            return -1;
        }
        // The text around was edited on one side
        const oneSide = occurrences.filter((i) => before(i) || after(i));
        if (oneSide.length === 1) {
            return oneSide[0];
        }
        if (!insideAnchor) {
            return -1;
        }
        // The context was edited on both sides. Inside the element of the path a single occurrence is accepted
        // only if the text right next to it is still the stored one on one side: otherwise the path may point
        // to another element with the same phrase (the right one is then looked for on the whole page)
        const near = occurrences.filter((i) =>
            spotFixIsPrefixMatching(text, i, prefix.slice(-SPOTFIX_TEXT_NEAR_CONTEXT_LENGTH)) ||
            spotFixIsSuffixMatching(text, i + quote.length, suffix.slice(0, SPOTFIX_TEXT_NEAR_CONTEXT_LENGTH)));
        return occurrences.length === 1 && near.length === 1 ? near[0] : -1;
    } else if (!insideAnchor && quote.trim().length < SPOTFIX_PAGE_SEARCH_SHORT_LENGTH) {
        return -1;
    }

    return occurrences.length === 1 ? occurrences[0] : -1;
}

/**
 * The page text around a selection
 * @param {Range} range
 * @param {int} lead Whitespace trimmed at the selection start
 * @param {string} selectedText The trimmed selection text
 * @return {{textPrefix: string, textSuffix: string}}
 */
function spotFixGetTextContext(range, lead, selectedText) {
    const pageTextNodes = spotFixGetPageTextNodes();
    const pageText = pageTextNodes.map((node) => node.data).join('');
    const start = spotFixGetTextOffset(pageTextNodes, range.startContainer, range.startOffset) + lead;
    const end = start + selectedText.length;
    if (pageText.slice(start, end) !== selectedText) {
        return {textPrefix: '', textSuffix: ''};
    }
    return {
        textPrefix: pageText.slice(Math.max(0, start - SPOTFIX_TEXT_CONTEXT_LENGTH), start),
        textSuffix: pageText.slice(end, end + SPOTFIX_TEXT_CONTEXT_LENGTH),
    };
}

/**
 * Does the stored context of the spot (if any) match on at least one side of the position
 * @param {string} text
 * @param {string} quote
 * @param {int} index
 * @param {object} spot
 * @return {boolean}
 */
function spotFixIsContextAround(text, quote, index, spot) {
    const prefix = typeof spot.textPrefix === 'string' ? spot.textPrefix : '';
    const suffix = typeof spot.textSuffix === 'string' ? spot.textSuffix : '';
    if (!prefix && !suffix) {
        return true;
    }
    const before = spotFixIsPrefixMatching(text, index, prefix);
    const after = spotFixIsSuffixMatching(text, index + quote.length, suffix);
    return before === true || after === true || spotFixIsContextUnknown(before, after, prefix, suffix);
}

/**
 * Does the stored context match on both sides: no side mismatches, and at least one side really matches.
 * A side with no text to compare (the spot is at the element edge) is unknown: if both are unknown
 * (e.g. the spot is the whole element text), the context does not contradict the position.
 * @param {boolean|null} before Result of spotFixIsPrefixMatching
 * @param {boolean|null} after Result of spotFixIsSuffixMatching
 * @param {string} prefix
 * @param {string} suffix
 * @return {boolean}
 */
function spotFixIsContextMatching(before, after, prefix, suffix) {
    if ((prefix && before === false) || (suffix && after === false)) {
        return false;
    }
    return before === true || after === true || spotFixIsContextUnknown(before, after, prefix, suffix);
}

/**
 * Is there no text to compare the stored context with on any side that has a stored context
 * @param {boolean|null} before
 * @param {boolean|null} after
 * @param {string} prefix
 * @param {string} suffix
 * @return {boolean}
 */
function spotFixIsContextUnknown(before, after, prefix, suffix) {
    return (!prefix || before === null) && (!suffix || after === null);
}

/**
 * Is the stored text before the spot the same as the text before the position.
 * The context is taken from the page text, so in a short element (e.g. <i>) only its available part is compared.
 * At the start of the text there is nothing to compare: the result is null (unknown), not a match,
 * otherwise any occurrence at the element edge would pass for the spot.
 * @param {string} text
 * @param {int} index Spot start in the text
 * @param {string} prefix
 * @return {boolean|null}
 */
function spotFixIsPrefixMatching(text, index, prefix) {
    if (!prefix) {
        return false;
    }
    if (index >= prefix.length) {
        return text.slice(index - prefix.length, index) === prefix;
    }
    return index === 0 ? null : prefix.endsWith(text.slice(0, index));
}

/**
 * Is the stored text after the spot the same as the text after the position (see spotFixIsPrefixMatching)
 * @param {string} text
 * @param {int} end Spot end in the text
 * @param {string} suffix
 * @return {boolean|null}
 */
function spotFixIsSuffixMatching(text, end, suffix) {
    if (!suffix) {
        return false;
    }
    const available = text.slice(end, end + suffix.length);
    if (available === '') {
        return null;
    }
    return available.length === suffix.length ? available === suffix : suffix.startsWith(available);
}

/**
 * Label an image spot is stored with: "Image (<alt>)"
 * @param {HTMLImageElement} image
 * @return {string}
 */
function spotFixGetImageLabel(image) {
    return `Image (${image.alt ? image.alt : 'no description'})`.trim();
}

/**
 * Addresses the image can be identified by
 * @param {HTMLImageElement} image
 * @return {string[]}
 */
function spotFixGetImageSources(image) {
    const sources = [image.src, image.currentSrc];
    ['data-src', 'data-lazy-src'].forEach((attribute) => {
        const value = image.getAttribute(attribute);
        if (value) {
            sources.push(value);
        }
    });
    // A responsive image shows one of its candidates (srcset, <picture> sources) depending on the screen:
    // the spot stores the one shown then, so all of them identify the image
    const srcsets = [image.getAttribute('srcset'), image.getAttribute('data-srcset')];
    if (image.parentElement && image.parentElement.tagName === 'PICTURE') {
        image.parentElement.querySelectorAll('source').forEach((source) => {
            srcsets.push(source.getAttribute('srcset'), source.getAttribute('data-srcset'));
        });
    }
    srcsets.filter(Boolean).forEach((srcset) => {
        srcset.split(/,\s+/).forEach((candidate) => {
            const url = candidate.trim().split(/\s+/)[0];
            if (url) {
                sources.push(url);
            }
        });
    });
    return sources.map(spotFixCleanImageUrl).filter(Boolean);
}

/**
 * Image address as it is stored with a spot: an absolute http(s) address without the access tokens of signed links,
 * credentials and the hash. Other addresses (data:, blob:, too long ones) are not stored.
 * @param {string} url
 * @return {string}
 */
function spotFixCleanImageUrl(url) {
    if (typeof url !== 'string' || url === '') {
        return '';
    }
    try {
        const parsed = new URL(url, window.location.href);
        // data: images carry no tokens and are often the only way to identify an image without alt;
        // blob: and other addresses live only in the current page session
        if (parsed.protocol === 'data:') {
            return url.length > SPOTFIX_IMAGE_URL_MAX_LENGTH ? '' : url;
        }
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return '';
        }
        parsed.username = '';
        parsed.password = '';
        parsed.hash = '';
        Array.from(parsed.searchParams.keys())
            .filter((key) => SPOTFIX_URL_SECRET_PARAM.test(key))
            .forEach((key) => parsed.searchParams.delete(key));
        // Always serialized the same way: deleting a parameter re-encodes the rest (%20 -> +)
        const search = parsed.searchParams.toString();
        parsed.search = search ? '?' + search : '';
        return parsed.href.length > SPOTFIX_IMAGE_URL_MAX_LENGTH ? '' : parsed.href;
    } catch (e) {
        return '';
    }
}

/**
 * Is the element the image of the spot.
 * Checked by the stored address, then by the stored label "Image (<alt>)"; spots stored in another format
 * are checked by the tag only, as before.
 * @param {object} spot
 * @param {Element} element
 * @return {boolean}
 */
function spotFixIsSpotImage(spot, element) {
    if (!element || element.tagName !== 'IMG' || spotFixIsWidgetNode(element)) {
        return false;
    }
    const spotImageUrl = spotFixCleanImageUrl(spot.imageUrl);
    if (spotImageUrl && spotFixGetImageSources(element).includes(spotImageUrl)) {
        return true;
    }
    if (!/^Image \([\s\S]*\)$/.test(spot.selectedText || '')) {
        return true;
    }
    const labelMatches = spotFixGetImageLabel(element) === spot.selectedText;
    if (spotImageUrl) {
        // The address has changed (e.g. a CDN parameter): trust a meaningful alt only, and only if no image
        // on the page has the stored address (the image moved) and no other image has the same alt
        return labelMatches && !!element.alt && spotFixFindSpotImage(spot) === element;
    }
    return labelMatches;
}

/**
 * Find the image of the spot on the whole page: by the stored address, or by a non-empty alt.
 * Used only when it is unambiguous.
 * @param {object} spot
 * @return {HTMLImageElement|null}
 */
function spotFixFindSpotImage(spot) {
    const images = Array.from(document.images).filter((image) => !spotFixIsWidgetNode(image));
    let matches = [];
    const spotImageUrl = spotFixCleanImageUrl(spot.imageUrl);
    if (spotImageUrl) {
        matches = images.filter((image) => spotFixGetImageSources(image).includes(spotImageUrl));
    }
    if (
        matches.length === 0 &&
        /^Image \([\s\S]*\)$/.test(spot.selectedText || '') &&
        spot.selectedText !== 'Image (no description)'
    ) {
        matches = images.filter((image) => image.alt && spotFixGetImageLabel(image) === spot.selectedText);
    }
    return matches.length === 1 ? matches[0] : null;
}

/**
 * Is the node a highlight wrapper added by the widget
 * @param {Node} node
 * @return {boolean}
 */
function spotFixIsHighlightWrapper(node) {
    return !!node && node.nodeType === Node.ELEMENT_NODE && node.classList.contains(SPOTFIX_HIGHLIGHT_CLASS);
}

/**
 * Is the node a highlight tooltip added by the widget
 * @param {Node} node
 * @return {boolean}
 */
function spotFixIsHighlightTooltip(node) {
    return !!node && node.nodeType === Node.ELEMENT_NODE && node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS);
}

/**
 * Parent of the node, skipping the widget's highlight wrappers
 * @param {Node} node
 * @return {Node|null}
 */
function spotFixGetCleanParent(node) {
    let parent = node.parentNode;
    while (parent && spotFixIsHighlightWrapper(parent)) {
        parent = parent.parentNode;
    }
    return parent;
}

/**
 * Element children as they are without highlights: wrappers are replaced by their children, tooltips dropped
 * @param {Element} parent
 * @return {Element[]}
 */
function spotFixGetCleanChildren(parent) {
    const result = [];
    for (const child of parent.children) {
        if (spotFixIsHighlightTooltip(child)) {
            continue;
        }
        if (spotFixIsHighlightWrapper(child)) {
            result.push(...spotFixGetCleanChildren(child));
        } else {
            result.push(child);
        }
    }
    return result;
}

/**
 * The page element a text selection is anchored to: the closest element that is not a part of the widget's highlight
 * @param {Node} node
 * @return {Element}
 */
function spotFixGetAnchorElement(node) {
    let element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    while (
        element && element.parentElement &&
        (spotFixIsHighlightWrapper(element) || element.closest('.' + SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS))
    ) {
        element = element.parentElement;
    }
    return element;
}

/**
 * Text nodes of the element in document order, without the widget's tooltips
 * @param {Element} element
 * @return {Text[]}
 */
function spotFixGetTextNodes(element) {
    const nodes = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (spotFixIsHighlightTooltip(node)) {
                return NodeFilter.FILTER_REJECT;
            }
            return node.nodeType === Node.TEXT_NODE ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        nodes.push(node);
    }
    return nodes;
}

/**
 * Text nodes of the element that can be highlighted: without non-content elements (script, style, SVG, form fields),
 * the widget and its tooltips, the same as spotFixGetPageTextNodes takes on the whole page
 * @param {Element} element
 * @return {Text[]}
 */
function spotFixGetContentTextNodes(element) {
    if (!spotFixCanHoldHighlight(element) || spotFixIsWidgetNode(element)) {
        return [];
    }
    const nodes = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                return NodeFilter.FILTER_ACCEPT;
            }
            if (
                !spotFixCanHoldHighlight(node) ||
                node.classList.contains(SPOTFIX_WIDGET_ROOT_CLASS) ||
                node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS)
            ) {
                return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_SKIP;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        nodes.push(node);
    }
    return nodes;
}

/**
 * Position of a range boundary point in the joined text of the text nodes
 * @param {Text[]} textNodes
 * @param {Node} container
 * @param {int} offset
 * @return {int}
 */
function spotFixGetTextOffset(textNodes, container, offset) {
    let position = 0;
    if (container.nodeType === Node.TEXT_NODE) {
        for (const node of textNodes) {
            if (node === container) {
                return position + offset;
            }
            position += node.data.length;
        }
        position = 0;
    }

    // The point is between nodes (or inside a tooltip): count the text before it
    const point = document.createRange();
    point.setStart(container, offset);
    point.collapse(true);
    for (const node of textNodes) {
        if (point.comparePoint(node, 0) >= 0) {
            break;
        }
        position += node.data.length;
    }
    return position;
}

/**
 * Find the spot text in the element text.
 * 1. The stored positions point exactly at the text.
 * 2. Legacy spots: the positions include whitespace that was trimmed from the stored text.
 * 3. The text has been edited around the spot, or legacy positions were counted from a nested text node:
 *    the occurrence is chosen by the stored context, or the text is used if it occurs only once.
 * @param {string} text Element text
 * @param {string} selectedText Spot text
 * @param {int} start
 * @param {int} end
 * @param {object} [spot] Spot metadata (for the stored context)
 * @return {{start: int, end: int}|null}
 */
function spotFixFindTextBounds(text, selectedText, start, end, spot = {}) {
    if (start >= 0 && start <= end && end <= text.length) {
        const slice = text.slice(start, end);
        if (slice === selectedText && spotFixIsContextAround(text, selectedText, start, spot)) {
            return {start, end};
        }
        const lead = slice.length - slice.trimStart().length;
        if (slice.trim() === selectedText && spotFixIsContextAround(text, selectedText, start + lead, spot)) {
            return {start: start + lead, end: start + lead + selectedText.length};
        }
    }

    const index = spotFixFindQuote(text, selectedText, spot, true);
    return index === -1 ? null : {start: index, end: index + selectedText.length};
}

/**
 * Wrap the [start, end) part of the joined text into highlight spans, one span per text node
 * @param {Text[]} textNodes
 * @param {int} start
 * @param {int} end
 * @return {HTMLSpanElement[]}
 */
function spotFixWrapTextRange(textNodes, start, end) {
    const wrappers = [];
    let position = 0;
    for (const node of textNodes) {
        const nodeStart = position;
        const nodeEnd = position + node.data.length;
        position = nodeEnd;
        if (nodeEnd <= start || nodeStart >= end) {
            continue;
        }

        const from = Math.max(start, nodeStart) - nodeStart;
        const to = Math.min(end, nodeEnd) - nodeStart;
        const part = node.data.slice(from, to);
        // Markup indentation between blocks (e.g. between <li> or <p>) is not a visible text
        if (part.trim() === '' && /[\n\r\t]/.test(part)) {
            continue;
        }
        // A span inside SVG <text> or <option> would hide the text: such a part is left without a highlight
        if (!spotFixCanHoldHighlight(node.parentElement)) {
            continue;
        }

        let target = node;
        if (from > 0) {
            target = target.splitText(from);
        }
        if (to - from < target.data.length) {
            target.splitText(to - from);
        }

        const wrapper = document.createElement('span');
        wrapper.className = SPOTFIX_HIGHLIGHT_CLASS;
        target.parentNode.insertBefore(wrapper, target);
        wrapper.appendChild(target);
        wrappers.push(wrapper);
    }
    return wrappers;
}

/**
 * Retrieve a DOM node from a path
 *
 * @param {int[]} path
 * @return {*|null}
 */
function spotFixRetrieveNodeFromPath(path) {
    // @ToDo check if the path is correct
    if ( ! path ) {
        return null;
    }

    // Highlight wrappers are skipped the same way spotFixCalculateNodePath skips them,
    // so the path points to the same element whether highlights are on the page or not
    let node = document;
    for (let i = 0; i < path.length; i++) {
        const children = node === document ? document.children : spotFixGetCleanChildren(node);
        node = children[path[i]];
        if ( ! node ) {
            return null;
        }
    }
    return node;
}
