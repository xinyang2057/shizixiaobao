/**
 * Main Entry Point
 * Initializes the Children's Literacy Newsletter Generator
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize application
    initApp();
});

/**
 * Initialize the application
 */
function initApp() {
    console.log('📚 儿童识字小报生成器 - Initializing...');

    try {
        // Load saved options
        if (uiManager.loadOptions) {
            uiManager.loadOptions();
        }

        // Verify vocabulary database is loaded
        if (typeof VOCABULARY_DATABASE !== 'undefined') {
            console.log(`✅ 词汇库已加载，包含 ${Object.keys(VOCABULARY_DATABASE).length} 个场景`);
        } else {
            console.warn('⚠️ 词汇库未正确加载');
        }

        // Verify synonym map
        if (typeof SYNONYM_MAP !== 'undefined') {
            console.log(`✅ 同义词映射已加载，包含 ${Object.keys(SYNONYM_MAP).length} 个映射`);
        }

        // Show welcome notification after a short delay
        setTimeout(() => {
            showWelcomeMessage();
        }, 500);

        // Handle page visibility changes
        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Handle before unload
        window.addEventListener('beforeunload', handleBeforeUnload);

        console.log('✅ 应用初始化完成');

        // Debug: Export to window for console access
        if (typeof window !== 'undefined') {
            window.DEBUG = {
                vocabularyManager,
                promptGenerator,
                apiClient,
                taskManager,
                uiManager,
                getAvailableScenes,
                validateInput,
                generatePrompt
            };

            console.log('💡 调试信息可通过 window.DEBUG 访问');
        }

    } catch (error) {
        console.error('❌ 应用初始化失败:', error);
        showInitError(error);
    }
}

/**
 * Show welcome message
 */
function showWelcomeMessage() {
    // Only show if this is a new session (no API key saved)
    const hasSavedKey = localStorage.getItem('nano_banana_api_key');
    if (!hasSavedKey) {
        uiManager.showNotification(
            '欢迎使用',
            '请输入 API Key 开始生成识字小报',
            'info',
            6000
        );
    }
}

/**
 * Handle page visibility change
 */
function handleVisibilityChange() {
    if (document.hidden) {
        // Page is hidden - you could pause polling here if needed
        console.log('页面已隐藏');
    } else {
        // Page is visible - resume if needed
        console.log('页面已显示');
        // Check if there's an incomplete task
        if (taskManager && taskManager.resumeTask) {
            const resumed = taskManager.resumeTask();
            if (resumed) {
                uiManager.showNotification('继续任务', '检测到未完成的任务', 'info');
            }
        }
    }
}

/**
 * Handle before unload event
 */
function handleBeforeUnload(event) {
    // Warn if there's an active task
    if (taskManager && taskManager.hasActiveTask && taskManager.hasActiveTask()) {
        const message = '有一个任务正在进行中，确定要离开吗？';
        event.returnValue = message;
        return message;
    }
}

/**
 * Show initialization error
 * @param {Error} error - Error object
 */
function showInitError(error) {
    const errorElement = document.createElement('div');
    errorElement.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
        text-align: center;
    `;

    errorElement.innerHTML = `
        <h2 style="color: #ff6b6b; margin-bottom: 16px;">应用初始化失败</h2>
        <p style="margin-bottom: 24px; max-width: 500px;">${error.message || '未知错误'}</p>
        <button onclick="location.reload()" style="
            padding: 12px 24px;
            background: #4A90E2;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 16px;
        ">刷新页面</button>
    `;

    document.body.appendChild(errorElement);
}

/**
 * Utility: Get scene suggestions from vocabulary manager
 * (Exposing for potential future use)
 */
function getAvailableScenes() {
    return vocabularyManager ? vocabularyManager.getAllScenes() : [];
}

/**
 * Utility: Validate scene and title
 * (Exposing for potential future use)
 */
function validateInput(scene, title) {
    return promptGenerator ? promptGenerator.validate(scene, title) : { isValid: false, errors: ['验证功能未初始化'] };
}

/**
 * Utility: Generate prompt
 * (Exposing for potential future use)
 */
function generatePrompt(scene, title) {
    return promptGenerator ? promptGenerator.generatePrompt(scene, title) : null;
}

/**
 * Debug: Export to window for console access
 */
if (typeof window !== 'undefined') {
    window.DEBUG = {
        vocabularyManager,
        promptGenerator,
        apiClient,
        taskManager,
        uiManager,
        getAvailableScenes,
        validateInput,
        generatePrompt
    };

    console.log('💡 调试信息可通过 window.DEBUG 访问');
}
