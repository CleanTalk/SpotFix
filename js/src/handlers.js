
async function spotFixConfirmUserEmail(emailConfirmationToken, params) {
    const result = await spotFixUserConfirmEmailDoboard(emailConfirmationToken);
    // Save session data to LS
    setSpotfixEmail(result.email);
    spotfixStorage.setItem('spotfix_session_id', result.sessionId);
    spotfixStorage.setItem('spotfix_user_id', result.userId);
    spotfixStorage.setItem('spotfix_widget_is_closed', '0');
    await spotfixIndexedDB.init();
    wsSpotfix.connect();
    wsSpotfix.subscribe();

    // Get pending task from LS
    const pendingTaskRaw = spotfixStorage.getItem('spotfix_pending_task');
    if (!pendingTaskRaw) return null;

    let pendingTask;
    let techDataHtml = '';
    try {
        ({techDataHtml = '', ...pendingTask} = JSON.parse(pendingTaskRaw));
    } catch (error) {
        spotfixStorage.removeItem('spotfix_pending_task');
        return null;
    }

    // Form taskDetails for task creation
    const taskDetails = {
        taskTitle: pendingTask.selectedText || 'New Task',
        taskDescription: pendingTask.description || '',
        selectedData: pendingTask,
        task_type: params.task_type,
        projectToken: params.projectToken,
        projectId: params.projectId,
        accountId: params.accountId,
        taskMeta: JSON.stringify(pendingTask),
        techDataHtml: techDataHtml,
    };

    // Create task
    const createdTask = await handleCreateTask(result.sessionId, taskDetails);
    // Clear pending task
    spotfixStorage.removeItem('spotfix_pending_task');
    spotfixStorage.removeItem('spotfix-title-ls');
    spotfixStorage.removeItem('spotfix-description-ls');

    // Return created task
    return createdTask;
}

async function getTasksFullDetails(params, tasksList, currentActiveTaskId, nonRequesting = false) {
    let tasks = tasksList;
    if (tasks.length > 0) {
        const sessionId = spotfixStorage.getItem('spotfix_session_id');
        const loadActiveTaskDetails = () => Promise.all([
            getTasksAttachmenDoboard(sessionId, params.accountId, params.projectToken, currentActiveTaskId),
            getTasksCommentsDoboard(sessionId, params.accountId, params.projectToken, currentActiveTaskId),
        ]);
        const requests = [];
        if (!nonRequesting && currentActiveTaskId && +currentActiveTaskId !== 0) {
            requests.push((async () => {
                const tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
                if (!tasksData.find((item) => +item.taskId === +currentActiveTaskId)) {
                    const ans = await getTasksDoboard(
                        params.projectToken, sessionId, params.accountId, params.projectId, null, +currentActiveTaskId,
                    );
                    if (ans) {
                        await loadActiveTaskDetails();
                    }
                    tasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
                } else {
                    await loadActiveTaskDetails();
                }
            })());
        }
        if (!nonRequesting) {
            requests.push(getUserDoboard(sessionId, params.projectToken, params.accountId));
        }
        try {
            await Promise.all(requests);
        } catch (error) {
            console.error('SpotFix task details loading error:', error);
        }

        const [comments, attachments, users] = await Promise.all([
            spotfixIndexedDB.getAll(SPOTFIX_TABLE_COMMENTS),
            spotfixIndexedDB.getAll(SPOTFIX_TABLE_ATTACHMENT),
            spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS),
        ]);
        const foundTask = tasks.find((item) => +item.taskId === +currentActiveTaskId);

        return {
            comments: comments,
            users: users,
            task_type: foundTask?.task_type,
            attachments: attachments,
            taskStatus: foundTask?.taskStatus,
            taskName: foundTask?.taskTitle,
        };
    }
    return {comments: [], users: [], attachments: []};
}

async function getUserDetails(params, nonRequesting = false) {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const currentUserId = spotfixStorage.getItem('spotfix_user_id');
    if (currentUserId) {
        if (!nonRequesting) {
            await getUserDoboard(sessionId, params.projectToken, params.accountId, currentUserId);
        }
        const users = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
        return users.find((user) => +user.user_id === +currentUserId) || {};
    }
}

const SPOTFIX_EMPTY_DESCRIPTION_ERROR = 'Please provide at least a few words describing the issue.';
const SPOTFIX_INITIAL_COMMENT_ATTEMPTS = 3;
let spotFixTaskWithoutComment = null;

