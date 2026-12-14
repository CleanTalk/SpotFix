var spotFixShowDelayTimeout = null;
let spotFixLastHandledSelectionRange = null;
const SPOTFIX_DEBUG = false;
const SPOTFIX_SHOW_DELAY = 1000;
const SPOTFIX_WIDGET_WATCH_INTERVAL = 1000;
// Time for a single-page site to render the new page after its address has changed
const SPOTFIX_PAGE_CHANGE_RENDER_DELAY = 800;
// Later checks for a site that renders the new page content after a request
const SPOTFIX_PAGE_CHANGE_RECHECK_DELAYS = [SPOTFIX_PAGE_CHANGE_RENDER_DELAY, 1500, 3000, 5000];
let spotFixWidgetContainer = null;
// The widget instance that rendered the widget last
let spotFixActiveWidget = null;
// The page (normalized address) the highlights and the spots list were made for
let spotFixWatchedPageUrl = null;


if( document.readyState !== 'loading' ) {
    document.addEventListener('spotFixLoaded', spotFixInit);
} else {
    document.addEventListener('DOMContentLoaded', spotFixInit);
}

window.addEventListener('dblclick', (event) => {

    const selection = window.getSelection();
    const selectedData = spotFixGetSelectedData(selection);

    if (!document.querySelector('.doboard_task_widget-container') && !selectedData && +spotfixStorage.getItem('spofix-screen-dblckick')) {
        window.getSelection().removeAllRanges();
        new CleanTalkWidgetDoboard({}, 'all_issues')
    }
});

let lastProcessedHash = null;
function checkUrl() {
    const currentUrl = window.location.href;
    const regex = /#spotfix_(?:comment_(\d+)_(\d+)|(\d+)(?!\w))/;
    const match = currentUrl.match(regex);

    if (match) {
        const currentHash = match[0];

        if (currentHash === lastProcessedHash) {
            return;
        }

        lastProcessedHash = currentHash;

        if (match[3]) {
            new CleanTalkWidgetDoboard({}, 'concrete_issue', null, {taskId: Number(match[3])});
        } else {
            new CleanTalkWidgetDoboard({}, 'concrete_issue', null, {taskId: Number(match[1]), commentId: Number(match[2])});
        }
    } else {
        lastProcessedHash = null;
    }
}

window.addEventListener('hashchange', checkUrl);
window.addEventListener('popstate', checkUrl);

function spotFixInit() {
    storageResetLegacyWidgetHiddenState();
    spotfixIndexedDB.init();
    wsSpotfix.connect();
    wsSpotfix.subscribe();
    new SpotFixSourcesLoader();
    new CleanTalkWidgetDoboard({}, 'wrap');
    setInterval(spotFixRestoreDetachedWidget, SPOTFIX_WIDGET_WATCH_INTERVAL);
    spotFixWatchPageChange();
    if(!spotfixStorage.getItem('spotfix_session_id')) {
        loadBotDetector();
    }

    const projectToken = spotfixStorage.getItem('spotfix_project_token');
    const accountId = spotfixStorage.getItem('spotfix_company_id');
    if (projectToken && accountId) {
        getProjectDoboard(projectToken, accountId)
            .then(result => {
                if (result && result?.projects && result?.projects[0]) {
                    spotfixStorage.setItem('spotfix_license_status', result.account_status);
                    const project = result?.projects[0];

                    if (project?.require_full_registration !== undefined) {
                        spotfixStorage.setItem('spotfix_require_full_registration', project?.require_full_registration);
                    }
                }
            })
            .catch(err => console.error('project_get error:', err));
    }

    checkUrl();

}

/**
 * Single-page sites change the address without reloading and often reuse the same elements for another content.
 * The highlights of the previous page must not stay on them: when the address changes, the highlights are removed,
 * and the spots list or the opened spot is rendered again for the new page.
 */
