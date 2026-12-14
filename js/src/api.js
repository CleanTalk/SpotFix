const SPOTFIX_DOBOARD_API_URL = 'https://api.doboard.com';
const SPOTFIX_API_READ_TIMEOUT = 10000;

/**
 * Makes an API call to the DoBoard endpoint with form data
 *
 * @param {Object} data - The data to send in the request
 * @param {string} method - The API method to call
 * @param {string|number} accountId - Optional account ID for the endpoint
 *
 * @return {Promise<Object>} The response data when operation_status is 'SUCCESS'
 */
const spotfixApiCall = async (data, method, accountId = undefined) => {
    if (!data || typeof data !== 'object') {
        throw new Error('Data must be a valid object');
    }

    if (!method || typeof method !== 'string') {
        throw new Error('Method must be a valid string');
    }

    if (accountId !== undefined && (typeof accountId !== 'string' && typeof accountId !== 'number')) {
        throw new Error('AccountId must be a string or number');
    }

    const formData = new FormData();
    for (const key in data) {
        if (data.hasOwnProperty(key)) {
            if (data[key] !== undefined && data[key] !== null) {
                formData.append(key, data[key]);
            }
        }
    }

    let endpointUrl;
    if (accountId !== undefined) {
        endpointUrl = `${SPOTFIX_DOBOARD_API_URL}/${accountId}/${method}`;
    } else {
        endpointUrl = `${SPOTFIX_DOBOARD_API_URL}/${method}`;
    }

    try {
        new URL(endpointUrl);
    } catch (error) {
        throw new Error(`Invalid endpoint URL: ${endpointUrl}`);
    }

    const isSessionChanged = method.endsWith('_get') && 'session_id' in data &&
        (data.session_id || '') !== (spotfixStorage.getItem('spotfix_session_id') || '');
    if (isSessionChanged) {
        throw new Error('The session was changed during the request');
    }

    const requestDbKey = getSpotfixDBKey();
    const controller = new AbortController();
    const abortTimer = method.endsWith('_get')
        ? setTimeout(() => controller.abort(), SPOTFIX_API_READ_TIMEOUT)
        : null;

    let response;
    let responseBody;
    try {
        try {
            response = await fetch(endpointUrl, {
                method: 'POST',
                body: formData,
                signal: controller.signal,
            });
        } catch (networkError) {
            throw new Error(`Network error: ${networkError.message}`);
        }

        try {
            responseBody = await response.json();
        } catch (parseError) {
            throw new Error('Failed to parse JSON response from server');
        }
    } finally {
        clearTimeout(abortTimer);
    }

    if (method.endsWith('_get') && requestDbKey !== getSpotfixDBKey()) {
        throw new Error('The session was changed during the request');
    }

    if (!responseBody || typeof responseBody !== 'object') {
        throw new Error('Invalid response format from server');
    }

    if (!responseBody.data) {
        throw new Error('Missing data field in server response');
    }

    if (!responseBody.data.operation_status) {
        throw new Error('Missing operation_status in response data');
    }

    if (responseBody.data.operation_status === 'FAILED') {
        const errorMessage = responseBody.data.operation_message || 'Operation failed without specific message';
        if (responseBody?.data?.operation_message === 'session_id Unknown') {
            clearLocalstorageOnLogout();
            checkLogInOutButtonsVisible();
        }
        if (responseBody.data.operation_message === "Access is denied"){
            return {operation_message: "Access is denied"}
        }
        throw new Error(errorMessage);
    }

    if (responseBody.data.operation_status === 'SUCCESS') {
        return responseBody.data;
    }

    throw new Error(`Unknown operation status: ${responseBody.data.operation_status}`);
};

const spotFixUserConfirmEmailDoboard = async (emailConfirmationToken) => {
    const data = {
        email_confirmation_token: encodeURIComponent(emailConfirmationToken),
    };
    const result = await spotfixApiCall(data, 'user_confirm_email');
    return {
        sessionId: result.session_id,
        userId: result.user_id,
        email: result.email,
        accounts: result.accounts,
        operationStatus: result.operation_status,
    };
};

const createTaskDoboard = async (sessionId, taskDetails) => {
    const accountId = taskDetails.accountId;
    const data = {
        session_id: sessionId,
        project_token: taskDetails.projectToken,
        project_id: taskDetails.projectId,
        user_id: spotfixStorage.getItem('spotfix_user_id'),
        name: taskDetails.taskTitle,
        comment: taskDetails.taskDescription,
        meta: taskDetails.taskMeta,
        task_type: taskDetails.task_type,
    };
    const result = await spotfixApiCall(data, 'task_add', accountId);
    return {
        taskId: result.task_id,
    };
};

const createTaskCommentDoboard = async (accountId, sessionId, taskId, comment, projectToken, status = 'ACTIVE') => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        task_id: taskId,
        comment: comment,
        status: status,
    };
    const result = await spotfixApiCall(data, 'comment_add', accountId);
    return {
        commentId: result.comment_id,
    };
};