function spotFixIsDescriptionValid(description) {
    const tmp = document.createElement('template');
    tmp.innerHTML = description || '';
    return (tmp.content.textContent || '').trim().length >= SPOTFIX_MIN_DESCRIPTION_LENGTH;
}

async function handleCreateTask(sessionId, taskDetails) {
    if (!spotFixIsDescriptionValid(taskDetails.taskDescription)) {
        throw new Error(SPOTFIX_EMPTY_DESCRIPTION_ERROR);
    }

    const taskKey = JSON.stringify([
        sessionId,
        taskDetails.accountId,
        taskDetails.projectId,
        taskDetails.projectToken,
        taskDetails.task_type,
        taskDetails.taskTitle,
        taskDetails.taskMeta,
    ]);

    let result;
    if (spotFixTaskWithoutComment && spotFixTaskWithoutComment.taskKey === taskKey) {
        result = {taskId: spotFixTaskWithoutComment.taskId};
    } else {
        spotFixTaskWithoutComment = null;
        result = await createTaskDoboard(sessionId, taskDetails);
    }
    if (!result || !result.taskId) {
        throw new Error('The spot was not created. Please try again.');
    }
    spotFixTaskWithoutComment = {taskId: result.taskId, taskKey: taskKey};

    const sign = `<br><br><br><em>The spot has been posted at the following URL <a href="${window.location.href}"><span class="task-link task-link--done">${window.location.href}</span></a></em>`;
    const commentParams = {
        projectToken: taskDetails.projectToken,
        accountId: taskDetails.accountId,
    };
    // Technical data is sent as is; the widget hides it when showing comments (spotfixHideTechDataInHtml)
    const techData = taskDetails.techDataHtml ? '<br><br>' + taskDetails.techDataHtml : '';
    const initialCommentText = taskDetails.taskDescription + techData + sign;

    let lastCommentError = null;
    for (let attempt = 1; attempt <= SPOTFIX_INITIAL_COMMENT_ATTEMPTS; attempt++) {
        try {
            result.initialComment = await addTaskComment(commentParams, result.taskId, initialCommentText);
            if (result.initialComment) {
                spotFixTaskWithoutComment = null;
                return result;
            }
        } catch (commentErr) {
            lastCommentError = commentErr;
            console.error(commentErr);
        }
        if (attempt < SPOTFIX_INITIAL_COMMENT_ATTEMPTS) {
            await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
        }
    }

    throw new Error('The spot description could not be saved. Please press the button again to retry.' +
        (lastCommentError?.message ? ` (${lastCommentError.message})` : ''));
}

async function addTaskComment(params, taskId, commentText) {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    if (!sessionId) throw new Error('No session');
    if (!params.projectToken || !params.accountId) throw new Error('Missing params');
    return await createTaskCommentDoboard(params.accountId, sessionId, taskId, commentText, params.projectToken);
}

async function getAllTasks(params, nonRequesting = false) {
    const projectToken = params.projectToken;
    const sessionId = spotfixStorage.getItem('spotfix_session_id') || '';
    const dbKey = getSpotfixDBKey();
    let tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);

    if (!nonRequesting || (!tasksData || !tasksData.length) || !wsSpotfix.isActive()) {
        try {
            await getTasksDoboard(projectToken, sessionId, params.accountId, params.projectId);
            tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
        } catch (error) {
            console.error('SpotFix tasks loading error:', error);
        }
    }

    if (dbKey !== getSpotfixDBKey()) {
        tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
    }

    storageSaveTasksCount(tasksData);
    // Get only tasks with metadata
    const filteredTaskData = tasksData.filter((task) => {
        try {
            const meta = JSON.parse(task.taskMeta);
            return !!meta && typeof meta === 'object' && !Array.isArray(meta);
        } catch (error) {
            return false;
        }
    });

    return filteredTaskData;
}

function formatDate(dateStr) {
	 const months = [
	 	'January', 'February', 'March', 'April', 'May', 'June',
	 	'July', 'August', 'September', 'October', 'November', 'December',
	 ];
	 // dateStr expected format: 'YYYY-MM-DD HH:mm:ss' or 'YYYY-MM-DDTHH:mm:ssZ'
	 if (!dateStr) return {date: '', time: ''};
	 let dateObj;
	 if (dateStr.includes('T')) {
	  dateObj = new Date(dateStr);
	 } else if (dateStr.includes(' ')) {
	  dateObj = new Date(dateStr.replace(' ', 'T'));
	 } else {
	  dateObj = new Date(dateStr);
	 }
	 if (isNaN(dateObj.getTime())) return {date: '', time: ''};

	 // Adjust to local timezone
	 const offsetMinutes = dateObj.getTimezoneOffset();
	 let localDateObj = new Date(dateObj.getTime() - offsetMinutes * 60000);

	 const month = months[localDateObj.getMonth()];
	 const day = localDateObj.getDate();
	 const date = `${month} ${day}`;
	 const hours = localDateObj.getHours().toString().padStart(2, '0');
	 const minutes = localDateObj.getMinutes().toString().padStart(2, '0');
	 const time = `${hours}:${minutes}`;
	 return {date, time};
}