function spotFixWatchPageChange() {
    spotFixWatchedPageUrl = spotFixNormalizePageUrl(window.location.href);
    const check = () => {
        const pageUrl = spotFixNormalizePageUrl(window.location.href);
        if (pageUrl === spotFixWatchedPageUrl) {
            return;
        }
        spotFixWatchedPageUrl = pageUrl;
        spotFixRemoveHighlights();
        const widget = spotFixActiveWidget;
        // The view on the screen (menus set only socket_type_name, they must not be closed by a re-render)
        const view = widget ? widget.socket_type_name : null;
        if (['all_issues', 'concrete_issue'].includes(view) && spotFixIsWidgetOpened()) {
            spotFixRefreshForPage(widget, view, pageUrl, 0);
        }
    };
    ['pushState', 'replaceState'].forEach((method) => {
        const original = history[method];
        history[method] = function(...args) {
            const result = original.apply(this, args);
            check();
            return result;
        };
    });
    window.addEventListener('popstate', check);
    window.addEventListener('hashchange', check);
    // Addresses changed in other ways (e.g. a router that keeps its own reference to history.pushState)
    setInterval(check, SPOTFIX_WIDGET_WATCH_INTERVAL);
}

/**
 * Render the spots list or the opened spot again for the new page, once the site has rendered it.
 * The site may render the content later than SPOTFIX_PAGE_CHANGE_RENDER_DELAY (e.g. after a request), or render it
 * again (replacing the highlighted nodes): the page is checked a few more times and rendered again only if a spot
 * that was not found can be found now, or highlights have disappeared.
 * Nothing is done if the user has moved on meanwhile: another address, another widget or another view.
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 * @param {string} pageUrl
 * @param {int} attempt
 * @param {int} [highlights] Highlighted nodes after the previous render
 * @param {string[]} [lostTaskIds] Spots of this page that were not found at the previous check
 */
function spotFixRefreshForPage(widget, view, pageUrl, attempt, highlights = 0, lostTaskIds = []) {
    const delay = SPOTFIX_PAGE_CHANGE_RECHECK_DELAYS[attempt];
    setTimeout(async () => {
        // The site may have detached the widget while changing the page: it is put back before the refresh
        spotFixRestoreDetachedWidget();
        if (!spotFixIsPageRefreshStillWanted(widget, view, pageUrl)) {
            return;
        }
        const lostNow = spotFixGetLostSpotsOnPage(widget, view);
        const needsRender = attempt === 0 || lostTaskIds.some((taskId) => !lostNow.includes(taskId)) ||
            spotFixCountHighlights() < highlights;
        if (!needsRender) {
            // Nothing has changed yet: checked again later
        } else if (view === 'concrete_issue' && spotFixHasCommentDraft(widget)) {
            // A re-render would drop the comment being written: only the spot is highlighted again
            spotFixHighlightOpenedSpot(widget);
        } else {
            // The cached view was made before the site rendered the page ("content lost", "No longer relevant")
            spotFixDropPageCache(widget, view);
            // Dropped after its requests if a newer render starts (the user closes the widget or opens another view)
            await widget.createWidgetElement(view, false, false, true);
        }
        if (attempt + 1 < SPOTFIX_PAGE_CHANGE_RECHECK_DELAYS.length &&
            spotFixIsPageRefreshStillWanted(widget, view, pageUrl)) {
            spotFixRefreshForPage(widget, view, pageUrl, attempt + 1, Math.max(highlights, spotFixCountHighlights()),
                spotFixGetLostSpotsOnPage(widget, view));
        }
    }, delay);
}

/**
 * Highlighted nodes on the page (texts, elements, images)
 * @return {int}
 */
function spotFixCountHighlights() {
    return document.querySelectorAll('[' + SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE + ']').length;
}

/**
 * Is the widget still showing the same view for the same page
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 * @param {string} pageUrl
 * @return {boolean}
 */
function spotFixIsPageRefreshStillWanted(widget, view, pageUrl) {
    return spotFixActiveWidget === widget &&
        widget.socket_type_name === view &&
        spotFixWatchedPageUrl === pageUrl &&
        spotFixIsWidgetOpened();
}

/**
 * Is the widget opened (a list, an issue or a menu), also while the site has detached it from the page
 * (spotFixRestoreDetachedWidget puts it back)
 * @return {boolean}
 */
function spotFixIsWidgetOpened() {
    const selector = '.doboard_task_widget-container';
    return !!document.querySelector(selector) ||
        !!(spotFixWidgetContainer && !spotFixWidgetContainer.isConnected &&
            spotFixWidgetContainer.querySelector(selector));
}