const attachmentAddDoboard = async (fileData) => {
    const accountId = fileData.params.accountId;
    const data = {
        session_id: fileData.sessionId,
        project_token: fileData.params.projectToken,
        account_id: fileData.params.accountId,
        comment_id: fileData.commentId,
        filename: fileData.fileName,
        file: fileData.fileBinary,
        attachment_order: fileData.attachmentOrder,
    };
    const result = await spotfixApiCall(data, 'attachment_add', accountId);
    //await getTasksCommentsDoboard(fileData.sessionId, params.accountId, params.projectToken, currentActiveTaskId);
    // @ToDo need to handle result?
};

const registerUserDoboard = async (projectToken, accountId, email, nickname) => {
    let data = {
        project_token: projectToken,
        account_id: accountId,
        confirmation_url: email,
        lead_source: 'spotfix_' + window.location.hostname,
        registration_version: 2,
    };
    if (email && nickname) {
        data.email = email;
        data.name = nickname;
    }

    if (spotfixStorage.getItem('bot_detector_event_token')) {
        try {
            const botDetectorData = JSON.parse(spotfixStorage.getItem('bot_detector_event_token'));
            if (botDetectorData?.value) {
                data.ct_bot_detector_event_token = botDetectorData?.value;
            }
        } catch (error) {
            data.ct_bot_detector_event_token = '';
        }
    }
    const result = await spotfixApiCall(data, 'user_registration');
    const nextAction = result.next_action;
    let accounts = result.accounts;
    if (!accounts && result.account_id) {
        accounts = [{account_id: result.account_id}];
    }
    return {
        sessionId: result.session_id,
        userId: result.user_id,
        email: result.email,
        accountExists: nextAction ? nextAction === 'sign_in' : result.user_email_confirmed === 1,
        nextAction: nextAction,
        emailVerificationStatus: result.email_verification_status,
        operationMessage: result.operation_message,
        operationStatus: result.operation_status,
        userEmailConfirmed: result.user_email_confirmed,
        accounts: accounts,
    };
};

const loginUserDoboard = async (email, password) => {
    const data = {
        email: email,
        password: password,
    };
    const result = await spotfixApiCall(data, 'user_authorize');
    return {
        sessionId: result.session_id,
        userId: result.user_id,
        email: result.email,
        accountExists: result.user_email_confirmed === 1,
        emailVerificationStatus: result.email_verification_status,
        operationMessage: result.operation_message,
        operationStatus: result.operation_status,
        userEmailConfirmed: result.user_email_confirmed,
        accounts: result.accounts,
    };
};

const forgotPasswordDoboard = async (email) => {
    const data = {
        email: email,
    };
    return await spotfixApiCall(data, 'user_password_reset');
};


const logoutUserDoboard = async (projectToken) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const accountsString = spotfixStorage.getItem('spotfix_accounts');
    const accounts = accountsString !== 'undefined' ? JSON.parse(accountsString || '[]') : [];
    const accountId = accounts.length > 0 ? accounts[0].account_id : 1;

    if (sessionId && accountId) {
        const data = {
            session_id: sessionId,
        };

        const email = getSpotfixEmail() || '';

        if (email && email.includes('spotfix_')) {
            data.project_token = projectToken;
        }

        const result = await spotfixApiCall(data, 'user_unauthorize', accountId);

        if (result.operation_status === 'SUCCESS') {
            clearLocalstorageOnLogout();
            checkLogInOutButtonsVisible();
        }
    }
};

const getTasksDoboard = async (projectToken, sessionId, accountId, projectId, userId, taskId) => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        project_id: projectId,
        status: 'ACTIVE,DONE',
    };
    if ( userId ) {
        data.user_id = userId;
    }
    if ( taskId ) {
        data.task_id = taskId;
    }
    const result = await spotfixApiCall(data, 'task_get', accountId);

    if(result.operation_message === 'Access is denied'){
        if (taskId) {
            await spotfixIndexedDB.put(SPOTFIX_TABLE_TASKS, {taskId: taskId, task_type: 'PRIVATE', taskMeta:"{}"});
        }
        return null;
    } else {
        const tasks = result.tasks.map((task) => ({
            taskId: task.task_id,
            taskTitle: task.name,
            userId: task.user_id,
            task_type: task.task_type,
            commentsCount: task.comments_count,
            taskLastUpdate: task.updated,
            taskCreated: task.created,
            taskCreatorTaskUser: task.creator_user_id,
            taskMeta: task.meta,
            taskStatus: task.status,
            viewers: task.comments_viewers,
            taskToken: task.token
        }));
        if(taskId){
            await spotfixIndexedDB.put(SPOTFIX_TABLE_TASKS, tasks);
        } else {
            await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_TASKS, tasks);
        }
        storageSaveTasksCount(tasks);
        return tasks;
    }
};