function getIssuesCounterString(onPageSpotsCount, totalSpotsCount) {
    return ` (${onPageSpotsCount}/${totalSpotsCount})`;
}

// Get the author's avatar
function getAvatarSrc(author) {
    if (author && author.avatar) {
        if (typeof author.avatar === 'object' && author.avatar.m) {
            return author.avatar.m;
        } else if (typeof author.avatar === 'string') {
            return author.avatar;
        }
    }
    return null;
}

// Get the author's name
function getAuthorName(author) {
    if (author) {
        if (author.name && author.name.trim().length > 0) {
            return author.name;
        } else if (author.email && author.email.trim().length > 0) {
            return author.email;
        }
    }
    return 'Unknown Author';
}

function registerUser(taskDetails) {
    const userEmail = taskDetails.userEmail;
    const userName = taskDetails.userName;
    const projectToken = taskDetails.projectToken;
    const accountId = taskDetails.accountId;
    const pageURL = taskDetails?.selectedData?.pageURL ? taskDetails?.selectedData?.pageURL : window.location.href;

    const resultRegisterUser = (showMessageCallback) => registerUserDoboard(projectToken, accountId, userEmail, userName)
        .then(async (response) => {
            if (response.accountExists) {
                document.querySelector('.doboard_task_widget-accordion .doboard_task_widget-input-container').innerText = ksesFilter('Account already exists. Please, login using your password.');
                document.querySelector('.doboard_task_widget-accordion .doboard_task_widget-input-container.hidden')?.classList?.remove('hidden');
                document.getElementById('doboard_task_widget-user_name')
                    .closest('.doboard_task_widget-input-container').classList.add('hidden-container');
                document.getElementById('doboard_task_widget-user_password').focus();
                return response;
            } else if (response.sessionId) {
                spotfixStorage.setItem('spotfix_session_id', response.sessionId);
                spotfixStorage.setItem('spotfix_user_id', response.userId);
                // Registration v2 response may not contain email: use the one from the registration form
                setSpotfixEmail(response.email || userEmail);
                spotfixStorage.setItem('spotfix_accounts', JSON.stringify(response.accounts || []));
                checkLogInOutButtonsVisible();
                spotfixStorage.setItem('spotfix_widget_is_closed', '0');
                // The local DB is keyed by session: open it for the new session before using it
                await spotfixIndexedDB.init();
                wsSpotfix.connect();
                wsSpotfix.subscribe();
                userUpdate(projectToken, accountId);
                // Load the new user into the local DB so the widget shows them as logged in, not as Guest
                try {
                    await getUserDoboard(response.sessionId, projectToken, accountId, response.userId);
                } catch (error) {
                    console.error('SpotFix: Failed to load the registered user:', error);
                }
                return response;
            } else if (response.operationStatus === 'SUCCESS' && response.operationMessage && response.operationMessage.length > 0) {
                if (typeof showMessageCallback === 'function') {
                    showMessageCallback(response.operationMessage, 'notice');
                }
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                submitButton.disabled = true;
                submitButton.innerText = ksesFilter('Create spot');
                return response;
            } else {
                throw new Error('Session ID not found in response');
            }
        })
        .catch((error) => {
            throw error;
        });

    return resultRegisterUser;
}

function loginUser(taskDetails) {
    const userEmail = taskDetails.userEmail;
    const userPassword = taskDetails.userPassword;

    return (showMessageCallback) => loginUserDoboard(userEmail, userPassword)
        .then((response) => {
            if (response.sessionId) {
                spotfixStorage.setItem('spotfix_session_id', response.sessionId);
                spotfixStorage.setItem('spotfix_user_id', response.userId);
                setSpotfixEmail(userEmail);
                spotfixStorage.setItem('spotfix_accounts', JSON.stringify(response.accounts));
                checkLogInOutButtonsVisible();
                spotfixStorage.setItem('spotfix_widget_is_closed', '0');
                spotfixIndexedDB.init();
                wsSpotfix.connect();
                wsSpotfix.subscribe();
            } else if (response.operationStatus === 'SUCCESS' && response.operationMessage && response.operationMessage.length > 0) {
                if (typeof showMessageCallback === 'function') {
                    showMessageCallback(response.operationMessage, 'notice');
                }
            } else {
                throw new Error('Session ID not found in response');
            }
        })
        .catch((error) => {
            throw error;
        });
}