/**
 * Forget the cached spots list or opened spot: they show whether the spots were found on the page
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 */
function spotFixDropPageCache(widget, view) {
    if (view === 'concrete_issue') {
        if (widget.concreteIssueCache) {
            delete widget.concreteIssueCache[widget.currentActiveTaskId];
        }
    } else {
        widget.htmlCacheTimestamp = 0;
    }
}

/**
 * Has the user started writing a comment in the opened spot: a text or files to attach
 * @param {CleanTalkWidgetDoboard} widget
 * @return {boolean}
 */
function spotFixHasCommentDraft(widget) {
    if (widget.fileUploader && typeof widget.fileUploader.hasFiles === 'function' && widget.fileUploader.hasFiles()) {
        return true;
    }
    const editor = window.MessageEditorIframe;
    if (!editor || typeof editor.getContent !== 'function') {
        return false;
    }
    // An inert template: images and handlers in the draft are not loaded or run here
    const template = document.createElement('template');
    template.innerHTML = editor.getContent() || '';
    const container = template.content;
    return container.textContent.trim() !== '' || !!container.querySelector('img');
}

/**
 * Highlight the spot of the opened issue again, without re-rendering the widget
 * @param {CleanTalkWidgetDoboard} widget
 */
function spotFixHighlightOpenedSpot(widget) {
    const taskId = widget.currentActiveTaskId;
    const cache = widget.concreteIssueCache ? widget.concreteIssueCache[taskId] : null;
    spotFixRemoveHighlights();
    if (cache && cache.meta && cache.nodePath) {
        spotFixHighlightElements([{...cache.meta, taskId}], widget);
    }
}

/**
 * Tasks of the spots of this page (the opened one for a concrete issue) that are not found on it
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 * @return {string[]}
 */
function spotFixGetLostSpotsOnPage(widget, view) {
    const tasks = Array.isArray(widget.allTasksData) ? widget.allTasksData : [];
    return tasks.filter((task) => {
        if (view === 'concrete_issue' && String(task.taskId) !== String(widget.currentActiveTaskId)) {
            return false;
        }
        try {
            return spotFixIsSpotLost(task.taskMeta ? JSON.parse(task.taskMeta) : {});
        } catch (e) {
            return false;
        }
    }).map((task) => String(task.taskId));
}

function spotFixRestoreDetachedWidget() {
    if (!spotFixWidgetContainer) {
        return;
    }
    if (!spotFixWidgetContainer.isConnected) {
        document.body.appendChild(spotFixWidgetContainer);
    }
    if (!document.getElementById('spotfix_css')) {
        new SpotFixSourcesLoader();
    }
}

function loadBotDetector() {

    const detector = document.querySelectorAll('script[src*="ct-bot-detector-wrapper.js"]');
    if (detector.length > 0 || document.getElementById('ct-bot-detector-script')) {
        return;
    }

    const script = document.createElement('script');
    script.src = 'https://fd.cleantalk.org/ct-bot-detector-wrapper.js';
    script.async = true;
    script.id = 'ct-bot-detector-script';
    document.head.appendChild(script);
}

// TinyMCE is now loaded inside iframes by SpotFixMceIframe class
// The loadTinyMCE function has been removed as TinyMCE loads inside each iframe

document.addEventListener('selectionchange', function(e) {
    // Do not run widget for non-document events (i.e. inputs focused)

    if (e.target !== document) {
        return;
    }

    const isWrapReviewWidgetExists = !!(document.getElementsByClassName('wrap_review')[0]);
    const sel = document.getSelection();

    if (!sel || sel.toString() === '') {
        spotFixLastHandledSelectionRange = null;
    }

    if ((!sel || sel.toString() === "") && isWrapReviewWidgetExists) {
        new CleanTalkWidgetDoboard({}, 'wrap')
        return;
    }

    if (spotFixShowDelayTimeout) {
        clearTimeout(spotFixShowDelayTimeout);
    }

    spotFixShowDelayTimeout = setTimeout(() => {
        const selection = window.getSelection();
        if (
            selection.type === 'Range'
        ) {
            // Check if selection is inside the widget
            let anchorNode = selection.anchorNode;
            let focusNode = selection.focusNode;
            if (spotFixIsInsideWidget(anchorNode) || spotFixIsInsideWidget(focusNode)) {
                return;
            }
            if (spotFixIsLastHandledSelection(selection)) {
                return;
            }
            const selectedData = spotFixGetSelectedData(selection);

             if ( selectedData ) {
                spotFixLastHandledSelectionRange = selection.getRangeAt(0).cloneRange();
                // spotFixOpenWidget(selectedData, 'create_issue');
                 const timer = setTimeout(() => {
                     clearTimeout(timer);
                     spotFixOpenWidget(selectedData, 'wrap');
                 }, 3000);
                 spotFixOpenWidget(selectedData, 'wrap_review', timer);
            }
        }
    }, SPOTFIX_SHOW_DELAY);
});