const getTasksCommentsDoboard = async (sessionId, accountId, projectToken, currentActiveTaskId, status = 'ACTIVE') => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        status: status,
    };

    if (currentActiveTaskId) data.task_id = currentActiveTaskId;

    const result = await spotfixApiCall(data, 'comment_get', accountId);
    const comments = result.comments.map((comment) => ({
        taskId: comment.task_id,
        commentId: comment.comment_id,
        userId: comment.user_id,
        commentBody: comment.comment,
        commentDate: comment.updated,
        status: comment.status,
        issueTitle: comment.task_name,
    }));
    await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_COMMENTS, comments);
    return comments;
};
const getTasksAttachmenDoboard = async (sessionId, accountId, projectToken, currentActiveTaskId, status = 'ACTIVE') => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        status: status,
        task_id: currentActiveTaskId
    }
    const result = await spotfixApiCall(data, 'attachment_get', accountId);

    const attachment = result.attachments.map((item, index) => ({
        attachmentId: item.attachment_id || `att_${item.task_id}_${index}_${Date.now()}`,
        taskId: item.task_id,
        commentId: item.comment_id,
        attachmentOrder: item.attachment_order,
        URL_thumbnail: item.URL_thumbnail,
        URL: item.URL,
        filename: item.filename,
    }));
    await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_ATTACHMENT, attachment);
    return attachment;
};

const getUserDoboard = async (sessionId, projectToken, accountId, userId) => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
    };
    if (userId) data.user_id = userId;

    const result = await spotfixApiCall(data, 'user_get', accountId);
    if (data.user_id) {
        await spotfixIndexedDB.put(SPOTFIX_TABLE_USERS, result.users);
    } else {
        await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_USERS, result.users);
    }
    return result.users;

    // @ToDo Need to handle these two different answers?
    /* // Format 1: users inside data
    if (responseBody.data && responseBody.data.operation_status) {
        if (responseBody.data.operation_status === 'FAILED') {
            throw new Error(responseBody.data.operation_message);
        }
        if (responseBody.data.operation_status === 'SUCCESS') {
            if (Array.isArray(responseBody.data.users)) {
                return responseBody.data.users;
            }
            return [];
        }
    }
    // Format 2: users at the top level
    if (responseBody.operation_status) {
        if (responseBody.operation_status === 'FAILED') {
            throw new Error(responseBody.operation_message);
        }
        if (responseBody.operation_status === 'SUCCESS') {
            if (Array.isArray(responseBody.users)) {
                return responseBody.users;
            }
            return [];
        }
    }*/
};

const userUpdateDoboard = async (projectToken, accountId, sessionId, userId, timezone) => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        user_id: userId,
        timestamp: timezone,
    };
    await spotfixApiCall(data, 'user_update', accountId);
    return {
        success: true,
    };
};

const getProjectDoboard = async (projectToken, accountId) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const data = {
        project_token: projectToken,
        with_account_status: 1,
    };
    if (sessionId) {
        data.session_id = sessionId;
    }
    return await spotfixApiCall(data, 'project_get', accountId);
};

// GitHub API is rate-limited, so a received release version is requested once per page load.
// A failed request is not cached: it may be retried, but not more often than once a minute.
const SPOTFIX_RELEASE_VERSION_RETRY_DELAY = 60 * 1000;
let spotfixReleaseVersionPromise = null;
let spotfixReleaseVersionFailedAt = 0;

const getReleaseVersion = () => {
    if (spotfixReleaseVersionPromise) {
        return spotfixReleaseVersionPromise;
    }
    if (Date.now() - spotfixReleaseVersionFailedAt < SPOTFIX_RELEASE_VERSION_RETRY_DELAY) {
        return Promise.resolve(null);
    }
    spotfixReleaseVersionPromise = requestReleaseVersion().then((version) => {
        if (!version) {
            spotfixReleaseVersionPromise = null;
            spotfixReleaseVersionFailedAt = Date.now();
        }
        return version;
    });
    return spotfixReleaseVersionPromise;
};

const requestReleaseVersion = async () => {
    try {
        const res = await fetch('https://api.github.com/repos/CleanTalk/SpotFix/tags');
        let data = await res.json();

        if (data.length > 0 && data[0].name) {
            storageSaveSpotfixVersion(data[0].name);
            return data[0].name;
        } else {
            const res = await fetch('https://api.github.com/repos/CleanTalk/SpotFix/releases');
            data = await res.json();
            if (data.length > 0 && data[0].tag_name) {
                storageSaveSpotfixVersion(data[0].tag_name);
                return data[0].tag_name;
            }
        }
        return null;
    } catch (err) {
        return null;
    }
};

const getNotificationsDoboard = async (projectToken, sessionId, accountId) => {
    if (sessionId) {
        const data = {
            session_id: sessionId,
            project_token: projectToken,
            status: 'DELIVERED',
        };

        const result = await spotfixApiCall(data, 'notification_get', accountId);
        return result.notifications;
    }
};

const updateNotificationsDoboard = async (taskId, projectToken, accountId) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    if (sessionId) {
        const data = {
            session_id: sessionId,
            project_token: projectToken,
            task_id: taskId,
            status: 'READ',
        };

        await spotfixApiCall(data, 'notification_update', accountId);
    }
};

const updateViewersDoboard = async (usersIds, taskId, projectToken, accountId) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    if (sessionId) {
        const data = {
            session_id: sessionId,
            project_token: projectToken,
            task_id: taskId,
            viewers_ids: usersIds,
        };

        await spotfixApiCall(data, 'viewers_update', accountId);
    }
};