function forgotPassword(userEmail) {
    return (showMessageCallback) => forgotPasswordDoboard(userEmail)
        .then((response) => {
            if (response?.operation_status === 'SUCCESS') {
                showMessageCallback('New password sent to email', 'notice');
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.add('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.remove('doboard_task_widget-hidden');
                    if (submitButton) {
                        submitButton.closest('.doboard_task_widget-field').classList.add('doboard_task_widget-hidden');
                    }
                }
            } else {
                throw new Error('Response error');
            }
        })
        .catch((error) => {
            throw error;
        });
}

function userUpdate(projectToken, accountId) {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const userId = spotfixStorage.getItem('spotfix_user_id');
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return userUpdateDoboard(projectToken, accountId, sessionId, userId, timezone);
}

function spotFixSplitUrl(url) {
    try {
        if (!url || url.trim() === '') {
            return '';
        }
        const u = new URL(url);
        const domain = u.host;

        const segments = u.pathname.split('/').filter(Boolean);

        if (segments.length === 0) {
            return domain;
        }

        const reversed = segments.reverse();
        reversed.push(domain);
        return reversed.join(' / ');
    } catch (error) {
        return '';
    }
}

function setToggleStatus(rootElement) {
    const clickHandler = () => {
        const timer = setTimeout(() => {
            spotfixStorage.setItem('spotfix_widget_is_closed', '1');
            wsSpotfix.close();
            rootElement.hide();
            clearTimeout(timer);
        }, 300);
    };
    const toggle = document.getElementById('widget_visibility');
    if (toggle) {
        toggle.checked = true;
        toggle.addEventListener('click', clickHandler);
    }
}

function checkLogInOutButtonsVisible() {
    const signInLogInButton = document.getElementById('doboard_task_widget-user_menu-signlog_button');

    if (spotfixStorage.getItem('spotfix_session_id')) {
        if (signInLogInButton) signInLogInButton.style.display = 'none';
        const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
        if (loginContainer) loginContainer.style.display = 'none';
        const logoutButton = document.getElementById('doboard_task_widget-user_menu-logout_button');
        if (logoutButton) logoutButton.closest('.doboard_task_widget-user_menu-item').style.display = 'flex';
    } else {
        if (signInLogInButton) signInLogInButton.style.display = 'inline-block';
        const logoutButton = document.getElementById('doboard_task_widget-user_menu-logout_button');
        if (logoutButton) logoutButton.closest('.doboard_task_widget-user_menu-item').style.display = 'none';
        const name = document.getElementById('spotfix_user-menu_name');
        if (name) name.innerText = 'Guest';
        const email = document.getElementById('spotfix_user-menu_email');
        if (email) email.innerText = '';
        const avatarElement = document.querySelector('.doboard_task_widget-user_menu-header-avatar');
        if (avatarElement) avatarElement.src = SpotFixSVGLoader.getAsDataURI('iconAvatar');
    }
}

/**
 * Clear user menu data in menu
 */

function changeSize(container) {
    if (container && +spotfixStorage.getItem('maximize')) {
        container.classList.add('doboard_task_widget-container-maximize');
    } else if (container) {
        container.classList.remove('doboard_task_widget-container-maximize');
    }
}
function formatToDotMonthDate(dateString) {
    if (dateString) {
        const date = new Date(dateString.replace(' ', 'T'));

        const day = String(date.getDate()).padStart(2, '0');
        const month = date.toLocaleString('en-GB', {month: 'short'});
        const year = date.getFullYear();

        return `${day}.${month}.${year}`;
    } else return '';
}

function getSafeUrl(url) {
    try {
        const parsed = new URL(url, 'https://dummy-base.com');

        if (['http:', 'https:', 'mailto:'].includes(parsed.protocol)) {
            return url;
        }
    } catch (e) {
    }
    return '#';
}

function spotFixGetTaskBaseUrl(taskMeta) {
    let baseUrl = '';
    try {
        const meta = (typeof taskMeta === 'string' ? JSON.parse(taskMeta) : taskMeta) || {};
        const safePageUrl = meta.pageURL ? getSafeUrl(meta.pageURL) : '';
        baseUrl = safePageUrl ? safePageUrl.split('#')[0] : '';
    } catch (e) {}
    return baseUrl || window.location.href.split('#')[0];
}

