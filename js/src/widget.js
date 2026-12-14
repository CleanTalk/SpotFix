// Pending user_get request of the current user, shared by everyone who needs it at the same time
let spotfixCurrentUserRequest = null;
// When the current user was last received from user_get
let spotfixCurrentUserReceivedAt = 0;
// Cached user data younger than this is not re-requested in the background
const SPOTFIX_CURRENT_USER_FRESH_TIME = 10 * 1000;

/**
 * Widget class to create a task widget
 */
class CleanTalkWidgetDoboard {
    selectedText = '';
    selectedData = {};
    new_task_type = 'PUBLIC';
    widgetElement = null;
    params = {};
    currentActiveTaskId = 0;
    savedIssuesQuantityOnPage = 0;
    savedIssuesQuantityAll = 0;
    allTasksData = {};
    srcVariables = {};
    placeholderInAttributeCache = new Map();

    /**
     * Constructor
     */
    constructor(selectedData, type, timerToOpenWrap, taskData) {
        this.selectedData = selectedData || '';
        this.timerToOpenWrap = timerToOpenWrap;
        this.selectedText = selectedData?.selectedText || '';
        this.descriptionText = spotfixStorage.getItem('spotfix-description-ls') || '';
        this.srcVariables = {
            buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
            iconEllipsesMore: SpotFixSVGLoader.getAsDataURI('iconEllipsesMore'),
            iconPlus: SpotFixSVGLoader.getAsDataURI('iconPlus'),
            iconMaximize: +spotfixStorage.getItem('maximize')
                ? SpotFixSVGLoader.getAsDataURI('iconMinimize')
                : SpotFixSVGLoader.getAsDataURI('iconMaximize'),
            iconPublic: SpotFixSVGLoader.getAsDataURI('iconPublic'),
            iconPublicSmall: SpotFixSVGLoader.getAsDataURI('iconPublicSmall'),
            iconLockSmall: SpotFixSVGLoader.getAsDataURI('iconLockSmall'),
            chevronBack: SpotFixSVGLoader.getAsDataURI('chevronBack'),
            buttonPaperClip: SpotFixSVGLoader.getAsDataURI('buttonPaperClip'),
            buttonSendMessage: SpotFixSVGLoader.getAsDataURI('buttonSendMessage'),
            logoDoBoardGreen: SpotFixSVGLoader.getAsDataURI('logoDoBoardGreen'),
            logoDoBoardWrap: SpotFixSVGLoader.getAsDataURI('logoDoBoardWrap'),
            iconSpotWidgetWrapPencil: SpotFixSVGLoader.getAsDataURI('iconSpotWidgetWrapPencil'),
            iconMarker: SpotFixSVGLoader.getAsDataURI('iconMarker'),
            iconSpotPublic: SpotFixSVGLoader.getAsDataURI('iconSpotPublic'),
            iconSpotPrivate: SpotFixSVGLoader.getAsDataURI('iconSpotPrivate'),
            iconLinkChain: SpotFixSVGLoader.getAsDataURI('iconLinkChain'),
            iconLinkChainDark: SpotFixSVGLoader.getAsDataURI('iconLinkChainDark'),
            iconFinishedTitle: SpotFixSVGLoader.getAsDataURI('iconFinishedTitle'),
            iconTwoSidesArrows: SpotFixSVGLoader.getAsDataURI('iconTwoSidesArrows'),
            iconMute: SpotFixSVGLoader.getAsDataURI('iconMute'),
            iconListMinimalisticDark: SpotFixSVGLoader.getAsDataURI('iconListMinimalisticDark'),
            iconHighlight: SpotFixSVGLoader.getAsDataURI('iconHighlight'),
            iconLockDark: SpotFixSVGLoader.getAsDataURI('iconLockDark'),
            iconPublicDark: SpotFixSVGLoader.getAsDataURI('iconPublicDark'),
            iconGuestAvatar: SpotFixSVGLoader.getAsDataURI('iconGuestAvatar'),
        };

        if (taskData && +taskData?.taskId){
            this.currentActiveTaskId = +taskData.taskId;
        }
        if (taskData && +taskData?.commentId){
            this.currentActiveCommentId = +taskData.commentId;
        }

        this.fileUploader = new FileUploader(this.escapeHtml);
        this.init(type);
    }

    /**
     * Initialize the widget
     */
    async init(type) {
        const config = window.SpotfixWidgetConfig;
        this.params = this.getParams();
        this.new_task_type = config?.taskDefaultMode === "PRIVATE" ? "REGULAR" : "PUBLIC";
        // Check if email_confirmation_token is in URL
        const urlParams = new URLSearchParams(window.location.search);
        const emailToken = urlParams.get('email_confirmation_token');
        if (emailToken) {
            try {
                // Confirm email and create task
                const createdTask = await spotFixConfirmUserEmail(emailToken, {...this.params, task_type: this.new_task_type});
                this.allTasksData = await getAllTasks(this.params, this.nonRequesting);
                if (createdTask?.taskId) {
                    // Open task interface
                    this.currentActiveTaskId = createdTask.taskId;
                    type = 'concrete_issue';
                } else if (type === 'wrap') {
                    type = 'all_issues';
                }
                storageSetWidgetIsClosed(false);
                // Clear email_confirmation_token from URL
                urlParams.delete('email_confirmation_token');
                const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
                window.history.replaceState({}, document.title, newUrl);
            } catch (err) {
                this.registrationShowMessage('Error confirming email: ' + err.message, 'error');
            }
        } else {
            // Load all tasks
            const isWidgetClosed = spotfixStorage.getItem('spotfix_widget_is_closed');
            const isTasksLoadNeeded = type !== 'create_issue' && type !== 'all_issues';
            if (((isWidgetClosed && !this.selectedText) || !isWidgetClosed) && isTasksLoadNeeded) {
                const tasksRequest = getAllTasks(this.params, this.nonRequesting);
                this.allTasksData = type === 'wrap'
                    ? await Promise.race([
                        tasksRequest,
                        new Promise((resolve) => setTimeout(() => resolve([]), SPOTFIX_WRAP_TASKS_TIMEOUT)),
                    ])
                    : await tasksRequest;
            }
        }

        // Check if any task has updates
        let taskHasSiteOwnerUpdate;

        if (storageTasksHasUnreadUpdates()) {
            taskHasSiteOwnerUpdate = true;
        } else {
            if (type === 'wrap_review') {
                try {
                    taskHasSiteOwnerUpdate = await checkIfTasksHasSiteOwnerUpdates(
                        this.allTasksData,
                        this.params
                    );
                } catch (error) {
                    console.error('SpotFix tasks updates check error:', error);
                }
            }
        }
        storageSaveTasksUpdateData(this.allTasksData);
        if (!storageWidgetCloseIsSet()) {
            storageSetWidgetIsClosed(false);
        }
        //check to show if any task has site owner updates
        if (taskHasSiteOwnerUpdate) {

            storageSetWidgetIsClosed(false);
        }
        this.widgetElement = await this.createWidgetElement(type);
        if (type === 'all_issues') {
            storageSaveTasksUpdateData(this.allTasksData);
        }
        this.bindWidgetInputsInteractive();

    }

    getParams() {
        const script = document.querySelector(`script[src*="doboard-widget-bundle."]`);
        let params ={}

        if ( script && script.src) {
            const url = new URL(script.src);
            params = Object.fromEntries(url.searchParams.entries());
            const config = typeof window.spotfixConfig === 'object' && window.spotfixConfig ? window.spotfixConfig : null;

            // Fallback to spotfixConfig when URL has no params or they are incomplete (e.g. WordPress plugin)
            params = {
                ...params,
                projectToken: params.projectToken || config?.projectToken || '',
                projectId: params.projectId || config?.projectId || '',
                accountId: params.accountId || config?.accountId || ''
            };

        } else {
            const data = document.querySelector('script[data-spotfix="SpotFix"]')
            params = {
                projectToken: data?.dataset?.projecttoken || '',
                projectId: data?.dataset?.projectid || '',
                accountId: data?.dataset?.accountid || ''
            };
        }

        if ( ! params.projectToken || ! params.accountId || ! params.projectId ) {
            throw new Error('Necessary script params not provided');
        }

        if (params.accountId) {
            spotfixStorage.setItem('spotfix_company_id', params.accountId);
        }
        if (params.projectToken) {
            spotfixStorage.setItem('spotfix_project_token', params.projectToken);
        }
        return params;
    }