/**
 * @param {Selection} selection
 * @return {boolean}
 */
function spotFixIsLastHandledSelection(selection) {
    if (!spotFixLastHandledSelectionRange || selection.rangeCount !== 1) {
        return false;
    }
    const range = selection.getRangeAt(0);
    try {
        return range.compareBoundaryPoints(Range.START_TO_START, spotFixLastHandledSelectionRange) === 0 &&
            range.compareBoundaryPoints(Range.END_TO_END, spotFixLastHandledSelectionRange) === 0;
    } catch (e) {
        return false;
    }
}

/**
 * Shows the spot fix widget.
 */
function spotFixShowWidget() {
    new CleanTalkWidgetDoboard(null, 'create_issue');
}

/**
 * Check if a node is inside the task widget.
 * @param {*} node
 * @returns {boolean}
 */
function spotFixIsInsideWidget(node) {
    if (!node) return false;
    let el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    while (el) {
        if (el.classList && (el.classList.contains('doboard_task_widget') ||
            el.classList.contains('spotfix-image-editor') ||
            el.classList.contains('spotfix-screenshot-notice'))) {
            return true;
        }
        el = el.parentElement;
    }
    return false;
}

/**
 * Open the widget to create a task.
 * @param {*} selectedData
 * @param {*} type
 */
function spotFixOpenWidget(selectedData, type, timerToOpenWrap) {
    if (selectedData) {
        new CleanTalkWidgetDoboard(selectedData, type, timerToOpenWrap);
    }
}

/**
 * Write message into the console.
 *
 * @param {string} message
 */
function spotFixDebugLog(message) {
    if ( SPOTFIX_DEBUG ) {
        console.log(message);
    }
}

function hideContainersSpinner() {
    const spinners = document.getElementsByClassName('doboard_task_widget-spinner_wrapper_for_containers');
    if (spinners.length > 0) {
        for (let i = 0; i < spinners.length ; i++) {
            spinners[i].style.display = 'none';
        }
    }

    const taskWidgetUrl = document.getElementsByClassName('spotfix_doboard_task_widget_url');
    if (taskWidgetUrl.length > 0) {
        for (let i = 0; i < taskWidgetUrl.length ; i++) {
            taskWidgetUrl[i].style.display = 'block';
        }
    }
    const containerClassesToShow = ['doboard_task_widget-all_issues-container', 'doboard_task_widget-concrete_issues-container'];
    for (let i = 0; i < containerClassesToShow.length ; i++) {
        const containers = document.getElementsByClassName(containerClassesToShow[i]);
        if (containers.length > 0) {
            for (let i = 0; i < containers.length ; i++) {
                containers[i].style.display = 'flex';
                containers[i].style.flexDirection = 'column';
            }
        }
    }
}