function spotFixGetSpotLink(task) {
    return `${spotFixGetTaskBaseUrl(task?.taskMeta)}#spotfix_${task?.taskId}`;
}

function initSpotfixWidget({horizontalPosition}) {
    const spotfixWrapedWidget = document.querySelector('.doboard_task_widget-wrap');
    if (!spotfixWrapedWidget) return () => {};

    const state = {
        isDragging: false,
        hasDragged: false,
        startY: 0,
        startBottom: 0,
    };

    const controller = new AbortController();
    const signal = controller.signal;

    setupBaseWidgetStyles(spotfixWrapedWidget, signal);
    restoreWidgetPosition(spotfixWrapedWidget, 'doboardWidgetPosBottom');

    const dragHandle = createDragHandle({widget: spotfixWrapedWidget, horizontalPosition});

    setupHoverEffects(spotfixWrapedWidget, dragHandle, state, signal);
    setupDragAndDropEvents(spotfixWrapedWidget, dragHandle, state, 'doboardWidgetPosBottom', signal);

    return function destroy() {
        controller.abort();
        dragHandle.remove();
    };
}

function setupBaseWidgetStyles(widget, signal) {
    widget.style.position = 'fixed';
    widget.style.top = 'auto';
    widget.style.cursor = 'pointer';
    widget.style.userSelect = 'none';

    widget.addEventListener('dragstart', (e) => e.preventDefault(), { signal });
}

function restoreWidgetPosition(widget, storageKey) {
    const savedBottom = spotfixStorage.getItem(storageKey);
    if (savedBottom && savedBottom !== 'NaNpx') {
        const containerBottom = window.innerHeight - widget.parentElement.getBoundingClientRect().bottom;
        const maxBottom = Math.max(window.innerHeight - widget.offsetHeight - containerBottom, 0);
        widget.style.bottom = Math.min(parseFloat(savedBottom) || 0, maxBottom) + 'px';
    }
}

function createDragHandle({widget, horizontalPosition}) {
    const dragHandle = document.createElement('div');
    dragHandle.classList.add(horizontalPosition === 'left' ? 'spotfix-draganddrop-trigger-left' : 'spotfix-draganddrop-trigger');
    dragHandle.innerHTML = `<img src='${SpotFixSVGLoader.getAsDataURI('iconDragAndDrop')}'/>`;

    widget.appendChild(dragHandle);
    return dragHandle;
}

function setupHoverEffects(widget, dragHandle, state, signal) {
    widget.addEventListener('mouseenter', () => {
        dragHandle.style.opacity = '1';
    }, { signal });

    widget.addEventListener('mouseleave', () => {
        if (!state.isDragging) {
            dragHandle.style.opacity = '0';
        }
    }, { signal });
}

function setupDragAndDropEvents(widget, dragHandle, state, storageKey, signal) {
    widget.addEventListener('mousedown', () => {
        state.hasDragged = false;
    }, { signal });

    dragHandle.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();

        state.isDragging = true;
        state.hasDragged = false;
        state.startY = e.clientY;

        const computedStyle = window.getComputedStyle(widget);
        state.startBottom = parseFloat(computedStyle.bottom) || 0;

        widget.style.top = 'auto';
        widget.style.margin = '0';
        widget.style.transform = 'none';
        dragHandle.style.cursor = 'grabbing';
    }, { signal });

    document.addEventListener('mousemove', (e) => {
        if (!state.isDragging) return;

        const deltaY = e.clientY - state.startY;
        if (Math.abs(deltaY) > 3) {
            state.hasDragged = true;
        }

        let newBottom = state.startBottom - deltaY;
        const maxBottom = window.innerHeight - widget.offsetHeight;

        if (newBottom < 0) newBottom = 0;
        if (newBottom > maxBottom) newBottom = maxBottom;

        widget.style.bottom = newBottom + 'px';
    }, { signal });

    const stopDrag = () => {
        if (state.isDragging) {
            state.isDragging = false;
            dragHandle.style.cursor = '';

            if (!widget.matches(':hover')) {
                dragHandle.style.opacity = '0';
            }

            spotfixStorage.setItem(storageKey, widget.style.bottom);

            setTimeout(() => {
                state.hasDragged = false;
            }, 50);
        }
    };

    document.addEventListener('mouseup', stopDrag, { signal });
    document.addEventListener('mouseleave', stopDrag, { signal });

    widget.addEventListener('click', (e) => {
        if (state.hasDragged) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, { capture: true, signal });
}