    /**
     * Binding events to create a task
     */
    bindCreateTaskEvents(data) {
        const submitButton = document.getElementById('doboard_task_widget-submit_button');

        if (submitButton) {
            submitButton.addEventListener('click', async () => {
                if (this.isSubmittingTask) {
                    return;
                }

                // Check required fields: Report about and Description
                const taskTitleElement = document.getElementById('doboard_task_widget-title');
                const taskTitle = taskTitleElement.value;
                if ( ! taskTitle ) {
                    taskTitleElement.style.borderColor = 'red';
                    taskTitleElement.focus();
                    taskTitleElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${taskTitleElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${taskTitleElement.id}"]`).style.color = 'red';
                    return;
                }
                const taskDescriptionElement = document.getElementById('doboard_task_widget-description')
                const taskDescription = this.getCreateTaskDescription(
                    taskDescriptionElement.value || data.descriptionText);

                if ( ! this.updateCreateTaskSubmitState(taskDescription) ) {
                    return;
                }

                // if ( ! taskDescription ) {
                //     taskDescriptionElement.style.borderColor = 'red';
                //     taskDescriptionElement.focus();
                //     taskDescriptionElement.addEventListener('input', function() {
                //         this.style.borderColor = '';
                //     });
                //     return;
                // }

                // If login section is open, check required fields: Nickname, Email
                let userName = '';
                let userEmail = '';
                let userPassword = '';
                const loginSectionElement = document.querySelector('.doboard_task_widget-login');
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');

                if ( !sessionIdExists && loginSectionElement && loginSectionElement.classList.contains('active') ) {
                    const userEmailElement = document.getElementById('doboard_task_widget-user_email');
                    const userNameElement = document.getElementById('doboard_task_widget-user_name');
                    const userPasswordElement = document.getElementById('doboard_task_widget-user_password');

                    userEmail = userEmailElement.value;
                    if ( ! userEmail ) {
                        userEmailElement.style.borderColor = 'red';
                        userEmailElement.focus();
                        userEmailElement.addEventListener('input', function() {
                            this.style.borderColor = '';
                            document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                        });
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                        return;
                    }

                    // This is the registration request
                    if ( userEmailElement && userNameElement ) {
                        userName = userNameElement.value;
                        if ( ! userName ) {
                            userNameElement.style.borderColor = 'red';
                            userNameElement.focus();
                            userNameElement.addEventListener('input', function() {
                                this.style.borderColor = '';
                                document.querySelector(`label[for="${userNameElement.id}"]`).style.color = ''
                            });
                            document.querySelector(`label[for="${userNameElement.id}"]`).style.color = 'red'
                            return;
                        }
                    }

                    // This is the login request
                    if ( userEmailElement && userPasswordElement && ! userNameElement ) {
                        userPassword = userPasswordElement.value;
                        if ( ! userPassword ) {
                            userPasswordElement.style.borderColor = 'red';
                            userPasswordElement.focus();
                            userPasswordElement.addEventListener('input', function() {
                                this.style.borderColor = '';
                                document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = ''
                            });
                            document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = 'red'
                            return;
                        }
                    }

                }

                // If it is the login request
                const userEmailElement = document.getElementById('doboard_task_widget-user_email');
                userEmail = userEmailElement.value;

                // Make the submit button disable with spinner
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                const submitButtonText = submitButton.innerText;
                this.isSubmittingTask = true;
                submitButton.disabled = true;
                submitButton.innerText = ksesFilter('Creating spot...');
                this.showSendingSpotOverlay();

                const techDataPromise = spotfixCollectTechData(this.getTechDataOptions()).catch((techErr) => {
                    console.error('SpotFix: Failed to collect technical data:', techErr);
                    return null;
                });

                try {
                    const taskMetaData = {
                        ...(this.selectedData || {}),
                        pageURL: this.selectedData?.pageURL || window.location.href,
                    };
                    let taskDetails = {
                        taskTitle: taskTitle,
                        taskDescription: taskDescription,
                        //typeSend: typeSend,
                        selectedData: this.selectedData,
                        projectToken: this.params.projectToken,
                        projectId: this.params.projectId,
                        accountId: this.params.accountId,
                        has_files: this.fileUploader.hasFiles(),
                        task_type: this.new_task_type,
                        taskMeta: JSON.stringify(taskMetaData),
                        techDataHtml: spotfixFormatTechData(await techDataPromise),
                    };

                    if ( userEmail ) {
                        taskDetails.userEmail = userEmail
                    }
                    if ( userName ) {
                        taskDetails.userName = userName
                    }
                    if ( userPassword ) {
                        taskDetails.userPassword = userPassword
                    } else {
                        taskDetails.userPassword = document?.getElementById('doboard_task_widget-user_password')?.value
                    }

                    // Save pending task in LS
                    spotfixStorage.setItem('spotfix_pending_task', JSON.stringify({
                        ...taskMetaData,
                        description: taskDescription,
                        techDataHtml: taskDetails.techDataHtml,
                    }));

                    let submitTaskResult;
                    try {
                        submitTaskResult = await this.submitTask(taskDetails);
                    } catch (error) {
                        submitButton.innerText = submitButtonText;
                        this.registrationShowMessage(error.message);
                        return;
                    }

                    if (this.fileUploader?.hasFiles() && submitTaskResult?.initialComment?.commentId) {
                        const sessionId = spotfixStorage.getItem('spotfix_session_id');
                        try {
                            const attachmentsSendResult = await this.fileUploader.sendAttachmentsForComment(
                                this.params,
                                sessionId,
                                submitTaskResult.initialComment.commentId
                            );

                            if (!attachmentsSendResult.success) {
                                console.error(attachmentsSendResult);
                            }
                        } catch (uploadErr) {
                            console.error(uploadErr);
                        }
                    }

                    if ( submitTaskResult.needToLogin ) {
                        // @ToDo Do not know what to de here: throw an error or pass log message?
                        return;
                    }

                    spotfixStorage.removeItem('spotfix_pending_task');

                    if ( submitTaskResult.isPublic !== undefined ) {
                        this.selectedData.isPublic = submitTaskResult.isPublic
                    }

                    try {
                        // refersh tasks list after creation
                        this.allTasksData = await getAllTasks(this.params, this.nonRequesting);
                        // save updates
                        storageSaveTasksUpdateData(this.allTasksData);
                    } catch (tasksErr) {
                        console.error(tasksErr);
                    }

                    this.selectedData = {};
                    this.selectedText = '';
                    this.descriptionText = '';
                    this.techDataState = null;
                    spotfixStorage.removeItem('spotfix-title-ls');
                    spotfixStorage.removeItem('spotfix-description-ls');
                    await this.createWidgetElement('all_issues');
                    storageSetWidgetIsClosed(false);
                    hideContainersSpinner(false);
                } catch (error) {
                    submitButton.innerText = submitButtonText;
                    throw error;
                } finally {
                    this.isSubmittingTask = false;
                    this.hideSendingSpotOverlay();
                    submitButton.style.cursor = 'pointer';
                    this.updateCreateTaskSubmitState(this.getCreateTaskDescription(taskDescription));
                }
            });
        }
    }

    showSendingSpotOverlay() {
        const content = document.querySelector('.doboard_task_widget-create_issue');
        if (!content || content.querySelector('.doboard_task_widget-sending_spot')) {
            return;
        }
        const overlay = document.createElement('div');
        overlay.className = 'doboard_task_widget-sending_spot';
        overlay.style.top = content.scrollTop + 'px';
        overlay.style.height = content.clientHeight + 'px';
        overlay.innerHTML = '<div class="doboard_task_widget-spinner_for_containers"></div>' +
            '<span>Sending your spot...</span>';
        content.classList.add('doboard_task_widget-sending_spot-active');
        content.appendChild(overlay);
    }

    hideSendingSpotOverlay() {
        const content = document.querySelector('.doboard_task_widget-create_issue');
        if (!content) {
            return;
        }
        content.querySelector('.doboard_task_widget-sending_spot')?.remove();
        content.classList.remove('doboard_task_widget-sending_spot-active');
    }

    getTechDataOptions() {
        const isChecked = (id) => !!document.getElementById(id)?.checked;
        if (!isChecked('doboard_task_widget-tech_data-enabled')) {
            return {device: false, jsErrors: false, networkErrors: false};
        }
        return {
            device: isChecked('doboard_task_widget-tech_data-device'),
            jsErrors: isChecked('doboard_task_widget-tech_data-js_errors'),
            networkErrors: isChecked('doboard_task_widget-tech_data-network_errors'),
        };
    }

    bindTechDataEvents() {
        const container = document.getElementById('doboard_task_widget-tech_data');
        const chevron = document.getElementById('doboard_task_widget-tech_data-chevron');
        const enabled = document.getElementById('doboard_task_widget-tech_data-enabled');
        if (!container || !chevron || !enabled) {
            return;
        }
        const subOptions = container.querySelectorAll('.doboard_task_widget-tech_data-sub');

        // The form is rebuilt (e.g. after signing in), so the reporter's choices for the current draft
        // are kept on the widget instance and restored instead of being reset to the defaults.
        const state = this.techDataState || {enabled: true, options: {}};
        this.techDataState = state;
        enabled.checked = state.enabled;
        subOptions.forEach((checkbox) => {
            checkbox.checked = state.options[checkbox.id] !== false;
            checkbox.disabled = !state.enabled;
            checkbox.addEventListener('change', () => {
                state.options[checkbox.id] = checkbox.checked;
            });
        });
        container.classList.remove('expanded');
        chevron.title = 'Choose technical data';
        chevron.tabIndex = 0;
        chevron.setAttribute('role', 'button');
        chevron.setAttribute('aria-expanded', 'false');

        const toggle = () => {
            const expanded = !container.classList.contains('expanded');
            container.classList.toggle('expanded', expanded);
            chevron.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        };
        chevron.addEventListener('click', toggle);
        chevron.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggle();
            }
        });

        enabled.addEventListener('change', () => {
            state.enabled = enabled.checked;
            subOptions.forEach((checkbox) => {
                checkbox.disabled = !enabled.checked;
            });
        });
    }

    getCreateTaskDescription(fallback) {
        const editor = window.DescriptionEditorIframe;
        if (editor?.iframe && editor.editorReady) {
            return editor.getContent();
        }
        return fallback || '';
    }


    updateCreateTaskSubmitState(description) {
        const submitButton = document.getElementById('doboard_task_widget-submit_button');
        const isValid = spotFixIsDescriptionValid(description);

        if (submitButton) {
            submitButton.disabled = !isValid || !!this.isSubmittingTask;
            submitButton.classList.toggle('doboard_task_widget-submit_button-invalid', !isValid);
            if (isValid) {
                submitButton.removeAttribute('title');
            } else {
                submitButton.title = SPOTFIX_EMPTY_DESCRIPTION_ERROR;
            }
        }

        return isValid;
    }

    resetLoginForm() {
        const loginContainer = document.querySelector('.doboard_task_widget-input-container-login');
        const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');
        const submitButton = document.getElementById('doboard_task_widget-submit_button');

        if (loginContainer) {
            loginContainer.classList.add('doboard_task_widget-hidden');
        }
        if (phantomContainer) {
            phantomContainer.classList.remove('doboard_task_widget-hidden');
        }
        if (submitButton) {
            submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
        }
    }
    bindShowLoginFormEvents() {
        const showLoginButton = document.getElementById('doboard_task_widget-show_login_form');
        const showPhantomLoginButton = document.getElementById('doboard_task_widget-on_phantom_login_page');
        const forgotPasswordButton = document.getElementById('doboard_task_widget-forgot_password');
        const forgotPasswordButtonBlack = document.getElementById('doboard_task_widget-forgot_password-black');
        const loginButton = document.getElementById('doboard_task_widget-login_button');
        const restorePasswordButton = document.getElementById('doboard_task_widget-restore_password_button');
        const signupContainer = document.querySelector('.doboard_task_widget-auth-inputs-container');

        if (showLoginButton) {

            showLoginButton.addEventListener('click', async () => {
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login');
                const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');

                const submitButton = document.getElementById('doboard_task_widget-submit_button');

                if (signupContainer) {
                    signupContainer.style.display = loginContainer?.classList?.contains('doboard_task_widget-hidden')
                    ? 'none'
                    : 'block'
                }

                if (loginContainer) {
                    loginContainer.classList.toggle('doboard_task_widget-hidden');
                    if (submitButton) {
                        if (loginContainer.classList.contains('doboard_task_widget-hidden')) {
                            submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
                        } else {
                            submitButton.closest('.doboard_task_widget-field').classList.add('doboard_task_widget-hidden');
                        }
                    }

                }
                if (phantomContainer) {
                    phantomContainer.classList.toggle('doboard_task_widget-hidden');
                }
            })
        }
        if (showPhantomLoginButton) {
            showPhantomLoginButton.addEventListener('click', async () => {
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login');
                const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                if (signupContainer) {
                    signupContainer.style.display = loginContainer?.classList?.contains('doboard_task_widget-hidden')
                        ? 'none'
                        : 'block'
                }
                if (loginContainer) {
                    loginContainer.classList.toggle('doboard_task_widget-hidden');
                    if (submitButton) {
                        if (loginContainer.classList.contains('doboard_task_widget-hidden')) {
                            submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
                        } else {
                            submitButton.closest('.doboard_task_widget-field').classList.add('doboard_task_widget-hidden');
                        }
                    }
                }
                if (phantomContainer) {
                    phantomContainer.classList.toggle('doboard_task_widget-hidden');
                }
            })
        }
        if (forgotPasswordButton) {
            forgotPasswordButton.addEventListener('click', async () => {
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.getElementById('doboard_task_widget-input-container-login');

                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.remove('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.add('doboard_task_widget-hidden');
                }
            })

            forgotPasswordButtonBlack.addEventListener('click', async () => {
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
            })
        }
        const forgotPasswordButtonMenu = document.querySelector('.doboard_task_widget-input-container-login-menu #doboard_task_widget-forgot_password');
        if (forgotPasswordButtonMenu) {
            forgotPasswordButtonMenu.addEventListener('click', async () => {
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login-menu');

                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.remove('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.add('doboard_task_widget-hidden');
                }
            });
        }
        const forgotPasswordButtonBlackMenu = document.querySelector('.doboard_task_widget-input-container-login-menu ~ #doboard_task_widget-container-login-forgot-password-form #doboard_task_widget-forgot_password-black');
        if (forgotPasswordButtonBlackMenu) {
            forgotPasswordButtonBlackMenu.addEventListener('click', async () => {
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login-menu');

                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.add('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.remove('doboard_task_widget-hidden');
                }
            });
        }
        if (loginButton) {
            loginButton.addEventListener('click', async () => {
                const userEmailElement = document.getElementById('doboard_task_widget-login_email');
                const userPasswordElement = document.getElementById('doboard_task_widget-login_password');
                document.querySelector('.doboard_task_widget-login-is-invalid').classList.add('doboard_task_widget-hidden');

                const userEmail = userEmailElement.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!userEmail) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                } else if (!emailRegex.test(userEmail)) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                }

                const userPassword = userPasswordElement.value;
                if (!userPassword) {
                    userPasswordElement.style.borderColor = 'red';
                    userPasswordElement.focus();
                    userPasswordElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = 'red'
                    return;
                } else if (userPassword.length < 6) {
                    userPasswordElement.style.borderColor = 'red';
                    userPasswordElement.focus();
                    userPasswordElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = 'red'
                    return;
                }

                try {
                    await loginUser({
                        userEmail: userEmail,
                        userPassword: userPassword
                    })(this.registrationShowMessage);
                    await this.setUserMenuData();

                    const submitButton = document.getElementById('doboard_task_widget-submit_button');
                    if (submitButton) {
                        submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
                    }

                    await this.createWidgetElement('create_issue');

                } catch (error) {
                    document.querySelector('.doboard_task_widget-login-is-invalid').classList.remove('doboard_task_widget-hidden');
                }
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');
                const email = getSpotfixEmail();
                if (sessionIdExists && email && !email.includes('spotfix_')) {
                    const loginEl= document.querySelector('.doboard_task_widget-login');
                    loginEl?.classList?.add('doboard_task_widget-hidden');
                } else {
                    document.querySelector('.doboard_task_widget-login-is-invalid').classList.remove('doboard_task_widget-hidden');
                }
            })
        }
        const passwordToggle = document.getElementById('doboard_task_widget-password-toggle');
        const passwordInput = document.getElementById('doboard_task_widget-login_password');

        if (passwordToggle && passwordInput) {
            passwordToggle.addEventListener('click', function() {
                const isPassword = passwordInput.type === 'password';
                passwordInput.type = isPassword ? 'text' : 'password';
                this.classList.toggle('doboard_task_widget-bottom-eye-off-icon');
                this.classList.toggle('doboard_task_widget-bottom-eye-icon');
            });
        }
        if (restorePasswordButton) {
            restorePasswordButton.addEventListener('click', async () => {
                const userEmailElement = document.getElementById('doboard_task_widget-forgot_password_email');
                const userEmail = userEmailElement.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!userEmail) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                } else if (!emailRegex.test(userEmail)) {

                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();

                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                }

                try {
                    await forgotPassword(userEmail)(this.registrationShowMessage);
                } catch (error) {
                    this.registrationShowMessage(error.message, 'error');
                }
            })
        }

        const registerOnlyButton = document.getElementById('doboard_task_widget-register_only_button');
        if (registerOnlyButton) {
            registerOnlyButton.addEventListener('click', async () => {
                const userNameElement = document.getElementById('doboard_task_widget-user_name');
                const userEmailElement = document.getElementById('doboard_task_widget-user_email');

                const userName = userNameElement?.value?.trim();
                const userEmail = userEmailElement?.value?.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!userName) {
                    userNameElement.style.borderColor = 'red';
                    userNameElement.focus();
                    userNameElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userNameElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userNameElement.id}"]`).style.color = 'red'
                    return;
                }

                // Validate email
                if (!userEmail) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                } else if (!emailRegex.test(userEmail)) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                }

                registerOnlyButton.disabled = true;
                registerOnlyButton.innerText = 'Signing up...';

                try {
                    const taskDetails = {
                        userName: userName,
                        userEmail: userEmail,
                        projectToken: this.params.projectToken,
                        accountId: this.params.accountId,
                    };

                    const response = await registerUser(taskDetails)(this.registrationShowMessage);

                    if (response && response.accountExists) {
                        const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
                        const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');
                        const loginEmailElement = document.getElementById('doboard_task_widget-login_email');

                        if (phantomContainer) {
                            phantomContainer.classList.add('doboard_task_widget-hidden');
                        }
                        if (loginContainer) {
                            loginContainer.classList.remove('doboard_task_widget-hidden');
                        }
                        if (loginEmailElement && userEmail) {
                            loginEmailElement.value = userEmail;
                            loginEmailElement.classList.add('has-value');
                        }
                        registerOnlyButton.classList.add('doboard_task_widget-hidden');

                        this.registrationShowMessage('Account already exists. Please login with your password.', 'notice');
                    } else if (spotfixStorage.getItem('spotfix_session_id')) {
                        // The user is logged in right after registration
                        this.setUserMenuData();

                        // Send the spot that was filled in during registration
                        const taskTitle = document.getElementById('doboard_task_widget-title')?.value;
                        const taskDescription = this.getCreateTaskDescription(
                            document.getElementById('doboard_task_widget-description')?.value || this.descriptionText);
                        const submitButton = document.getElementById('doboard_task_widget-submit_button');
                        if (taskTitle && submitButton && this.updateCreateTaskSubmitState(taskDescription)) {
                            registerOnlyButton.classList.add('doboard_task_widget-hidden');
                            submitButton.click();
                        } else {
                            // Nothing to send yet: redraw the form for the logged-in user
                            await this.createWidgetElement('create_issue');
                        }
                    }
                } catch (error) {
                    this.registrationShowMessage(error.message, 'error');
                }

                registerOnlyButton.disabled = false;
                registerOnlyButton.innerText = 'Sign up & Send';
            });
        }
    }

    /**
     * Create widget element
     * @return {HTMLElement} widget element
     */
    async createWidgetElement(type, nonRequesting = false, showOnlyCurrentPage = false, cancellable = false) {
        // The widget on the screen: re-rendered when the page address changes (see spotFixWatchPageChange)
        spotFixActiveWidget = this;
        // Every render (closing the widget too) is counted. A cancellable render (the refresh after the page address
        // has changed, see spotFixRefreshForPage) is dropped after its requests only if a newer render has started
        // meanwhile: it must not undo what the user has done while it was waiting. The newer render then fills
        // the widget, so a dropped render never leaves it half-built.
        this.renderGeneration = (this.renderGeneration || 0) + 1;
        const renderGeneration = this.renderGeneration;
        const isStaleRender = () => cancellable &&
            (renderGeneration !== this.renderGeneration || spotFixActiveWidget !== this);
        const widgetContainer = document.querySelector('.doboard_task_widget') ? document.querySelector('.doboard_task_widget') : document.createElement('div');
        widgetContainer.className = 'doboard_task_widget';

        if(!nonRequesting) {
            widgetContainer.innerHTML = ksesFilter('');
        }
        widgetContainer.removeAttribute('style');

        let templateName = '';
        let tasksFullDetails;

        let templateVariables = {};

        const config = window.SpotfixWidgetConfig;
        const savedVerticalPosition = spotfixStorage.getItem('doboardWidgetPosBottom');
        const savedHorizontalPosition = spotfixStorage.getItem('horizontalPosition');
        const horizontalPosition = savedHorizontalPosition === 'left' || savedHorizontalPosition === 'right'
        ? savedHorizontalPosition
        : config?.horizontalPosition;

        if (horizontalPosition === 'left') {
            widgetContainer.style.left = '15px';
            widgetContainer.classList.add('left_mobile');
        } else {
            widgetContainer.style.right = '50px';
            widgetContainer.classList.remove('left_mobile');
        }

        switch (type) {
        case 'create_issue':
            templateName = 'create_issue';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            templateVariables = {
                selectedText: this.selectedText || spotfixStorage.getItem('spotfix-title-ls') || '',
                currentDomain: document.location.hostname || '',
                descriptionText: this.descriptionText || spotfixStorage.getItem('spotfix-description-ls') || '',
                buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
                iconMaximize: +spotfixStorage.getItem('maximize')
                    ? SpotFixSVGLoader.getAsDataURI('iconMinimize')
                    : SpotFixSVGLoader.getAsDataURI('iconMaximize'),
                iconPublic: SpotFixSVGLoader.getAsDataURI('iconPublic'),
                iconEllipsesMore: SpotFixSVGLoader.getAsDataURI('iconEllipsesMore'),
                iconListMinimalistic: SpotFixSVGLoader.getAsDataURI('iconListMinimalistic'),
                ...this.srcVariables
            };

            const userId = spotfixStorage.getItem('spotfix_user_id') || 0;
            templateVariables.userAvatarLoginBlock = SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark') || '';
            templateVariables.userNameLoginBlock = 'Guest';
            if(userId) {
                const usersList = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                let user = usersList.find((item) => +item?.user_id === +userId);
                // Right after login/registration the per-session DB is still empty: fetch the user
                if (!user && !nonRequesting && spotfixStorage.getItem('spotfix_session_id')) {
                    try {
                        user = await this.requestCurrentUser();
                    } catch (error) {
                        console.warn('SpotFix: failed to load current user:', error?.message);
                    }
                }
                templateVariables.userAvatarLoginBlock = user?.avatar?.s || SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark') || '';
                templateVariables.userNameLoginBlock = user?.name || user?.email || 'Guest';
            }

            storageGetUserIsDefined() && storageSetWidgetIsClosed(false);
            break;
        case 'wrap':
            if (storageGetWidgetIsClosed()) {
                return;
            }
            templateName = 'wrap';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            templateVariables = {position: savedVerticalPosition && /^\d+px$/.test(savedVerticalPosition)
                    ? savedVerticalPosition : !Number.isNaN(Number(config?.verticalPosition))
                    ? `${Number(config?.verticalPosition)}vh` : '0vh', ...this.srcVariables};
            break;
        case 'wrap_review':
            templateName = 'wrap_review';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            templateVariables = {
                iconList: SpotFixSVGLoader.getAsDataURI('iconList'),
                position: savedVerticalPosition && /^\d+px$/.test(savedVerticalPosition)
                    ? savedVerticalPosition : !Number.isNaN(Number(config?.verticalPosition))
                    ? `${Number(config?.verticalPosition)}vh` : '0vh', ...this.srcVariables};
            break;
        case 'all_issues':
            templateName = 'all_issues';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            this.srcVariables.userAvatar = SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark');
            const userIdAI = spotfixStorage.getItem('spotfix_user_id') || 0;
            if(userIdAI) {
                const usersList = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                if (isStaleRender()) {
                    return widgetContainer;
                }
                this.srcVariables.userAvatar = usersList.find(user => +user?.user_id === +userIdAI)?.avatar?.s || SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark') || '';
            }
            templateVariables = {...this.srcVariables};
            break;
        case 'user_menu':
            templateName = 'user_menu';
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            const userMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            templateVariables = {
                spotfixVersion: userMenuVersion ? 'Spotfix version ' + userMenuVersion + '.' : '',
                avatar: SpotFixSVGLoader.getAsDataURI('iconAvatar'),
                iconEye: SpotFixSVGLoader.getAsDataURI('iconEye'),
                iconDoor: SpotFixSVGLoader.getAsDataURI('iconDoor'),
                chevronBackDark: SpotFixSVGLoader.getAsDataURI('chevronBackDark'),
                buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
                userName: 'Guest',
                email: getSpotfixEmail() || '',
                ...this.srcVariables};
            // Show the cached user right away; fresh data from the server re-renders the menu later
            const userMenuUserId = spotfixStorage.getItem('spotfix_user_id');
            if (userMenuUserId && spotfixStorage.getItem('spotfix_session_id')) {
                const cachedUsers = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                const cachedUser = cachedUsers.find((item) => +item?.user_id === +userMenuUserId);
                if (cachedUser) {
                    templateVariables.userName = cachedUser.name || 'Guest';
                    templateVariables.email = cachedUser.email || templateVariables.email;
                    if (cachedUser?.avatar?.s) templateVariables.avatar = cachedUser.avatar.s;
                } else if (!nonRequesting) {
                    // The user is being loaded from user_get: do not flash "Guest" until it comes
                    templateVariables.userName = '';
                }
            }
            break;
        case 'spot_menu':
            templateName = 'spot_menu';
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            const spotMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            templateVariables = {
                spotfixVersion: spotMenuVersion ? 'Spotfix version ' + spotMenuVersion + '.' : '',
                chevronBackDark: SpotFixSVGLoader.getAsDataURI('chevronBackDark'),
                buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
                avatar: SpotFixSVGLoader.getAsDataURI('iconAvatar'),
                taskName: '',
                viewersCount: '',
                viewers: '',
                ...this.srcVariables};
            break;
        case 'concrete_issue':
            templateName = 'concrete_issue';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            // Update the number of tasks
            this.savedIssuesQuantityAll = Array.isArray(this.allTasksData) ? this.allTasksData.length : 0;
            // Calculate the number of issues on the current page
            this.savedIssuesQuantityOnPage = Array.isArray(this.allTasksData)
                ? this.allTasksData.filter(task => {
                    try {
                        const meta = task.taskMeta ? JSON.parse(task.taskMeta) : {};
                        return spotFixIsCurrentPageUrl(meta.pageURL);
                    } catch (e) { return false; }
                }).length
                : 0;

            templateVariables = {
                issueTitle: '...',
                issueComments: [],
                issuesCounter: getIssuesCounterString(this.savedIssuesQuantityOnPage, this.savedIssuesQuantityAll),
                userAvatar: SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark'),
                ...this.srcVariables,
            };
            break;
        default:
            break;
        }
        if(!nonRequesting) {
            widgetContainer.innerHTML = this.loadTemplate(templateName, templateVariables);
            document.body.appendChild(widgetContainer);
            spotFixWidgetContainer = widgetContainer;

            // remove highlights before any screen called
            spotFixRemoveHighlights();
        }
        const container = document.querySelector('.doboard_task_widget-container');
        switch (type) {
        case 'create_issue':
            if(!nonRequesting) {
                document.getElementById('spotfix-widget-create-task-visibility').checked = this.new_task_type === 'PUBLIC';

                if (container && +spotfixStorage.getItem('maximize')) {
                    container.classList.add('doboard_task_widget-container-maximize');
                } else if (container) {
                    container.classList.remove('doboard_task_widget-container-maximize');
                }
                // highlight selected item during task creation
                const selection = window.getSelection();
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');
                const email = getSpotfixEmail();

                if (sessionIdExists && email && !email.includes('spotfix_')) {
                    document.querySelector('.doboard_task_widget-login').classList.add('hidden');
                }

                if(!nonRequesting) {
                    const goToListButton = document.getElementById('openTasksList');
                    if (goToListButton) {
                        goToListButton.addEventListener('click', () => {
                            if (this.type_name !== 'all_issues') this.createWidgetElement('all_issues');
                        });
                    }
                }

                const loggedUserNameBlock = document.querySelector('.doboard_task_widget-logged-user-name');
                if(loggedUserNameBlock) {
                    if(spotfixStorage.getItem('spotfix_session_id') && !(spotfixStorage.getItem('spotfix_email')?.includes('spotfix_'))) {
                        loggedUserNameBlock.style.display = 'flex';
                    } else loggedUserNameBlock.style.display = 'none';
                }

                const requireFullRegistration = spotfixStorage.getItem('spotfix_require_full_registration') === '1';
                const titleContainer = document.getElementById('doboard_task_widget-title')?.closest('.doboard_task_widget-input-container');
                const descriptionContainer = document.getElementById('doboard_task_widget-description-container');
                const requireFullRegistrationMessage = document.getElementById('doboard_task_widget-require_full_registration');
                const submitButtonContainer = document.getElementById('doboard_task_widget-submit_button')?.closest('.doboard_task_widget-field');
                const visibilityToggle = document.querySelector('.doboard_task_widget-visibility-toggle');

                const registerOnlyButton = document.getElementById('doboard_task_widget-register_only_button');

                if (requireFullRegistration && !sessionIdExists) {
                    if (titleContainer) titleContainer.style.display = '';
                    if (descriptionContainer) descriptionContainer.style.display = '';
                    if (submitButtonContainer) submitButtonContainer.style.display = 'none';
                    if (visibilityToggle) visibilityToggle.style.display = 'none';
                    if (requireFullRegistrationMessage) requireFullRegistrationMessage.classList.remove('doboard_task_widget-hidden');
                    const loginSection = document.querySelector('.doboard_task_widget-login');
                    if (loginSection) loginSection.classList.add('active');
                    // Hide login accordion icon when require_full_registration
                    const loginIcon = document.querySelector('.doboard_task_widget-login-icon');
                    if (loginIcon) loginIcon.classList.add('doboard_task_widget-login-icon-hidden');
                    // Show register only button
                    if (registerOnlyButton) registerOnlyButton.classList.remove('doboard_task_widget-hidden');
                } else {
                    if (titleContainer) titleContainer.style.display = '';
                    if (descriptionContainer) descriptionContainer.style.display = '';
                    if (submitButtonContainer) submitButtonContainer.style.display = '';
                    if (visibilityToggle) visibilityToggle.style.display = '';
                    if (requireFullRegistrationMessage) requireFullRegistrationMessage.classList.add('doboard_task_widget-hidden');
                    // Show login accordion icon when not require_full_registration
                    const loginIcon = document.querySelector('.doboard_task_widget-login-icon');
                    if (loginIcon) loginIcon.classList.remove('doboard_task_widget-login-icon-hidden');
                    // Hide register only button
                    if (registerOnlyButton) registerOnlyButton.classList.add('doboard_task_widget-hidden');
                }

                if (
                    selection.type === 'Range'
                ) {
                    const selectedData = spotFixGetSelectedData(selection);
                    if (selectedData) {
                        spotFixScrollToNodePath(selectedData.nodePath);
                        this.positionWidgetContainer();
                    }
                }
                // bind creation events
                this.bindCreateTaskEvents(this);
                this.bindTechDataEvents();
                this.bindShowLoginFormEvents();

                this.fileUploader = new FileUploader(this?.escapeHtml);
                if (this?.fileUploader) {
                    try {
                        this.fileUploader.init();
                    } catch (error) {
                        console.warn('File uploader init error:', error.message);
                    }
                }

                // The automatic screenshot blocks the page while it renders, so it starts after the editor is loaded
                // The form may be closed or replaced while the editor loads: then no screenshot is taken.
                const autoScreenshotUploader = this?.fileUploader;
                const isFormActive = () => !this?.nonRequesting && this?.fileUploader === autoScreenshotUploader &&
                    typeof autoScreenshotUploader?.isAttached === 'function' && autoScreenshotUploader.isAttached();
                const makeAutoScreenshot = () => {
                    if (!isFormActive()) {
                        return;
                    }
                    setTimeout(() => {
                        if (!isFormActive()) {
                            return;
                        }
                        autoScreenshotUploader.makeScreenshot(false).catch((screenshotError) => {
                            console.error('SpotFix: Failed to capture automatic screenshot on open:', screenshotError);
                        });
                    }, 300);
                };

                const savedDescription = spotfixStorage.getItem('spotfix-description-ls') || '';
                const fileUploaderDesc = this.fileUploader;
                const updateSubmitState = (content) => this.updateCreateTaskSubmitState(content);

                updateSubmitState(savedDescription);


                if (window.DescriptionEditorIframe.iframe && !this.nonRequesting) {
                    window.DescriptionEditorIframe.remove();
                }

                if (!this.nonRequesting) {
                    // Create description editor iframe
                    window.DescriptionEditorIframe.create({
                        savedContent: savedDescription,
                        onChange: function(content) {
                            spotfixStorage.setItem('spotfix-description-ls', content);
                            updateSubmitState(content);
                        },
                        onInput: updateSubmitState,
                        handlers: {
                            onAttachmentClick: function() {
                                fileUploaderDesc?.fileInput?.click();
                            },
                            onScreenshotClick: function() {
                                fileUploaderDesc?.makeScreenshot();
                            },
                        },
                    }).catch(function(error) {
                        console.error('Failed to create description editor:', error);
                    }).then(makeAutoScreenshot);
                }

                const spotfix_license_status = spotfixStorage.getItem('spotfix_license_status');
                if(spotfix_license_status && spotfix_license_status !== "ACTIVE") {
                    this.registrationShowMessage('Your license has expired. Please renew it under the organization owner\'s account by navigating to Profile Picture → Company settings', 'error', true);
                    document.querySelector('.doboard_task_widget-visibility-toggle').style.display = 'none';
                    document.querySelector('.doboard_task_widget-logged-user-name').style.display = 'none';
                    document.querySelector('.doboard_task_widget-login').style.display = 'none';
                    document.getElementById('doboard_task_widget-submit_button').style.display = 'none';
                    const description = document.getElementById('doboard_task_widget-description-container');
                    if (description) {
                        description.style.pointerEvents = 'none';
                        description.style.opacity = '0.6';
                    }
                }
            }
            break;
        case 'wrap':
            const wrap = document.querySelector('.doboard_task_widget-wrap');
            if(!nonRequesting && wrap) {
                wrap?.addEventListener('click', async (e) => {
                    if (window.getSelection()?.type === 'Range' && this.selectedData) {
                        spotFixOpenWidget(this.selectedData, 'wrap_review');
                    } else {
                        const widgetElementClasses = e.currentTarget.classList;
                        if (widgetElementClasses && !widgetElementClasses.contains('hidden')) {
                            if (this.type_name !== 'all_issues') await this.createWidgetElement('all_issues');
                        }
                    }
                });
            };
            hideContainersSpinner(false);
            if (wrap && horizontalPosition === 'left') {
                wrap.style.borderTopRightRadius = '4px';
                wrap.style.borderBottomRightRadius = '4px';
            }
            this.getTaskCount().catch((error) => console.error('SpotFix task count error:', error));
            break;
        case 'wrap_review':
            const wrapReview = document.querySelector('#doboard_task_widget_button');
            if(!nonRequesting) {
                wrapReview.addEventListener('click', (e) => {
                    clearTimeout(this.timerToOpenWrap);
                    spotFixOpenWidget(this.selectedData, 'create_issue');
                });
                if (horizontalPosition === 'left') {
                    wrapReview.style.right = '-145px';
                    wrapReview.style.borderTopRightRadius = '4px';
                    wrapReview.style.borderBottomRightRadius = '4px';
                }
                const wrapGoToListButton = document.getElementById('doboard_task_widget_goToListButton');
                if (wrapGoToListButton) {
                    wrapGoToListButton.addEventListener('click', (e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        clearTimeout(this.timerToOpenWrap);
                        if (this.type_name !== 'all_issues') this.createWidgetElement('all_issues');
                    });
                }
            }

            const spotfixWrapedWidget = document.querySelector('.wrap_review');
            if (spotfixWrapedWidget) {
                spotfixWrapedWidget.addEventListener('mouseenter', () => {
                    clearTimeout(this.timerToOpenWrap);
                });
            }
            break;
        case 'all_issues':
            if (this.nonRequesting) {
                hideContainersSpinner();
            } else {
                changeSize(container);
            }
            spotFixRemoveHighlights();

            const nowAI = Date.now();
            const currentSessionIdAI = spotfixStorage.getItem('spotfix_session_id') || '';
            const isSessionStateValidAI = (this.cachedSessionIdAI === currentSessionIdAI);
            const isCacheValid = this.htmlCacheTimestamp && (nowAI - this.htmlCacheTimestamp < 60000) &&
                isSessionStateValidAI && this.cachedPageUrl === spotFixNormalizePageUrl(window.location.href);

            if (isCacheValid && this.cachedHTML && !this.nonRequesting) {
                const issuesContainer = document.querySelector(".doboard_task_widget-all_issues-container");
                if (issuesContainer) {
                    issuesContainer.innerHTML = this.cachedHTML;
                }

                const headerSpan = document.querySelector('.doboard_task_widget-header span');
                if (headerSpan) {
                    headerSpan.innerHTML = ksesFilter('All spots ' + getIssuesCounterString(this.savedIssuesQuantityOnPage, this.savedIssuesQuantityAll));
                }

                const finishedSpotsListHeader = document.getElementById('finishedTasksHeader');
                if (finishedSpotsListHeader?.classList?.contains('expanded')) {
                    spotFixHighlightElements(this.cachedSpotsToBeHighlighted, this);
                } else {
                    spotFixHighlightElements(this.cachedSpotsToBeHighlighted.filter(item => !item.isFixed), this);
                }

                const finishedHeader = document.getElementById('finishedTasksHeader');
                const finishedContainer = document.getElementById('finishedTasksContainer');
                if (finishedHeader && finishedContainer) {
                    finishedHeader.onclick = () => {
                        finishedContainer.classList.toggle('expanded');
                        finishedHeader.classList.toggle('expanded');

                        // The previous highlights are removed first: the same spot must not be wrapped twice
                        spotFixRemoveHighlights();
                        if (finishedContainer.classList.contains('expanded')) {
                            spotFixHighlightElements(this.cachedSpotsToBeHighlighted, this);
                        } else {
                            spotFixHighlightElements(this.cachedSpotsToBeHighlighted.filter(item => !item.isFixed), this);
                        }

                        setTimeout(() => {
                            if (finishedContainer.classList.contains('expanded') && finishedContainer.children.length > 0) {
                                const targetIndex = Math.min(2, finishedContainer.children.length - 1);
                                finishedContainer.children[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                            }
                        }, 350);
                    };
                }

                this.bindIssuesClick();
                hideContainersSpinner(false);
                break;
            }
            // If there is no cache or it has expired, fetch fresh data.
            let issuesQuantityOnPage = 0;
            const sessionId = spotfixStorage.getItem('spotfix_session_id');


            const notificationsRequest = this.nonRequesting ? [] : getNotificationsDoboard(
                this.params.projectToken, sessionId, this.params.accountId, this.params.projectId,
            ).catch((err) => {
                console.error('notification_get error:', err);
                return [];
            });
            const [notifications, allTasksData] = await Promise.all([
                notificationsRequest,
                getAllTasks(this.params, this.nonRequesting),
            ]);
            if (isStaleRender()) {
                return widgetContainer;
            }
            let activeTasks = [];
            let finishedTasks = [];

            this.allTasksData = allTasksData;

            const tasks = this.allTasksData?.length ? this.allTasksData.filter(item => item.task_type !== 'PRIVATE') : [];
            tasksFullDetails = await getTasksFullDetails(this.params, tasks, this.currentActiveTaskId, this.nonRequesting);
            if (isStaleRender()) {
                return widgetContainer;
            }

            let spotsToBeHighlighted = [];
            if (tasks.length > 0) {
                const getTime = (value) => {
                    const time = new Date(value).getTime();
                    return isNaN(time) ? 0 : time;
                };
                const getCreatedTime = (task) => task.taskCreated ? getTime(task.taskCreated) : Infinity;
                const byCreatedDesc = (a, b) => {
                    const aTime = getCreatedTime(a);
                    const bTime = getCreatedTime(b);
                    if (aTime !== bTime) return aTime < bTime ? 1 : -1;
                    return (+b.taskId || 0) - (+a.taskId || 0);
                };
                const sortedTasks = tasks.sort((a, b) => {
                    const aIsHere = spotFixIsCurrentPageUrl(JSON.parse(a.taskMeta)?.pageURL) ? 1 : 0;
                    const bIsHere = spotFixIsCurrentPageUrl(JSON.parse(b.taskMeta)?.pageURL) ? 1 : 0;
                    return (bIsHere - aIsHere) || byCreatedDesc(a, b);
                });

                activeTasks = sortedTasks.filter(task => task.taskStatus !== 'DONE');
                finishedTasks = sortedTasks
                    .filter(task => task.taskStatus === 'DONE')
                    .sort((a, b) => getTime(b.taskLastUpdate) - getTime(a.taskLastUpdate));

                const container = document.querySelector(".doboard_task_widget-all_issues-container");
                if (container) {
                    container.innerHTML = `<div class="doboard_task_widget-all_issues-container-active" style="flex-grow: 1"></div>
<div class="doboard_task_widget_tasks_list" style="min-height: 32px; max-height: 32px">
    <span>doBoard / SpotFix</span>
</div>`;
                }

                const generateTaskHtml = (elTask, isFinishedGroup) => {
                    const taskId = elTask.taskId;
                    const taskTitle = elTask.taskTitle;
                    const taskMetaString = elTask.taskMeta;
                    let taskData = null;

                    if (taskMetaString) {
                        try {
                            taskData = JSON.parse(taskMetaString);
                            taskData.isFixed = elTask.taskStatus === 'DONE';
                            taskData.taskId = elTask.taskId;
                        } catch (error) {
                            taskData = null;
                        }
                    }

                    const currentPageURL = taskData ? taskData?.pageURL : '';
                    let taskNodePath = '';

                    let taskPublicStatusImgSrc = '';
                    let taskPublicStatusHint = 'Task publicity is unknown';
                    if (taskData && taskData.isPublic !== undefined) {
                        if (taskData.isPublic) {
                            taskPublicStatusImgSrc = this.srcVariables.iconSpotPublic;
                            taskPublicStatusHint = 'The task is public';
                        } else {
                            taskPublicStatusImgSrc = this.srcVariables.iconSpotPrivate;
                            taskPublicStatusHint = 'The task is private and visible only for registered DoBoard users';
                        }
                    }

                    if (spotFixIsCurrentPageUrl(currentPageURL)) {
                        issuesQuantityOnPage++;
                        taskNodePath = taskData ? taskData.nodePath : '';
                    }

                    if (!showOnlyCurrentPage || spotFixIsCurrentPageUrl(currentPageURL)) {
                        const taskFullDetails = getTaskFullDetails(tasksFullDetails, taskId);
                        const avatarData = getAvatarData(taskFullDetails);
                        const hasUpdates = !!(notifications?.find(item => +item?.task_id === elTask?.taskId));
                        const isDone = elTask.taskStatus === 'DONE';
                        const meta = JSON.parse(elTask.taskMeta);
                        // Lost when the spot itself is not found, even if its path points to some element
                        const isNoRelevant = spotFixIsSpotLost(meta);
                        const isTaskWithoutReference = !meta?.pageURL;

                        const elementBgCSSClass = isFinishedGroup
                            ? 'doboard_task_widget-task_row-grey'
                            : (isDone ? 'doboard_task_widget-task_row-green' : '');

                        const statusFixedHtml = !isNoRelevant ? (isFinishedGroup || isDone)
                            ? this.loadTemplate('fixedHtml')
                            : '' : '';

                        const amountOfComments = !isNoRelevant ? (isFinishedGroup || isDone)
                                ? ''
                                : `<span style="background-color: ${hasUpdates ? '#F08C43' : '#D6DDE3'}" class="doboard_task_widget-commentsIndicator">${elTask.commentsCount}</span>`
                            : '';

                        const listIssuesTemplateVariables = {
                            taskTitle: taskTitle || '',
                            taskAuthorAvatarImgSrc: taskFullDetails.taskAuthorAvatarImgSrc,
                            taskAuthorName: taskFullDetails.taskAuthorName,
                            taskPublicStatusImgSrc: taskPublicStatusImgSrc,
                            taskPublicStatusHint: taskPublicStatusHint,
                            taskLastMessage: ksesFilter(taskFullDetails.lastMessageText),
                            taskPageUrlFull: isTaskWithoutReference ? 'No link with content' : currentPageURL,
                            taskPageUrlTitle: isTaskWithoutReference ? '' : `The spot is located on this ${currentPageURL}`,
                            iconOfVisibility: elTask.task_type === 'PUBLIC' ? this.srcVariables.iconPublicSmall : this.srcVariables.iconLockSmall,
                            iconLinkChain: isTaskWithoutReference ? SpotFixSVGLoader.getAsDataURI('iconCrossedLinkChain') : this.srcVariables.iconLinkChain,
                            taskFormattedPageUrl: isTaskWithoutReference ? 'No link with content' : spotFixSplitUrl(currentPageURL),
                            taskPageUrl: isTaskWithoutReference ? 'No link with content' : spotfixStorage.getItem('maximize') === '1' ? currentPageURL : spotFixSplitUrl(currentPageURL),
                            taskLastUpdate: formatToDotMonthDate(elTask.taskLastUpdate),
                            nodePath: this.sanitizeNodePath(taskNodePath),
                            taskId: taskId,
                            avatarCSSClass: avatarData.avatarCSSClass,
                            avatarStyle: avatarData.avatarStyle,
                            taskAuthorInitials: avatarData.taskAuthorInitials,
                            initialsClass: avatarData.initialsClass,
                            classUnread: storageProvidedTaskHasUnreadUpdates(taskFullDetails.taskId) ? 'unread' : '',
                            noRelevantHtml: isNoRelevant ? this.loadTemplate('noRelevantHtml') : '',
                            elementBgCSSClass,
                            statusFixedHtml,
                            amountOfComments
                        };

                        if (taskData && this.isSpotHaveToBeHighlighted(taskData)) {
                            spotsToBeHighlighted.push(taskData);
                        }
                        clearTimeout(this.timerToOpenWrap);
                        return this.loadTemplate('list_issues', listIssuesTemplateVariables);
                    }

                    return '';
                };

                let activeTasksHtml = '';
                for (const elTask of activeTasks) {
                    activeTasksHtml += generateTaskHtml(elTask, false);
                }
                const activeTasksContainer = document.querySelector(".doboard_task_widget-all_issues-container-active");

                if (activeTasksHtml && activeTasksContainer) {
                    activeTasksContainer.innerHTML += activeTasksHtml;
                }

                if (finishedTasks.length > 0) {
                    let finishedTasksContent = '';
                    for (const elTask of finishedTasks) {
                        finishedTasksContent += generateTaskHtml(elTask, true);
                    }

                    const finishedSectionHTML = this.loadTemplate('finishedTasksSection', {
                        finishedCount: finishedTasks.length,
                        iconFinishedTitle: this.srcVariables.iconFinishedTitle,
                        finishedTasksContent: finishedTasksContent
                    });

                    if (activeTasksContainer) {
                        activeTasksContainer.insertAdjacentHTML('afterend', finishedSectionHTML);
                    }

                    const finishedHeader = document.getElementById('finishedTasksHeader');
                    const finishedContainer = document.getElementById('finishedTasksContainer');
                    if (finishedHeader && finishedContainer) {
                        finishedHeader.onclick = () => {
                            finishedContainer.classList.toggle('expanded');
                            finishedHeader.classList.toggle('expanded');

                            // The previous highlights are removed first: the same spot must not be wrapped twice
                            spotFixRemoveHighlights();
                            if (finishedContainer.classList.contains('expanded')) {
                                spotFixHighlightElements(spotsToBeHighlighted, this);
                            } else {
                                spotFixHighlightElements(spotsToBeHighlighted.filter(item => !item.isFixed), this);
                            }

                            setTimeout(() => {
                                if (finishedContainer.classList.contains('expanded')) {
                                    const children = finishedContainer.children;
                                    if (children.length > 0) {
                                        const targetIndex = Math.min(2, children.length - 1);
                                        children[targetIndex].scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'nearest',
                                        });
                                    }
                                }
                            }, 350);
                        };
                    }
                }

                this.savedIssuesQuantityOnPage = issuesQuantityOnPage;
                this.savedIssuesQuantityAll = tasks.length;
                const finishedSpotsListHeader = document.getElementById('finishedTasksHeader');
                // The previous highlights are removed first: the same spot must not be wrapped twice
                spotFixRemoveHighlights();
                if (finishedSpotsListHeader?.classList?.contains('expanded')) {
                    spotFixHighlightElements(spotsToBeHighlighted, this);
                } else {
                    spotFixHighlightElements(spotsToBeHighlighted.filter(item => !item.isFixed), this);
                }
                const headerSpan = document.querySelector('.doboard_task_widget-header span');
                if (headerSpan) {
                    headerSpan.innerHTML = ksesFilter('All spots ' + getIssuesCounterString(this.savedIssuesQuantityOnPage, this.savedIssuesQuantityAll));
                }
            }

            if (tasks.length === 0) {
                document.querySelector(".doboard_task_widget-all_issues-container").innerHTML =
                    ksesFilter('<div class="doboard_task_widget-issues_list_empty">The issues list is empty</div>');
            }

            if (activeTasks?.length === 0 && finishedTasks?.length !== 0) {
                const container = document.querySelector(".doboard_task_widget-all_issues-container");
                if (container) {
                    const messageHtml = ksesFilter('<div class="doboard_task_widget-issues_list_empty">You’re also welcome to review spelling, grammar, ' +
                        'or ask a question related to this page. Mark any content on the page or post an <button type="button">open spot</button></div>');
                    container.insertAdjacentHTML('afterbegin', messageHtml);
                }
            }

            // Save the rendered issues list HTML, highlight data, and cache timestamp.
            const finalContainer = document.querySelector(".doboard_task_widget-all_issues-container");
            if (finalContainer) {
                this.cachedHTML = finalContainer.innerHTML;
                this.cachedSpotsToBeHighlighted = spotsToBeHighlighted;
                this.htmlCacheTimestamp = Date.now();
                this.cachedSessionIdAI = spotfixStorage.getItem('spotfix_session_id') || '';
                // The list depends on the page (spots of this page first, counters, "No longer relevant")
                this.cachedPageUrl = spotFixNormalizePageUrl(window.location.href);
            }

            this.bindIssuesClick();
            hideContainersSpinner(false);
            break;
        case 'user_menu':

            setToggleStatus(this);

            // The user is taken from the local DB. If it is not there yet, wait for user_get;
            // otherwise render the cached data now and refresh it from user_get in the background.
            let user = await getUserDetails(this.params, true);
            const userIsCached = !!user?.user_id;
            const canRequestUser = !this.nonRequesting &&
                !!spotfixStorage.getItem('spotfix_session_id') &&
                !!spotfixStorage.getItem('spotfix_user_id');
            if (!userIsCached && canRequestUser) {
                try {
                    user = await this.requestCurrentUser();
                } catch (error) {
                    console.warn('SpotFix: failed to load current user:', error?.message);
                }
            }
            if (!this.nonRequesting) this.refreshReleaseVersionInBackground();
            if (this.socket_type_name !== 'user_menu') {
                return widgetContainer;
            }
            let userMenuSpotfixVersion = '';
            const userMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            userMenuSpotfixVersion = userMenuVersion ? `Spotfix version ${userMenuVersion}.` : '';

            templateVariables.spotfixVersion = userMenuSpotfixVersion || '';

            if(user){
                templateVariables.userName = user.name || templateVariables.userName || 'Guest';
                templateVariables.email = user.email || templateVariables.email || getSpotfixEmail() || '';
                if(user?.avatar?.s) templateVariables.avatar = user?.avatar?.s;
            }
            // The name could be left empty while user_get was loading; if it failed, show Guest
            if (!templateVariables.userName) templateVariables.userName = 'Guest';

            widgetContainer.innerHTML = this.loadTemplate('user_menu', templateVariables);

            if (userIsCached && canRequestUser) this.refreshUserMenuUserInBackground();

            const buttonLeft = document.getElementById('spotfix_widget-task-menu_left');
            const buttonRight = document.getElementById('spotfix_widget-task-menu_right');

            if (horizontalPosition === 'left' && buttonLeft) {
                buttonLeft.style.color = '#2f68b7';
                buttonLeft.style.cursor = 'default';
            } else if(buttonRight) {
                buttonRight.style.color = '#2f68b7';
                buttonRight.style.cursor = 'default';
            }

            buttonLeft?.addEventListener('click', () => {
                spotfixStorage.setItem('horizontalPosition', 'left');
                this.createWidgetElement('user_menu');
            });
            buttonRight?.addEventListener('click', () => {
                spotfixStorage.setItem('horizontalPosition', 'right');
                this.createWidgetElement('user_menu');
            });

            const screenDblckickToggle = document.getElementById('spofix-screen-dblckick-list');
            if (screenDblckickToggle) {
                screenDblckickToggle.checked = !!+spotfixStorage.getItem('spofix-screen-dblckick');
                screenDblckickToggle.addEventListener('change', (el) => {
                    spotfixStorage.setItem('spofix-screen-dblckick', `${+el.target.checked}`)
                });
            }

            document.body.appendChild(widgetContainer);
            setToggleStatus(this);
            checkLogInOutButtonsVisible();
            this.bindShowLoginFormEvents();
            this.bindWidgetInputsInteractive();

            break;
        case 'spot_menu':
            if (!this.spotMenuCache) {
                this.spotMenuCache = {};
            }

            const nowSM = Date.now();
            const currentTaskIdSM = this.currentActiveTaskId;
            const taskCacheSM = this.spotMenuCache[currentTaskIdSM];

            const isCacheValidSM = taskCacheSM && (nowSM - taskCacheSM.timestamp < 60000) && !this.nonRequesting;

            if (isCacheValidSM) {
                widgetContainer.innerHTML = taskCacheSM.widgetHTML;
                if (!document.body.contains(widgetContainer)) {
                    document.body.appendChild(widgetContainer);
                }

                const currentUserId = spotfixStorage.getItem('spotfix_user_id') || 0;
                const unsubscribeElem = document.getElementById('unsubscribe_from_spot');
                const highlightElem = document.getElementById('highlight_the_spot');

                if (unsubscribeElem && taskCacheSM.isViewer) {
                    unsubscribeElem.checked = true;
                }
                if (highlightElem && currentUserId) {
                    const highlightStatuses = JSON.parse(spotfixStorage.getItem('spotfix_highlight_statuses') || '{}');
                    highlightElem.checked = highlightStatuses[currentUserId]?.[currentTaskIdSM] ?? true;
                }
                if (!spotfixStorage.getItem('spotfix_session_id')) {
                    if (unsubscribeElem) unsubscribeElem.disabled = true;
                    if (highlightElem) highlightElem.disabled = true;
                }

                break;
            }

            if (!this.nonRequesting) this.refreshReleaseVersionInBackground();

            let spotfixVersion = '';
            const spotMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            spotfixVersion = spotMenuVersion ? `Spotfix version ${spotMenuVersion}.` : '';
            templateVariables.spotfixVersion = spotfixVersion || '';

            let allTasks = this.allTasksData;

            if (this.nonRequesting) {
                allTasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
                this.allTasksData = allTasks;
            }

            if (this.socket_type_name !== 'spot_menu') {
                return widgetContainer;
            }

            const currentTask = allTasks.find(task => +task.taskId === +this.currentActiveTaskId);

            templateVariables.taskName = currentTask.taskTitle;
            templateVariables.taskType = currentTask.task_type === 'PUBLIC' ? this.srcVariables.iconPublicDark : this.srcVariables.iconLockDark;
            templateVariables.doboardLink = `https://app.doboard.com/${spotfixStorage.getItem('spotfix_company_id')}/task/${currentTask.taskId}?token=${currentTask.taskToken}`;
            templateVariables.doboardLinkShort = `https://app.doboard.com/${spotfixStorage.getItem('spotfix_company_id')}/task/${currentTask.taskId}`;
            templateVariables.spotLink = spotFixGetSpotLink(currentTask);

            const currentUserId = spotfixStorage.getItem('spotfix_user_id') || 0;

            const users = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
            const usersFiltered = users.filter(user => currentTask?.viewers?.includes(user.user_id));

            templateVariables.viewersCount = `${usersFiltered.length || 0} members`;

            if (usersFiltered.length) {
                templateVariables.viewers = usersFiltered.map(user => {
                    return `<div class="spotfix_widget-task-menu_user">
            <span><img alt="" src="${this.escapeHtml(String(user?.avatar?.s || templateVariables.avatar))}" />${this.escapeHtml(spotfixHtmlToText(user.name || 'Anonymous'))}</span><span>${this.escapeHtml(spotfixHtmlToText(user?.position || ''))}</span>
        </div>`
                }).join('');
            }

            if (this.socket_type_name !== 'spot_menu') {
                return widgetContainer;
            }

            widgetContainer.innerHTML = this.loadTemplate('spot_menu', templateVariables);
            document.body.appendChild(widgetContainer);

            const isViewer = currentTask?.viewers?.includes(+currentUserId);
            const unsubscribeElem = document.getElementById('unsubscribe_from_spot');
            const highlightElem = document.getElementById('highlight_the_spot');

            if (isViewer && unsubscribeElem) {
                unsubscribeElem.checked = true;
            }
            if (currentUserId && highlightElem) {
                const highlightStatuses = JSON.parse(spotfixStorage.getItem('spotfix_highlight_statuses') || '{}');
                highlightElem.checked = highlightStatuses[currentUserId]?.[this.currentActiveTaskId] ?? true;
            }
            if (!spotfixStorage.getItem('spotfix_session_id')) {
                if (unsubscribeElem) unsubscribeElem.disabled = true;
                if (highlightElem) highlightElem.disabled = true;
            }

            this.spotMenuCache[currentTaskIdSM] = {
                timestamp: Date.now(),
                widgetHTML: widgetContainer.innerHTML,
                isViewer: isViewer
            };

            break;
        case 'concrete_issue':
            if (this.nonRequesting) {
                hideContainersSpinner();
                this.allTasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
                if (isStaleRender()) {
                    return widgetContainer;
                }
            } else {
                changeSize(container);
            }

            if (!this.concreteIssueCache) {
                this.concreteIssueCache = {};
            }

            const nowCI = Date.now();
            const currentTaskId = this.currentActiveTaskId;
            const taskCache = this.concreteIssueCache[currentTaskId];

            const currentSessionId = spotfixStorage.getItem('spotfix_session_id') || '';
            const isSessionStateValid = taskCache && (taskCache.sessionId === currentSessionId);
            // The cached view depends on the page ("content lost" message, the spot link)
            const isConcreteCacheValid = taskCache && (nowCI - taskCache.timestamp < 15000) && !this.nonRequesting &&
                isSessionStateValid && taskCache.pageUrl === spotFixNormalizePageUrl(window.location.href);

            if (isConcreteCacheValid) {
                widgetContainer.innerHTML = taskCache.widgetHTML;
                if (!document.body.contains(widgetContainer)) {
                    document.body.appendChild(widgetContainer);
                }

                const issuesCommentsContainer = document.querySelector('.doboard_task_widget-concrete_issues-container');
                if (issuesCommentsContainer) {
                    issuesCommentsContainer.innerHTML = taskCache.commentsHTML;
                }

                const issueTitleElement = document.querySelector('.doboard_task_widget-issue-title-text');
                if (issueTitleElement) {
                    issueTitleElement.innerText = spotfixHtmlToText(taskCache.issueTitle);
                    issueTitleElement.title = issueTitleElement.innerText;
                }

                spotFixRemoveHighlights();
                if (taskCache.meta && taskCache.nodePath) {
                    spotFixHighlightElements([{...taskCache.meta, taskId: currentTaskId}], this);
                    // A spot of another page has nothing to scroll to here (its path would point to other content)
                    if (typeof spotFixScrollToNodePath === 'function' && spotFixIsCurrentPageUrl(taskCache.meta.pageURL)) {
                        spotFixScrollToNodePath(taskCache.nodePath, currentTaskId);
                    }
                }

                this.bindImageAttachmentClicks();

                if (window.MessageEditorIframe.iframe) {
                    window.MessageEditorIframe.remove();
                }

                let savedComments = spotfixStorage.getItem('spotfix_comment_draft');
                let savedDraftText = '';
                if (savedComments) {
                    try { savedDraftText = JSON.parse(savedComments)[`${currentTaskId}`] || ''; } catch (err){}
                }

                const mainThis = this;
                window.MessageEditorIframe.create({
                    savedContent: savedDraftText,
                    onReady: function() {
                        const container = document.querySelector('.doboard_task_widget-concrete_issues-container');
                        if (container) {
                            setTimeout(() => { container.scrollTo({top: container.scrollHeight, behavior: 'smooth'}); }, 50);
                        }
                    },
                    handlers: {
                        onChange: function(content) {
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            contentForSaving = contentForSaving ? JSON.parse(contentForSaving) : {};
                            contentForSaving[`${currentTaskId}`] = content;
                            try { spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving)); } catch (err){}
                        },
                        onAttachmentClick: function() { mainThis.fileUploader?.fileInput?.click(); },
                        onScreenshotClick: function() { mainThis.fileUploader?.makeScreenshot(); },
                        onSendComment: function(eventData) {
                            clickHandler(mainThis, null, eventData.content);
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            if (contentForSaving) {
                                contentForSaving = JSON.parse(contentForSaving);
                                delete contentForSaving[`${currentTaskId}`];
                                spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving));
                            }
                        },
                    },
                }).catch(function(error) {
                    console.error('Failed to initialize MessageEditorIframe.', error);
                });

                this.fileUploader.init();
                hideContainersSpinner();
                break;
            }

            if(!this.nonRequesting && this.currentActiveTaskId) {
                updateNotificationsDoboard(this.currentActiveTaskId, this.params.projectToken, this.params.accountId)
                    .catch((error) => console.error('SpotFix notifications update error:', error));
            }

            const userId = spotfixStorage.getItem('spotfix_user_id') || 0;
            if(userId) {
                const usersList = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                templateVariables.userAvatar = usersList.find(user => +user?.user_id === +userId)?.avatar?.s || templateVariables.userAvatar;
            }
            tasksFullDetails = await getTasksFullDetails(this.params, this.allTasksData, this.currentActiveTaskId, this.nonRequesting);
            const taskDetails = await getTaskFullDetails(tasksFullDetails, this.currentActiveTaskId, this.nonRequesting);
            if (isStaleRender()) {
                return widgetContainer;
            }

            const taskName = taskDetails.task_type === 'PRIVATE' ? '' : tasksFullDetails.taskName || taskDetails?.issueTitle;

            const issueTitleElement = document.querySelector('.doboard_task_widget-issue-title-text');
            if (issueTitleElement) {
                issueTitleElement.innerText = spotfixHtmlToText(taskName || '');
                issueTitleElement.title = issueTitleElement.innerText;
            }

            templateVariables.issueTitle = taskName;
            templateVariables.issueComments = taskDetails?.issueComments;
            templateVariables.amountOfComments = taskDetails.task_type === 'PRIVATE' ? '' : `${taskDetails?.issueComments.length || 0} messages`;

            let nodePath = null;
            const currentTaskData = this.allTasksData.find((element) => String(element.taskId) === String(taskDetails.taskId));
            let meta = null;

            if (currentTaskData && currentTaskData.taskMeta) {
                try {
                    meta = JSON.parse(currentTaskData.taskMeta);
                    nodePath = meta.nodePath || null;
                } catch (e) { nodePath = null; meta = null; }
            }

            templateVariables.taskPageUrl = meta?.pageURL;
            templateVariables.taskFormattedPageUrl = '';
            let taskFormattedPageUrl = '';

            const issueLinkElement = document.getElementById('spotfix_doboard_task_widget_url');
            const isPageUrlString = typeof meta?.pageURL === 'string';

            if (isPageUrlString) {
                taskFormattedPageUrl = meta.pageURL.replace(window.location.origin, '');
                taskFormattedPageUrl = taskFormattedPageUrl.length < 2
                    ? meta.pageURL.replace(/^https?:\/\//, '')
                    : taskFormattedPageUrl;
            }

            if (meta && (isPageUrlString || issueLinkElement)) {
                if (spotFixIsSpotLost(meta)) {
                    templateVariables.taskFormattedPageUrl = `<span>The link to the content has been lost because the content was changed, deleted, or moved to another URL.</span>`;
                } else if (meta?.pageURL) {
                    const safeUrl = this.escapeHtml(getSafeUrl(meta.pageURL));
                    const safeText = this.escapeHtml(taskFormattedPageUrl);
                    templateVariables.taskFormattedPageUrl = `<a rel="nofollow" style="word-break: break-all" href="${safeUrl}">${safeText}</a>`;
                } else {
                    templateVariables.taskFormattedPageUrl = `<span>This spot does not have a link to the page.</span>`;
                }
            }

            templateVariables.contenerClasess = +spotfixStorage.getItem('maximize')
                ? 'doboard_task_widget-container-maximize doboard_task_widget-container' : 'doboard_task_widget-container'
            if (this.nonRequesting) {
                const containerEl = document.getElementById('doboard_task_widget_concrete-container');
                if (containerEl) {
                    containerEl.className = templateVariables.contenerClasess;
                }
            }
            if (!this.nonRequesting) {
                widgetContainer.innerHTML = this.loadTemplate('concrete_issue', templateVariables);
                document.body.appendChild(widgetContainer);
            }

            spotFixRemoveHighlights();

            if (meta && nodePath) {
                spotFixHighlightElements([{...meta, taskId: currentTaskData.taskId}], this);
                // A spot of another page has nothing to scroll to here (its path would point to other content)
                if (typeof spotFixScrollToNodePath === 'function' && spotFixIsCurrentPageUrl(meta.pageURL)) {
                    spotFixScrollToNodePath(nodePath, currentTaskData.taskId);
                }
            }

            const issuesCommentsContainer = document.querySelector('.doboard_task_widget-concrete_issues-container');
            if (!issuesCommentsContainer) return;

            let dayMessagesData = [];
            const initIssuerID = spotfixStorage.getItem('spotfix_user_id');
            let userIsIssuer = false;
            if ( taskDetails.issueComments.length > 0 ) {
                storageRemoveUnreadUpdateForTaskID(taskDetails.taskId);
                issuesCommentsContainer.innerHTML = ksesFilter('');
                for (const comment of taskDetails.issueComments) {
                    userIsIssuer = Number(initIssuerID) === Number(comment.commentUserId);
                    const avatarData = getAvatarData({
                        taskAuthorAvatarImgSrc: comment.commentAuthorAvatarSrc,
                        taskAuthorName: comment.commentAuthorName,
                    });
                    let attachmentsHTML = '';
                    if (comment.commentAttachments && comment.commentAttachments.length > 0) {
                        for (const att of comment.commentAttachments) {
                            const attFilename = att.filename || att.URL?.split('/').pop() || 'File';
                            const attUrl = att.URL || '#';
                            const attThumbnailUrl = att.URL_thumbnail || att.URL || '#';
                            const attIcon = SpotFixSVGLoader.getAttachmentIcon(attFilename, attUrl, attThumbnailUrl);
                            const attIsImage = this.isImageFile(attFilename);
                            const attIsText = this.isTextFile(attFilename);
                            let attClass = '';
                            if (attIsImage) {
                                attClass = 'image-attachment';
                            } else if (attIsText) {
                                attClass = 'text-attachment';
                            }
                            attachmentsHTML += this.loadTemplate('concrete_issue_attachment', {
                                attachmentUrl: attUrl,
                                attachmentFilename: attFilename,
                                attachmentIcon: attIcon,
                                attachmentClass: attClass,
                                attachmentIsImage: attIsImage ? 'true' : 'false',
                            });
                        }
                    }

                    // Technical data is kept in the comment text but not shown
                    const commentBody = spotfixHideTechDataInHtml(comment.commentBody);
                    if (!attachmentsHTML && spotfixIsOnlyHiddenContent(commentBody)) {
                        continue;
                    }

                    const baseCommentUrl = spotFixGetTaskBaseUrl(currentTaskData?.taskMeta);
                    const commentTaskId = currentTaskData?.taskId ?? taskDetails?.taskId;
                    const commentLink = `${baseCommentUrl}#spotfix_comment_${commentTaskId}_${comment?.commentId}`;

                    const commentData = {
                        commentAuthorName: comment.commentAuthorName,
                        commentBody: commentBody,
                        commentDate: comment.commentDate,
                        commentTime: comment.commentTime,
                        commentId: `spotfix_comment_${comment?.commentId}`,
                        commentLink: commentLink || '',
                        commentAttachments: attachmentsHTML,
                        issueTitle: templateVariables.issueTitle,
                        avatarCSSClass: avatarData.avatarCSSClass,
                        avatarStyle: avatarData.avatarStyle,
                        taskAuthorInitials: avatarData.taskAuthorInitials,
                        initialsClass: avatarData.initialsClass,
                        issueMessageClassOwner: userIsIssuer ? 'owner' : 'guest',
                    };
                    if (dayMessagesData[comment.commentDate] === undefined) {
                        dayMessagesData[comment.commentDate] = [];
                        dayMessagesData[comment.commentDate].push(commentData);
                    } else {
                        dayMessagesData[comment.commentDate].push(commentData);
                    }
                }
                let daysWrapperHTML = '';

                for (const day in dayMessagesData) {
                    let currentDayMessages = dayMessagesData[day];
                    let dayMessagesWrapperHTML = '';
                    currentDayMessages.sort((a, b) => a.commentTime.localeCompare(b.commentTime));
                    for (const messageId in currentDayMessages) {
                        let currentMessageTemplateVariables = currentDayMessages[messageId];
                        dayMessagesWrapperHTML += this.loadTemplate('concrete_issue_messages', currentMessageTemplateVariables);
                    }
                    daysWrapperHTML += this.loadTemplate('concrete_issue_day_content',
                        {
                            dayContentMonthDay: day,
                            dayContentMessages: dayMessagesWrapperHTML,
                            statusFixedHtml: tasksFullDetails?.taskStatus !== 'DONE' ? '' : this.loadTemplate('fixedTaskHtml')
                        },
                    );
                }

                if (!this.nonRequesting) {
                    issuesCommentsContainer.innerHTML = daysWrapperHTML;
                } else {
                    if (issuesCommentsContainer.innerHTML !== daysWrapperHTML) {
                        issuesCommentsContainer.innerHTML = daysWrapperHTML;
                    }
                }

                this.bindImageAttachmentClicks();

            } else {
                issuesCommentsContainer.innerHTML = ksesFilter('No comments');
            }
            if(taskDetails.task_type === 'PRIVATE'){
                issuesCommentsContainer.innerHTML = `<span style="text-align: center">
            This Spot is not available for public viewing. To share it publicly, enable public access in doBoard.com → 
            Project → Board → Task Settings. Once enabled, the Spot will be accessible to anyone on the Internet.</span>`
            }

            const mainThis = this;
            const fileUploader = this.fileUploader;

            if (window.MessageEditorIframe.iframe && !this.nonRequesting) {
                window.MessageEditorIframe.remove();
            }
            if(!this.nonRequesting) {
                const draftKey =  mainThis.currentActiveTaskId ;
                let savedComments = spotfixStorage.getItem('spotfix_comment_draft')
                let savedDraftText = '';
                if (savedComments) {
                    try {
                        savedDraftText = JSON.parse(savedComments)[`${mainThis.currentActiveTaskId}`] || '';
                    } catch (err){}
                }

                window.MessageEditorIframe.create({
                    savedContent: savedDraftText,
                    onReady: function() {
                        if (!mainThis.nonRequesting) {
                            const container = document.querySelector('.doboard_task_widget-concrete_issues-container');
                            if (container) {
                                setTimeout(() => {
                                    if (+taskDetails.taskId === +mainThis.currentActiveTaskId && mainThis.currentActiveCommentId){
                                        const targetComment = document.getElementById(`spotfix_comment_${mainThis.currentActiveCommentId}`);
                                        if (targetComment) {
                                            targetComment.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                        }
                                    } else {
                                        const scrollPosition = container.scrollHeight;
                                        container.scrollTo({top: scrollPosition, behavior: 'smooth'});
                                    }
                                }, 50);
                            }
                        }
                    },
                    handlers: {
                        onChange: function(content) {
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            contentForSaving = contentForSaving ? JSON.parse(contentForSaving) : {};
                            contentForSaving[`${mainThis.currentActiveTaskId}`] = content;
                            try {
                                spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving));
                            } catch (err){}
                        },
                        onAttachmentClick: function() { fileUploader?.fileInput?.click(); },
                        onScreenshotClick: function() { fileUploader?.makeScreenshot(); },
                        onSendComment: function(eventData) {
                            clickHandler(mainThis, null, eventData.content);
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            if (contentForSaving) {
                                contentForSaving = JSON.parse(contentForSaving);
                                delete contentForSaving[`${mainThis.currentActiveTaskId}`];
                                spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving));
                            }
                        },
                    },
                }).catch(function(error) {console.error('Failed to create message editor:', error);});
            }
            if(this.nonRequesting) {
                const container = document.querySelector('.doboard_task_widget-concrete_issues-container');
                if (container) {
                    setTimeout(() => {
                        container.scrollTo({top: container.scrollHeight, behavior: 'smooth'});
                    }, 50);
                }
            }

            hideContainersSpinner();
            if(taskDetails.task_type !== 'PRIVATE') this.fileUploader.init();

            if (taskDetails.task_type === 'PRIVATE') {
                const openSpotMenuButton = document.getElementById('openSpotMenuButton');
                if(openSpotMenuButton) openSpotMenuButton.style.display = 'none';
                const messageContainer = document.getElementById('spotfix_widget_task_send_message_container');
                if (messageContainer) {
                    messageContainer.style.pointerEvents = 'none';
                    messageContainer.style.opacity = '0.6';
                }
            }

            this.concreteIssueCache[currentTaskId] = {
                timestamp: Date.now(),
                widgetHTML: widgetContainer.innerHTML,
                commentsHTML: issuesCommentsContainer ? issuesCommentsContainer.innerHTML : '',
                issueTitle: templateVariables.issueTitle,
                meta: meta,
                nodePath: nodePath,
                sessionId: spotfixStorage.getItem('spotfix_session_id') || '',
                pageUrl: spotFixNormalizePageUrl(window.location.href),
            };

            const spotfix_license_status = spotfixStorage.getItem('spotfix_license_status');
            const messageContainer = document.getElementById('spotfix_widget_task_send_message_container');
            if(spotfix_license_status && spotfix_license_status !== "ACTIVE") {
                this.registrationShowMessage('Your license has expired. Please renew it under the organization owner\'s account by navigating to Profile Picture → Company settings', 'error', true);
                if(messageContainer) messageContainer.style.display = 'none';
            }

        async function clickHandler(mainThis, editor, contentFromIframe)  {
            const sendButton = document.querySelector('.doboard_task_widget-send_message_button');
            const sendMessageContainer = sendButton?.closest('.doboard_task_widget-send_message');
            const input = sendMessageContainer?.querySelector('.doboard_task_widget-send_message_input');

            let commentText;
            if (contentFromIframe) {
                commentText = contentFromIframe.trim();
            } else if (editor) {
                commentText = editor?.getContent({ format: 'html' })?.trim();
            }

            if (!mainThis?.fileUploader?.hasFiles() && !commentText) return;

            if(input) input.disabled = true;
            if(sendButton) sendButton.disabled = true;

            let newCommentResponse = null;

            try {
                newCommentResponse = await addTaskComment(mainThis.params, mainThis.currentActiveTaskId,
                    commentText ? commentText : mainThis?.fileUploader?.hasFiles() ? ' ' : null);
                if(input) input.value = '';

                if (mainThis.concreteIssueCache) {
                    delete mainThis.concreteIssueCache[mainThis.currentActiveTaskId];
                }

                if(wsSpotfix.isActive()){
                    await mainThis.createWidgetElement('concrete_issue', true);
                    window.MessageEditorIframe.setContent('');
                    const filesContainer = document.getElementById('doboard_task_widget__file-upload__wrapper');
                    if(filesContainer) filesContainer.style.display = 'none';
                } else {
                    await mainThis.createWidgetElement('concrete_issue');
                }
                hideContainersSpinner(false);
            } catch (err) {
                alert('Error when adding a comment: ' + err?.message);
            }

            if (mainThis && mainThis?.fileUploader?.hasFiles() && newCommentResponse !== null && newCommentResponse?.hasOwnProperty('commentId')) {
                const sessionId = spotfixStorage.getItem('spotfix_session_id');
                const attachmentsSendResult = await mainThis?.fileUploader?.sendAttachmentsForComment(mainThis?.params, sessionId, newCommentResponse?.commentId);
            }

            if(input) input.disabled = false;
        };

            break;

        default:
            break;
        }

        if(!nonRequesting) {
            const backToAllIssuesController = document.querySelector('.doboard_task_widget_return_to_all');
            const widgetClass = this;
            if (backToAllIssuesController) {
                backToAllIssuesController.addEventListener('click', function(e, self = widgetClass) {
                    self.createWidgetElement('all_issues');
                });
            }
        }

        const paperclipController = document.querySelector('.doboard_task_widget-send_message_paperclip');
        if ( paperclipController ) {
            this.fileUploader.bindPaperClipAction(paperclipController);
        }

        let destroyWidget;

        if (this.type_name === 'wrap' || this.type_name === 'wrap_review') {
            destroyWidget = initSpotfixWidget({horizontalPosition});
        }

        document.querySelector('.doboard_task_widget-close_btn')?.addEventListener('click', (e) => {
            const widgetContainer = e.target.closest('.doboard_task_widget-container');
            if (widgetContainer && widgetContainer.querySelector('.doboard_task_widget-create_issue')) {
                // If it Create issue interface - do not close widget
                storageSetWidgetIsClosed(false);
            }
            if(destroyWidget) destroyWidget();
            this.hide();
        }) || '';

        const openUserMenuButton = document.querySelector('#openUserMenuButton');
        if (openUserMenuButton) {
            openUserMenuButton.onclick = () => this.createWidgetElement('user_menu');
        }
        const openSpotMenuButton = document.querySelector('#openSpotMenuButton');
        if (openSpotMenuButton) {
            openSpotMenuButton.onclick = () => this.createWidgetElement('spot_menu');
        }
        document.querySelector('#unsubscribe_from_spot')?.addEventListener('change', () => {
            const currentUserId = +spotfixStorage.getItem('spotfix_user_id');

            if (!currentUserId) return;

            const task = this.allTasksData.find(task => +task.taskId === +this.currentActiveTaskId);
            const viewers = task?.viewers || [];

            let newViewers;

            if (viewers.includes(currentUserId)) {
                newViewers = viewers.filter(item => +item !== currentUserId);
            } else {
                newViewers = [...viewers, currentUserId];
            }

            const filteredUsersIds = newViewers.join(',');

            updateViewersDoboard(
                filteredUsersIds,
                this.currentActiveTaskId,
                this.params.projectToken,
                this.params.accountId
            ).then(() => {
                setTimeout(() => {
                    this.createWidgetElement(this.socket_type_name, true);
                }, 500);
            });
        }) || '';

        document.querySelector('#highlight_the_spot')?.addEventListener('change', (e) => {
            const currentUserId = spotfixStorage.getItem('spotfix_user_id');
            if (!currentUserId) return;

            const highlightStatuses = JSON.parse(
                spotfixStorage.getItem('spotfix_highlight_statuses') || '{}'
            );

            if (!highlightStatuses[currentUserId]) {
                highlightStatuses[currentUserId] = {};
            }

            highlightStatuses[currentUserId][this.currentActiveTaskId] = e.target.checked;

            spotfixStorage.setItem(
                'spotfix_highlight_statuses',
                JSON.stringify(highlightStatuses)
            );
        });

        document.getElementById('spotfix-widget-create-task-visibility')?.addEventListener('change', () => {
            this.new_task_type = this.new_task_type === 'PUBLIC' ? 'REGULAR' : 'PUBLIC';
        }) || '';

        document.querySelector('#doboard_task_widget-user_menu-logout_button')?.addEventListener('click', () => {
            logoutUserDoboard(this.params.projectToken);
        }) || '';

        if(!nonRequesting) {
            document.getElementById('addNewTaskButton')?.addEventListener('click', async () => {
                if (this.type_name !== 'create_issue') await this.createWidgetElement('create_issue');
            }) || '';
        }

        const maximizeButton = document.getElementById('maximizeWidgetContainer');
        if (maximizeButton) maximizeButton.onclick = () => {
            const container = document.querySelector('.doboard_task_widget-container');
            if (!container) return;
            const authInputsContainer = document.querySelector('.doboard_task_widget-auth-inputs-container');

            const isMaximized = container.classList.contains('doboard_task_widget-container-maximize');

            if (isMaximized) {
                spotfixStorage.setItem('maximize', '0');
                container.classList.remove('doboard_task_widget-container-maximize');
                document.querySelector('#maximizeWidgetContainer img').src = SpotFixSVGLoader.getAsDataURI('iconMaximize');

                if (authInputsContainer) authInputsContainer.classList?.remove('doboard_task_widget-auth-inputs-container-maximized');

                if (this.type_name === 'all_issues') {
                    document
                        .querySelectorAll('.spotfix_widget_task_url-full')
                        .forEach(el => (el.style.display = 'none'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url')
                        .forEach(el => (el.style.display = 'none'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url-short')
                        .forEach(el => (el.style.display = 'inline'));
                }
            } else {
                spotfixStorage.setItem('maximize', '1');
                container.classList.add('doboard_task_widget-container-maximize');

                document.querySelector('#maximizeWidgetContainer img').src = SpotFixSVGLoader.getAsDataURI('iconMinimize');

                if (authInputsContainer) authInputsContainer.classList?.add('doboard_task_widget-auth-inputs-container-maximized');

                if (this.type_name === 'all_issues') {
                    document
                        .querySelectorAll('.spotfix_widget_task_url-full')
                        .forEach(el => (el.style.display = 'inline'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url-short')
                        .forEach(el => (el.style.display = 'none'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url')
                        .forEach(el => (el.style.display = 'none'));
                }

            }
        };


        document.querySelector('#doboard_task_widget-user_menu-signlog_button')?.addEventListener('click', () => {
            const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
            if(loginContainer) loginContainer.style.display = 'block';
        }) || '';

        const backButton = document.querySelector('#spotfix_back_button');
        if (backButton) {
            backButton.onclick = async () => {
                await this.createWidgetElement(this.type_name);
                this.bindWidgetInputsInteractive();
            };
        }

        wsSpotfix.onMessage(() => {
            this.createWidgetElement(this.socket_type_name, true)
        });

        // Customising accordion dropdown
        const accordionController = document.querySelector('.doboard_task_widget-login span');
        if ( accordionController ) {
            const context = this;
            accordionController.addEventListener('click', function() {
                const loginSection = this.closest('.doboard_task_widget-login');
                const requireFullRegistration = spotfixStorage.getItem('spotfix_require_full_registration') === '1';
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');

                if (requireFullRegistration && !sessionIdExists) {
                    loginSection.classList.add('active');
                } else {
                    loginSection.classList.toggle('active');
                }

                // Scroll
                context.positionWidgetContainer();
                setTimeout(() => {
                    if( +spotfixStorage.getItem('maximize') ) {
                        document.querySelector('.doboard_task_widget-auth-inputs-container')
                            .classList.add('doboard_task_widget-auth-inputs-container-maximized');
                    } else {
                        document.querySelector('.doboard_task_widget-auth-inputs-container')
                            .classList.remove('doboard_task_widget-auth-inputs-container-maximized');
                    }

                    const contentContainer = document.querySelector('.doboard_task_widget-content');
                    contentContainer.scrollTo({
                        top: contentContainer.scrollHeight,
                        behavior: 'smooth'
                    });
                }, 0);
            });
        }

        if(!nonRequesting) {
            document.querySelector('.doboard_task_widget-issues_list_empty button')?.addEventListener('click', () => {
                if (this.type_name !== 'create_issue') this.createWidgetElement('create_issue');
            });
        }

        document.getElementById('doboard_task_widget-title')?.addEventListener('change', (e) => {
            spotfixStorage.setItem('spotfix-title-ls', e.target.value);
            if (e.target.value.length < 1) {
                document.querySelector('.spotfix_placeholder_title').style.display = 'block';
            }
        });

        return widgetContainer;
    }



    bindIssuesClick() {
        document.querySelectorAll('.issue-item').forEach(item => {
            item.addEventListener('click', async (event) => {
                const titleEl = event.target.closest('.doboard_task_widget-task_title');

                if (!titleEl || !item.contains(titleEl)) {
                    return;
                }

                let nodePath = null;
                try {
                    nodePath = JSON.parse(item.getAttribute('data-node-path'));
                } catch (error) {
                    nodePath = null;
                }

                // The spot may have moved on the page: its highlight (found by the task) is preferred to the path
                spotFixScrollToNodePath(nodePath, item.getAttribute('data-task-id'));

                this.currentActiveTaskId = item.getAttribute('data-task-id');
                await this.showOneTask();
            });
        });
    }


    /**
     * Show one task
     *
     * @return {Promise<void>}
     *
     */
    async showOneTask() {
        await this.createWidgetElement('concrete_issue');
        const taskHighlightData = this.getTaskHighlightData(this.currentActiveTaskId)

        if (taskHighlightData) {
            spotFixRemoveHighlights();
            spotFixHighlightElements([{...taskHighlightData, taskId: this.currentActiveTaskId}], this);
            this.positionWidgetContainer();
        }

        hideContainersSpinner(false);
    }

    /**
     * Load the template
     *
     * @param templateName
     * @param variables
     * @return {string}
     * @ToDo have to refactor templates loaded method: need to be templates included into the bundle
     *
     */
    loadTemplate(templateName, variables = {}) {
        const rawTemplate = SpotFixTemplatesLoader.getTemplateCode(templateName);
        let template = rawTemplate;

        for (const [key, value] of Object.entries(variables)) {
            const placeholder = `{{${key}}}`;
            let replacement;

            // 1) For attributes we MUST use escapeHtml!
            // 2) Only for HTML inserts we must clean data by ksesFilter
            // Check if placeholder is used in an attribute context
            if (this.isPlaceholderInAttribute(templateName, rawTemplate, placeholder)) {
                // For attributes, use escapeHtml to prevent XSS
                replacement = this.escapeHtml(String(value));
            } else if (SPOTFIX_TEMPLATE_TEXT_VARS.includes(key)) {
                // Plain text written by users (titles, names): never markup
                replacement = this.escapeHtml(spotfixHtmlToText(value));
            } else if (!String(value).includes('<')) {
                replacement = String(value);
            } else {
                // For HTML content, use ksesFilter to sanitize HTML
                replacement = ksesFilter(String(value), {template: templateName, imgFilter: true});
            }

            // A function keeps "$'" and "$`" in the value from pulling parts of the template into it
            template = template.replaceAll(placeholder, () => replacement);
        }

        return ksesFilter(template, {template: templateName});
    }

    /**
     * Check if a placeholder is used inside an HTML attribute.
     * @param {string} templateName - The template name, used as the cache key
     * @param {string} template - The template string
     * @param {string} placeholder - The placeholder to check (e.g., "{{key}}")
     * @return {boolean} - True if placeholder is in an attribute context
     */
    isPlaceholderInAttribute(templateName, template, placeholder) {
        const cacheKey = templateName + '|' + placeholder;
        if (!this.placeholderInAttributeCache.has(cacheKey)) {
            this.placeholderInAttributeCache.set(cacheKey, this.checkPlaceholderInAttribute(template, placeholder));
        }
        return this.placeholderInAttributeCache.get(cacheKey);
    }

    /**
     * Check if a placeholder is used inside an HTML attribute (without caching)
     * @param {string} template - The template string
     * @param {string} placeholder - The placeholder to check (e.g., "{{key}}")
     * @return {boolean} - True if placeholder is in an attribute context
     */
    checkPlaceholderInAttribute(template, placeholder) {
        // Escape special regex characters in placeholder
        const escapedPlaceholder = placeholder.replace(/[{}]/g, '\\$&');

        // Pattern to match attribute="..." or attribute='...' containing the placeholder
        // This regex looks for: word characters (attribute name) = " or ' followed by content including the placeholder
        // Matches patterns like: src="{{key}}", class="{{key}}", style="{{key}}", etc.
        const attributePattern = new RegExp(
            `[\\w-]+\\s*=\\s*["'][^"']*${escapedPlaceholder}[^"']*["']`,
            'g'
        );

        // Check if placeholder appears in any attribute context
        // If it does, we'll use escapeHtml for all occurrences (safer approach)
        return attributePattern.test(template);
    }

    escapeHtml = (unsafe) => {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };

    async getTaskCount() {
        if (!spotfixStorage.getItem('spotfix_session_id')) {
            return {};
        }

        const projectToken = this.params.projectToken;
        const sessionId = spotfixStorage.getItem('spotfix_session_id');

        const tasksCountLS = spotfixStorage.getItem('spotfix_tasks_count');

        let tasksCount;
        let tasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);

        if (!this.nonRequesting && !tasks.length && !wsSpotfix.isActive()) {
            await getTasksDoboard(projectToken, sessionId, this.params.accountId, this.params.projectId);
            tasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
        }

        storageSaveTasksCount(tasks);
        const filteredTasks = tasks.filter(task => {
            return task.taskMeta && task.taskStatus === 'ACTIVE';
        });
        tasksCount = filteredTasks.length;

        let notificationsCount = 0;

        if(!this.nonRequesting) {
            const activeTasksIds = filteredTasks.map(item => item.taskId);
            notificationsCount = await getNotificationsDoboard(this.params.projectToken, sessionId, this.params.accountId, this.params.projectId);
            notificationsCount = [...new Map(notificationsCount.map((item) => [item.task_id, item])).values()];
            notificationsCount = notificationsCount.filter((item) => activeTasksIds.includes(item.task_id)).length;
            spotfixStorage.setItem('spotfix-tasks-notifications-count', `${notificationsCount}`);
        } else {
            notificationsCount = spotfixStorage.getItem('spotfix-tasks-notifications-count');
        }

        const taskCountElement = document.getElementById('doboard_task_widget-task_count');
        if ( taskCountElement && +notificationsCount ) {
            taskCountElement.innerText = ksesFilter(notificationsCount);
            taskCountElement.classList.remove('hidden');
            if (spotfixStorage.getItem('horizontalPosition') === 'left' || window.SpotfixWidgetConfig?.horizontalPosition === 'left') taskCountElement.style.left = '10px';
        }
    }

    /**
     * Bind events to the widget
     */
    /*bindEvents() {
        this.submitButton.addEventListener('click', () => this.submitTask());
    }*/

    /**
     * Submit the task
     */
    async submitTask(taskDetails) {
        if (!spotfixStorage.getItem('spotfix_session_id')) {
            await registerUser(taskDetails)(this.registrationShowMessage);
            if ( taskDetails.userPassword && ! spotfixStorage.getItem('spotfix_session_id') ) {
                await loginUser(taskDetails)(this.registrationShowMessage);
                checkLogInOutButtonsVisible();
            }
            if ( spotfixStorage.getItem('spotfix_session_id') ) {
                this.setUserMenuData();
            }
        }

        const sessionId = spotfixStorage.getItem('spotfix_session_id');

        if ( ! sessionId ) {
            // @ToDo move this return in register block code
            return {needToLogin: true};
        }
        return await handleCreateTask(sessionId, taskDetails);
    }

    /**
     * Hide the widget
     */
    hide() {
        spotFixRemoveHighlights();
        this.createWidgetElement('wrap');
    }

    wrapElementWithSpotfixHighlight(element) {
        const newElement = element.cloneNode();
        const wrapper = document.createElement('span');
        wrapper.className = 'doboard_task_widget-text_selection image-highlight';

        element.insertAdjacentElement('beforebegin', wrapper);
        wrapper.appendChild(newElement);

        return wrapper;
    }

    /**
     * Get task spot data for highlighting.
     * @param {string|int} taskIdToSearch
     * @returns {object|null}
     */
    getTaskHighlightData(taskIdToSearch) {
        const currentTaskData = this.allTasksData.find((element) => element.taskId.toString() === taskIdToSearch.toString());
        if (currentTaskData && currentTaskData.taskMeta !== undefined) {
            let currentTaskSpotData = null;
            try {
                currentTaskSpotData = JSON.parse(currentTaskData.taskMeta);
            } catch (error) {
                currentTaskSpotData = null;
            }
            if (currentTaskSpotData !== null && typeof currentTaskSpotData === 'object') {
                return currentTaskSpotData;
            }
        }
        return null;
    }

    bindWidgetInputsInteractive() {
        // Customising placeholders
        const inputs = document.querySelectorAll('.doboard_task_widget-field');
        inputs.forEach(input => {
            if (input.value) {
                input.classList.add('has-value');
            }

            input.addEventListener('input', () => {
                if (input.value) {
                    input.classList.add('has-value');
                } else {
                    input.classList.remove('has-value');
                }
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.classList.remove('has-value');
                }
            });
        });

        window.addEventListener('scroll', this.handleScroll.bind(this));
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    registrationShowMessage(messageText, type = 'error', noTitle) {
        const titleSpan = document.getElementById('doboard_task_widget-error_message-header');
        const messageDiv = document.getElementById('doboard_task_widget-error_message');
        const messageWrap = document.querySelector('.doboard_task_widget-message-wrapper');

        if (typeof messageText === 'string' && messageDiv !== null && messageWrap !== null) {
            messageDiv.innerText = ksesFilter(messageText);
            messageWrap.classList.remove('hidden');
            messageDiv.classList.remove('doboard_task_widget-notice_message', 'doboard_task_widget-error_message');
            if (type === 'notice') {
                titleSpan.innerText = ksesFilter('');
                messageWrap.classList.add('doboard_task_widget-notice_message');
                messageDiv.style.color = '#2a5db0';
            } else {
                if(!noTitle) {
                    titleSpan.innerText = ksesFilter('Registration error');
                }
                messageWrap.classList.add('doboard_task_widget-error_message');
                messageDiv.style.color = 'red';
            }
        }
    }

    positionWidgetContainer() {
        const selection = document.querySelector('.doboard_task_widget-text_selection');
        const widget = document.querySelector('.doboard_task_widget')
        const widgetCreateIssue = document.querySelector('.doboard_task_widget-content.doboard_task_widget-create_issue')
        const widgetConcreteIssue = document.querySelector('.doboard_task_widget-concrete_issues-container')
        if ( ! ( ( widgetCreateIssue || widgetConcreteIssue ) && selection ) ) {
            // Skip if the widget is closed or highlight not exist
            return;
        }

        const scrollY = window.scrollY;
        const viewportHeight = window.innerHeight;

        const selectionAbsoluteTop = selection.getBoundingClientRect().top + scrollY;

        const widgetHeight = widget.offsetHeight;

        let top;

        // Check selection position
        if (selectionAbsoluteTop - scrollY < 0) {
            // 1) The selection is above the viewport - stuck the widget on the top
            top = 10;
        } else if (selectionAbsoluteTop - scrollY > viewportHeight) {
            // 2) The selection is below the viewport - stuck the widget on the bottom
            top = viewportHeight - widgetHeight - 10;
        } else {
            // 3) The selection is on viewport - the widget aligned against the selection
            top = selectionAbsoluteTop - scrollY
            if ( selectionAbsoluteTop - scrollY > viewportHeight - widgetHeight ) {
                // 3.1) The selection is on viewport but is below than widget height - stuck the widget on the bottom
                top = viewportHeight - widgetHeight - 10;
            }
        }

        if(widget) {
            widget.style.top = `${top}px`;
            widget.style.bottom = 'auto';
        }
    }

    handleScroll() {
        clearTimeout(this.scrollTimeout);
        this.scrollTimeout = setTimeout(() => {
            this.positionWidgetContainer();
        }, 10);
    }

    handleResize() {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.positionWidgetContainer();
        }, 100);
    }

    /**
     * Check nodePath, selectedData against page source and return is the provided nodePath is correct and can be highlighted
     * @param taskData
     * @return {boolean}
     */
    isSpotHaveToBeHighlighted(taskData) {
        return true;
    }

    sanitizeNodePath(nodePath) {
        let str = Array.isArray(nodePath) ? JSON.stringify(nodePath) : String(nodePath);
        // Allow only digits, commas, spaces, and square brackets
        if (/^[\[\]0-9,\s]*$/.test(str)) {
            return str;
        }
        return '';
    }

    /**
     * Check if file is an image based on extension
     * @param {string} filename - The filename to check
     * @return {boolean}
     */
    isImageFile(filename) {
        if (!filename) return false;
        const ext = filename.split('.').pop().toLowerCase();
        const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg', 'ico'];
        return imageExtensions.includes(ext);
    }

    isTextFile(filename) {
        if (!filename) return false;
        const ext = filename.split('.').pop().toLowerCase();
        const textExtensions = [
            'js', 'ts', 'json', 'json5', 'yaml', 'yml', 'xml', 'md', 'toml',
            'csv', 'html', 'css', 'scss', 'less', 'hbs', 'twig', 'php', 'py',
            'java', 'c', 'cpp', 'cs', 'rb', 'rs', 'swift', 'kt', 'pl', 'r',
            'lua', 'dockerfile', 'nginx', 'ini', 'bat', 'ps1', 'makefile',
            'diff', 'tex', 'log', 'txt'
        ];
        return textExtensions.includes(ext);
    }

    getAceMode(filename) {
        if (!filename) return 'text';
        const ext = filename.split('.').pop().toLowerCase();
        switch (ext) {
        case 'js': return 'javascript';
        case 'ts': return 'typescript';
        case 'yaml': case 'yml': return 'yaml';
        case 'md': return 'markdown';
        case 'c': case 'cpp': return 'c_cpp';
        case 'cs': return 'csharp';
        case 'rb': return 'ruby';
        case 'rs': return 'rust';
        case 'kt': return 'kotlin';
        case 'pl': return 'perl';
        case 'bat': return 'batchfile';
        case 'ps1': return 'powershell';
        case 'tex': return 'latex';
        case 'log': case 'txt': return 'text';
        default: return ext;
        }
    }

    async loadAceEditor() {
        if (window.ace) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/ace/1.32.3/ace.js";
            script.onload = () => {
                window.ace.config.set('basePath', 'https://cdnjs.cloudflare.com/ajax/libs/ace/1.32.3/');
                resolve();
            };
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    async showTextLightbox(fileUrl, fileName = 'file.txt') {
        this.hideImageLightbox();

        let fileContent = "Loading...";
        try {
            const response = await fetch(fileUrl);
            if (response.ok) {
                fileContent = await response.text();
            } else {
                fileContent = "Failed to load file.";
            }
        } catch (e) {
            fileContent = "Error fetching file.";
        }

        const closeIconSrc = this.srcVariables.buttonCloseScreen;

        const lightboxHTML = `
            <div id="doboard_task_widget-lightbox" class="doboard_task_widget-lightbox-text active">
                <div class="doboard_task_widget-lightbox-text-overlay"></div>
                
                <div class="doboard_task_widget-lightbox-text-wrapper">
                    <button class="doboard_task_widget-lightbox-text-close">
                        <img src="${closeIconSrc}" alt="Close" />
                    </button>
                    
                    <div class="doboard_task_widget-lightbox-text-content">
                        <div class="doboard_task_widget-lightbox-text-header">
                            ${this.escapeHtml(fileName)}
                        </div>
                        
                        <div id="ace-editor-container" class="doboard_task_widget-lightbox-text-editor"></div>
                    </div>
                </div>
            </div>
        `;

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = lightboxHTML;
        const lightbox = tempDiv.firstElementChild;
        document.body.appendChild(lightbox);

        const closeBtn = lightbox.querySelector('.doboard_task_widget-lightbox-text-close');
        const overlay = lightbox.querySelector('.doboard_task_widget-lightbox-text-overlay');

        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeHandler();
            }
        };
        const closeHandler = () => {
            this.hideImageLightbox();
            document.removeEventListener('keydown', escHandler);
        };
        if (closeBtn) {
            closeBtn.addEventListener('click', closeHandler);
        }
        if (overlay) {
            overlay.addEventListener('click', closeHandler);
        }
        document.addEventListener('keydown', escHandler);

        await this.loadAceEditor();

        if (window.ace) {
            const editor = window.ace.edit("ace-editor-container");
            editor.setTheme("ace/theme/github");
            const mode = this.getAceMode(fileName);
            editor.session.setMode("ace/mode/" + mode);
            editor.setValue(fileContent, -1);
            editor.setReadOnly(true);
            editor.setShowPrintMargin(false);
        } else {
            const container = document.getElementById('ace-editor-container');
            container.style.overflow = 'auto';
            container.style.padding = '16px';
            container.style.fontFamily = 'monospace';
            container.style.whiteSpace = 'pre-wrap';
            container.innerText = fileContent;
        }
    }

    /**
     * Show image in lightbox
     * @param {string} imageUrl - The image URL to show
     * @param {string} imageAlt - The image alt text
     */
    showImageLightbox(imageUrl, imageAlt = '') {
        // Remove existing lightbox if any
        this.hideImageLightbox();

        // Create lightbox
        const lightboxHTML = this.loadTemplate('imageLightbox', {
            imageUrl: imageUrl,
            imageAlt: imageAlt || 'Image',
            buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen')
        });

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = lightboxHTML;
        const lightbox = tempDiv.firstElementChild;

        document.body.appendChild(lightbox);

        // Force reflow then add active class for animation
        lightbox.offsetHeight;
        lightbox.classList.add('active');

        // Bind close events
        const closeBtn = lightbox.querySelector('.doboard_task_widget-lightbox-close');
        const overlay = lightbox.querySelector('.doboard_task_widget-lightbox-overlay');

        const closeHandler = () => this.hideImageLightbox();

        if (closeBtn) closeBtn.addEventListener('click', closeHandler);
        if (overlay) overlay.addEventListener('click', closeHandler);

        // Close on Escape key
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                this.hideImageLightbox();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }

    /**
     * Hide image lightbox
     */
    hideImageLightbox() {
        const lightbox = document.getElementById('doboard_task_widget-lightbox');
        if (lightbox) {
            lightbox.classList.remove('active');
            setTimeout(() => {
                lightbox.remove();
            }, 300);
        }
    }

    /**
     * Bind click events to attachments - images show lightbox, other files download
     */
    bindImageAttachmentClicks() {
        const allAttachments = document.querySelectorAll('.doboard_task_widget-attachment_item');
        allAttachments.forEach(item => {
            const newItem = item.cloneNode(true);
            item.parentNode.replaceChild(newItem, item);

            newItem.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const fileUrl = newItem.getAttribute('data-attachment-url');
                const fileName = newItem.querySelector('.doboard_task_widget-attachment_filename')?.textContent || 'file';

                const isImage = newItem.classList.contains('image-attachment');
                const isText = newItem.classList.contains('text-attachment');

                if (isImage && fileUrl) {
                    this.showImageLightbox(fileUrl, fileName);
                } else if (isText && fileUrl) {
                    this.showTextLightbox(fileUrl, fileName);
                } else if (fileUrl) {
                    this.downloadFile(fileUrl, fileName);
                }
            });
        });
    }

    /**
     * Download a file
     * @param {string} fileUrl - The file URL to download
     * @param {string} fileName - The file name
     */
    downloadFile(fileUrl, fileName) {
        // Only http(s) and similar URLs: a "javascript:" URL would run on link.click()
        const safeUrl = getSafeUrl(fileUrl);
        if (safeUrl === '#') {
            return;
        }
        const link = document.createElement('a');
        link.href = safeUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    /**
     * Request the release version without blocking rendering, then update the menu footer if it is shown
     */
    refreshReleaseVersionInBackground() {
        getReleaseVersion().then(() => {
            const version = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            document.querySelectorAll('.doboard_task_widget-menu-version').forEach((element) => {
                element.textContent = version ? `Spotfix version ${version}.` : '';
            });
        }).catch(() => {});
    }

    /**
     * Request the current user from user_get. Callers that come at the same time share one request.
     * @return {Promise<Object|undefined>} user record, saved to the local DB as well
     */
    requestCurrentUser() {
        if (!spotfixCurrentUserRequest) {
            spotfixCurrentUserRequest = getUserDetails(this.params)
                .then((user) => {
                    if (user?.user_id) spotfixCurrentUserReceivedAt = Date.now();
                    return user;
                })
                .finally(() => {
                    spotfixCurrentUserRequest = null;
                });
        }
        return spotfixCurrentUserRequest;
    }

    /**
     * Request the current user from user_get without blocking rendering,
     * then update the user menu header if it is still shown for the same user
     */
    refreshUserMenuUserInBackground() {
        // The user has just been received (e.g. right after login): the cached data is fresh
        if (Date.now() - spotfixCurrentUserReceivedAt < SPOTFIX_CURRENT_USER_FRESH_TIME) return;

        const userId = spotfixStorage.getItem('spotfix_user_id');
        this.requestCurrentUser().then((user) => {
            if (!user?.user_id || spotfixStorage.getItem('spotfix_user_id') !== userId) return;
            this.updateUserMenuHeader(user);
        }).catch((error) => {
            console.warn('SpotFix: failed to refresh current user:', error?.message);
        });
    }

    /**
     * Put fresh user data from user_get into the user menu header, if the menu is shown.
     * A field the user does not have is shown as the placeholder, the same as on the first render.
     * @param {Object} user user record from user_get
     */
    updateUserMenuHeader(user) {
        const header = document.querySelector('.doboard_task_widget-user_menu-header');
        if (!header) return;

        const nameElement = header.querySelector('#spotfix_user-menu_name');
        const emailElement = header.querySelector('#spotfix_user-menu_email');
        const avatarElement = header.querySelector('.doboard_task_widget-user_menu-header-avatar');

        if (nameElement) nameElement.textContent = user.name || 'Guest';
        if (emailElement) emailElement.textContent = user.email || getSpotfixEmail() || '';
        if (avatarElement) {
            const avatar = user?.avatar?.s || SpotFixSVGLoader.getAsDataURI('iconAvatar');
            if (avatarElement.getAttribute('src') !== avatar) avatarElement.src = avatar;
        }
    }

    /**
     * Load the current user after login/registration (it fills the local DB) and show it in the user menu.
     * If the request fails, the menu keeps what it already shows.
     */
    async setUserMenuData() {
        if (!spotfixStorage.getItem('spotfix_session_id')) return;

        const userId = spotfixStorage.getItem('spotfix_user_id');
        let user = null;
        try {
            user = await this.requestCurrentUser();
        } catch (error) {
            console.warn('SpotFix: failed to load current user:', error?.message);
        }
        if (!user?.user_id || spotfixStorage.getItem('spotfix_user_id') !== userId) return;
        this.updateUserMenuHeader(user);
    }
}