function getTaskFullDetails(tasksDetails, taskId) {
    const comments = tasksDetails.comments.filter(comment => {
        return comment?.taskId?.toString() === taskId?.toString()
    });
    const users = tasksDetails.users;
    const attachments = tasksDetails.attachments || [];
    // Last comment
    let lastComment = comments.length > 0 ? comments[0] : null;
    // Author of the last comment
    let author = null;
    if (lastComment && users && users.length > 0) {
        author = users.find(u => String(u.user_id) === String(lastComment.userId));
    }
    // Format date
    let date = '', time = '';
    if (lastComment) {
        const dt = formatDate(lastComment.commentDate);
        date = dt.date;
    }
    // Get the avatar and the name through separate functions
    let avatarSrc = getAvatarSrc(author);
    let authorName = getAuthorName(author);

    return {
        taskId: taskId,
        taskAuthorAvatarImgSrc: avatarSrc,
        taskAuthorName: authorName,
        task_type: tasksDetails.task_type,
        lastMessageText: lastComment ?
            spotfixHideTechDataInHtml(spotfixSanitizeUserHtml(lastComment.commentBody)) :
            'No messages yet',
        issueTitle: comments.length > 0 ? comments[0].issueTitle : 'No Title',
        issueComments: comments
            .sort((a, b) => {
                return new Date(a.commentDate) - new Date(b.commentDate);
            })
            .map(comment => {
                const {date, time} = formatDate(comment.commentDate);
                let author = null;
                if (users && users.length > 0) {
                    author = users.find(u => String(u.user_id) === String(comment.userId));
                }
                // Get attachments for this comment
                const commentAttachments = attachments
                    .filter(att => String(att.commentId) === String(comment.commentId))
                    .sort((a, b) => (a.attachmentOrder || 0) - (b.attachmentOrder || 0));

                return {
                    commentAuthorAvatarSrc: getAvatarSrc(author),
                    commentAuthorName: getAuthorName(author),
                    commentBody: spotfixSanitizeUserHtml(comment.commentBody),
                    commentDate: date,
                    commentId: comment.commentId,
                    commentTime: time,
                    commentUserId: comment.userId || 'Unknown User',
                    commentAttachments: commentAttachments,
                };
            })
    };
}

function getAvatarData(authorDetails) {
    let avatarStyle;
    let avatarCSSClass;
    let taskAuthorInitials =
        authorDetails.taskAuthorName && authorDetails.taskAuthorName != 'Anonymous'
            ? authorDetails.taskAuthorName.trim().charAt(0).toUpperCase()
            : null;
    let initialsClass = 'doboard_task_widget-avatar-initials';
    if (authorDetails.taskAuthorAvatarImgSrc === null && taskAuthorInitials !== null) {
        avatarStyle = 'display: flex;background-color: #f8de7e;justify-content: center;align-items: center;';
        avatarCSSClass = 'doboard_task_widget-avatar_container';
    }
    if (authorDetails.taskAuthorAvatarImgSrc === null && taskAuthorInitials === null) {
        avatarStyle = `background-image:url(\'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAE9GlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4wLWMwMDAgNzkuMTcxYzI3ZmFiLCAyMDIyLzA4LzE2LTIyOjM1OjQxICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjQuMCAoTWFjaW50b3NoKSIgeG1wOkNyZWF0ZURhdGU9IjIwMjQtMDQtMTBUMTk6MDg6MDkrMDU6MDAiIHhtcDpNb2RpZnlEYXRlPSIyMDI0LTA0LTEwVDE5OjIxOjA4KzA1OjAwIiB4bXA6TWV0YWRhdGFEYXRlPSIyMDI0LTA0LTEwVDE5OjIxOjA4KzA1OjAwIiBkYzpmb3JtYXQ9ImltYWdlL3BuZyIgcGhvdG9zaG9wOkNvbG9yTW9kZT0iMyIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDoxNWRjOWI0Yy04ZWVmLTRkNTEtYmE0MS1kOTkzZTZmNjNmMTIiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MTVkYzliNGMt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');`;
        avatarCSSClass = 'doboard_task_widget-avatar_container';
        initialsClass += ' doboard_task_widget-hidden_element';
    }
    if (authorDetails.taskAuthorAvatarImgSrc !== null) {
        avatarStyle = `background-image:url(\'${authorDetails.taskAuthorAvatarImgSrc}\');`;
        avatarCSSClass = 'doboard_task_widget-avatar_container';
        initialsClass = 'doboard_task_widget-hidden_element';
    }
    return {
        avatarStyle: avatarStyle,
        avatarCSSClass: avatarCSSClass,
        taskAuthorInitials: taskAuthorInitials,
        initialsClass: initialsClass
    }
}

/**
 * Return first found updated task ID or false if no tasks were updated
 * @param allTasksData
 * @returns {string[]|false}
 */
function isAnyTaskUpdated(allTasksData) {
    let result = false;

    const updatedtasksIDS = [];

    for (let i = 0; i < allTasksData.length; i++) {
        const currentStateOfTask = allTasksData[i];
        const issuerId = spotfixStorage.getItem('spotfix_user_id');
        if (
            currentStateOfTask.taskId &&
            currentStateOfTask.taskLastUpdate &&
            currentStateOfTask?.taskCreatorTaskUser?.toString() === issuerId?.toString()
        ) {
            result = storageCheckTaskUpdate(currentStateOfTask.taskId, currentStateOfTask.taskLastUpdate);
            if (result) {
                updatedtasksIDS.push(currentStateOfTask.taskId.toString());
            }
        }
    }

    return updatedtasksIDS.length === 0 ? false : updatedtasksIDS;
}

/**
 * Check if any of the tasks has updates from site owner (not from the current user and not anonymous)
 * @returns {Promise<boolean>}
 */
async function checkIfTasksHasSiteOwnerUpdates(allTasksData, params) {
    const updatedTaskIDs = isAnyTaskUpdated(allTasksData);
    let result = false;
    if (!updatedTaskIDs) {
        return false;
    }
    for (let i = 0; i < updatedTaskIDs.length; i++) {
        const updatedTaskId = updatedTaskIDs[i];
        if (typeof updatedTaskId === 'string') {
            const updatedTaskData =  await getTasksFullDetails(params, [updatedTaskId]);
            if (updatedTaskData.comments) {
                const lastMessage = updatedTaskData.comments[0];
                if (
                    lastMessage.commentUserId !== undefined &&
                    lastMessage.commentUserId !== spotfixStorage.getItem('spotfix_user_id') &&
                    lastMessage.commentAuthorName !== 'Anonymous'
                ) {
                    storageAddUnreadUpdateForTaskID(updatedTaskId);
                    result = true;
                }
            }
        }
    }
    return result;
}

const SPOTFIX_KSES_URL_ATTRS = ['href', 'src', 'data-attachment-url'];
const SPOTFIX_SAFE_LINK_SCHEMES = ['http', 'https', 'mailto', 'tel'];
const SPOTFIX_SAFE_SRC_SCHEMES = ['http', 'https', 'blob'];
// CSS properties that let user content leave its place and cover the page or the widget
const SPOTFIX_USER_STYLE_DENYLIST = ['position', 'z-index', 'inset', 'top', 'right', 'bottom', 'left'];

/**
 * Sanitize HTML
 * @param {*} html
 * @param {*} options
 * @returns
 */
function ksesFilter(html, options = false) {
    let allowedTags = {
        a: true,
        b: true,
        i: true,
        strong: true,
        em: true,
        ul: true,
        ol: true,
        li: true,
        p: true,
        s: true,
        br: true,
        span: true,
        blockquote: true,
        pre: true,
        div: true,
        img: true,
        input: true,
        label: true,
        textarea: true,
        button: true,
        blockquote: true,
        pre: true,
        details: true,
        summary: true,
    };
    let allowedAttrs = {
        a: ['href', 'title', 'target', 'rel', 'style', 'class'],
        span: ['style', 'class', 'id', 'title'],
        p: ['style', 'class'],
        div: ['style', 'class', 'id', 'data-node-path', 'data-task-id', 'data-attachment-url', 'data-is-image'],
        img: ['src', 'alt', 'title', 'class', 'style', 'width', 'height'],
        input: ['type', 'class', 'style', 'id', 'multiple', 'accept', 'value'],
        label: ['for', 'class', 'style'],
        textarea: ['class', 'id', 'style', 'rows', 'cols', 'readonly', 'required', 'name'],
        button: ['type', 'class', 'style', 'id'],
        details: ['class', 'style', 'open'],
        summary: ['class', 'style'],
    };

    if (options && options.template === 'list_issues') {
        allowedTags = { ...allowedTags, br: false };
    }

    // Content written by users (comments) must not contain form controls, ids or data attributes:
    // they could imitate widget forms or be picked up by the widget's own selectors
    const isUserContent = !!(options && options.userContent);
    if (isUserContent) {
        allowedTags = {...allowedTags, input: false, label: false, textarea: false, button: false};
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    function clean(node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
            const tag = node.tagName.toLowerCase();

            if (!allowedTags[tag]) {
                node.remove();
                return;
            }

            [...node.attributes].forEach(attr => {
                const attrName = attr.name.toLowerCase();
                const isUrlAttr = SPOTFIX_KSES_URL_ATTRS.includes(attrName);
                if (!allowedAttrs[tag]?.includes(attrName) ||
                    attrName.startsWith('on') || // Remove event handlers
                    spotfixNormalizeAttrValue(attr.value).includes('javascript:') ||
                    (isUrlAttr && !spotfixIsSafeAttrUrl(attr.value, attrName === 'src')) ||
                    (isUserContent && (attrName === 'id' || attrName.startsWith('data-')))) {
                    node.removeAttribute(attr.name);
                }
            });

            if (isUserContent && node.hasAttribute('style')) {
                spotfixStripUnsafeUserStyles(node);
            }
        }
        [...node.childNodes].forEach(clean);
    }
    [...doc.body.childNodes].forEach(clean);
    return doc.body.innerHTML;
}

/**
 * Lowercase an attribute value and drop whitespace and control characters:
 * browsers ignore them inside URLs, so "java&#9;script:" still runs as "javascript:"
 * @param {string} value
 * @return {string}
 */
function spotfixNormalizeAttrValue(value) {
    // eslint-disable-next-line no-control-regex
    return String(value || '').replace(/[\u0000- \u007f-\u009f]/g, '').toLowerCase();
}

/**
 * Whether a URL attribute value is safe: relative URLs and a short list of schemes only
 * @param {string} value
 * @param {boolean} isImageSrc - images may also use data:image/ URLs
 * @return {boolean}
 */
function spotfixIsSafeAttrUrl(value, isImageSrc) {
    const normalized = spotfixNormalizeAttrValue(value);
    const schemeMatch = normalized.match(/^([a-z][a-z0-9+.-]*):/);
    if (!schemeMatch) {
        return true; // relative URL, anchor or empty value
    }
    const scheme = schemeMatch[1];
    if (isImageSrc) {
        return SPOTFIX_SAFE_SRC_SCHEMES.includes(scheme) || normalized.startsWith('data:image/');
    }
    return SPOTFIX_SAFE_LINK_SCHEMES.includes(scheme);
}

/**
 * Remove positioning and loads of external resources (url(), image-set()) from the inline style of user content
 * @param {HTMLElement} node
 */
function spotfixStripUnsafeUserStyles(node) {
    const style = node.style;
    if (!style) {
        node.removeAttribute('style');
        return;
    }
    // Values that load something from outside: a viewer's browser would request the author's server
    const loadsExternal = (prop) => /url\(|image-set\(/i.test(style.getPropertyValue(prop));
    const unsafeProps = [...style].filter((prop) => SPOTFIX_USER_STYLE_DENYLIST.includes(prop) || loadsExternal(prop));
    const hasUnsafe = unsafeProps.length > 0 ||
        SPOTFIX_USER_STYLE_DENYLIST.some((prop) => style.getPropertyValue(prop) !== '');
    if (!hasUnsafe) {
        return;
    }
    unsafeProps.forEach((prop) => style.removeProperty(prop));
    SPOTFIX_USER_STYLE_DENYLIST.forEach((prop) => style.removeProperty(prop));
    if (!node.getAttribute('style').trim()) {
        node.removeAttribute('style');
    }
}

/**
 * Sanitize HTML written by users (comment bodies) before any other processing
 * @param {string} html
 * @return {string}
 */
function spotfixSanitizeUserHtml(html) {
    return ksesFilter(String(html || ''), {userContent: true});
}

// Template variables that hold plain text written by users: shown as text, tags are not rendered
const SPOTFIX_TEMPLATE_TEXT_VARS = [
    'taskTitle', 'taskName', 'issueTitle', 'taskAuthorInitials', 'attachmentFilename', 'imageAlt',
    'userName', 'userNameLoginBlock', 'email', 'selectedText', 'taskPageUrl', 'taskPageUrlFull',
];

/**
 * Text of an HTML string: entities are decoded and tags dropped, as the old raw insert displayed them
 * @param {*} value
 * @return {string}
 */
function spotfixHtmlToText(value) {
    const doc = new DOMParser().parseFromString(String(value ?? ''), 'text/html');
    return doc.body.textContent || '';
}
