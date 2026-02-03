/**
 * UI Manager Module
 * Handles all UI interactions and updates
 */

class UIManager {
    constructor() {
        console.log('[UIManager] Constructor called, DOM ready:', document.readyState);

        // DOM Elements
        this.elements = this.getDOMElements();

        console.log('[UIManager] Elements:', this.elements);

        // State
        this.currentScene = '';
        this.isGenerating = false;
        this.currentTaskId = null;

        // Initialize
        this.init();
    }

    /**
     * Get all DOM elements
     * @returns {Object} DOM elements
     */
    getDOMElements() {
        return {
            // API Key
            apiKeyInput: document.getElementById('apiKey'),
            toggleApiKeyBtn: document.getElementById('toggleApiKey'),

            // Scene
            sceneInput: document.getElementById('scene'),
            sceneSuggestions: document.getElementById('sceneSuggestions'),

            // Title
            titleInput: document.getElementById('title'),

            // Options
            aspectRatioSelect: document.getElementById('aspectRatio'),
            resolutionSelect: document.getElementById('resolution'),
            outputFormatSelect: document.getElementById('outputFormat'),

            // Actions
            generateBtn: document.getElementById('generateBtn'),
            downloadBtn: document.getElementById('downloadBtn'),
            regenerateBtn: document.getElementById('regenerateBtn'),
            retryBtn: document.getElementById('retryBtn'),

            // Progress
            progressSection: document.getElementById('progressSection'),
            progressBar: document.getElementById('progressBar'),
            progressStatus: document.getElementById('progressStatus'),
            progressPercent: document.getElementById('progressPercent'),
            progressHint: document.getElementById('progressHint'),

            // Result
            resultSection: document.getElementById('resultSection'),
            resultImage: document.getElementById('resultImage'),

            // Error
            errorSection: document.getElementById('errorSection'),
            errorMessage: document.getElementById('errorMessage'),

            // Notifications
            notifications: document.getElementById('notifications')
        };
    }

    /**
     * Initialize UI Manager
     */
    init() {
        console.log('[UIManager] init() called');
        this.setupEventListeners();
        this.loadSavedApiKey();
        this.loadInitialSuggestions();
        this.resumeTaskIfNeeded();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // API Key toggle visibility
        this.elements.toggleApiKeyBtn.addEventListener('click', () => {
            this.toggleApiKeyVisibility();
        });

        // API Key save on blur
        this.elements.apiKeyInput.addEventListener('blur', () => {
            this.saveApiKey();
        });

        // Scene input handling
        this.elements.sceneInput.addEventListener('input', (e) => {
            this.handleSceneInput(e.target.value);
        });

        this.elements.sceneInput.addEventListener('focus', () => {
            this.showSceneSuggestions();
        });

        this.elements.sceneInput.addEventListener('blur', (e) => {
            // Delay to allow click on suggestion
            setTimeout(() => {
                this.hideSceneSuggestions();
            }, 200);
        });

        // Title input
        this.elements.titleInput.addEventListener('input', () => {
            this.updateGenerateButton();
        });

        // Generate button
        console.log('[UIManager] Setting up generateBtn listener, element:', this.elements.generateBtn);
        if (this.elements.generateBtn) {
            this.elements.generateBtn.addEventListener('click', () => {
                console.log('[UIManager] generateBtn clicked!');
                this.handleGenerate();
            });
        } else {
            console.error('[UIManager] generateBtn element not found!');
        }

        // Download button
        this.elements.downloadBtn.addEventListener('click', () => {
            this.handleDownload();
        });

        // Regenerate button
        this.elements.regenerateBtn.addEventListener('click', () => {
            this.resetAndGenerate();
        });

        // Retry button
        this.elements.retryBtn.addEventListener('click', () => {
            this.handleGenerate();
        });

        // Option changes - save to localStorage
        this.elements.aspectRatioSelect.addEventListener('change', () => {
            this.saveOptions();
        });

        this.elements.resolutionSelect.addEventListener('change', () => {
            this.saveOptions();
        });

        this.elements.outputFormatSelect.addEventListener('change', () => {
            this.saveOptions();
        });
    }

    /**
     * Load saved API key
     */
    loadSavedApiKey() {
        const savedKey = localStorage.getItem('nano_banana_api_key');
        if (savedKey) {
            this.elements.apiKeyInput.value = savedKey;
            this.updateGenerateButton();
        }
    }

    /**
     * Save API key
     */
    saveApiKey() {
        const key = this.elements.apiKeyInput.value.trim();
        apiClient.saveApiKey(key);
        this.updateGenerateButton();
    }

    /**
     * Toggle API key visibility
     */
    toggleApiKeyVisibility() {
        const input = this.elements.apiKeyInput;
        const btn = this.elements.toggleApiKeyBtn;

        if (input.type === 'password') {
            input.type = 'text';
            btn.textContent = '🙈';
        } else {
            input.type = 'password';
            btn.textContent = '👁️';
        }
    }

    /**
     * Handle scene input
     * @param {string} value - Input value
     */
    handleSceneInput(value) {
        this.currentScene = value.trim();
        this.updateSceneSuggestions(value);
        this.updateGenerateButton();
    }

    /**
     * Update scene suggestions
     * @param {string} partial - Partial input
     */
    updateSceneSuggestions(partial) {
        const suggestions = vocabularyManager.getSceneSuggestions(partial);
        this.renderSceneSuggestions(suggestions);
    }

    /**
     * Render scene suggestions
     * @param {Array} suggestions - Array of scene names
     */
    renderSceneSuggestions(suggestions) {
        const container = this.elements.sceneSuggestions;

        if (suggestions.length === 0) {
            container.innerHTML = '';
            container.classList.remove('show');
            return;
        }

        container.innerHTML = suggestions.map(scene => {
            const isSynonym = scene.includes('(原:');
            const displayName = isSynonym ? scene.split('(原:')[0].trim() : scene;
            return `
                <div class="suggestion-item" data-scene="${scene}">
                    <span>${displayName}</span>
                    ${isSynonym ? `<span class="suggestion-category">同义词</span>` : ''}
                </div>
            `;
        }).join('');

        container.classList.add('show');

        // Add click handlers
        container.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                const scene = item.dataset.scene;
                this.elements.sceneInput.value = scene;
                this.currentScene = scene;
                this.hideSceneSuggestions();
                this.updateGenerateButton();
                this.elements.titleInput.focus();
            });
        });
    }

    /**
     * Show scene suggestions
     */
    showSceneSuggestions() {
        const value = this.elements.sceneInput.value.trim();
        if (value.length > 0) {
            this.updateSceneSuggestions(value);
        } else {
            // Show default suggestions
            this.renderSceneSuggestions(vocabularyManager.getAllScenes().slice(0, 5));
        }
    }

    /**
     * Hide scene suggestions
     */
    hideSceneSuggestions() {
        this.elements.sceneSuggestions.classList.remove('show');
    }

    /**
     * Load initial scene suggestions
     */
    loadInitialSuggestions() {
        const scenes = vocabularyManager.getAllScenes().slice(0, 5);
        this.renderSceneSuggestions(scenes);
    }

    /**
     * Update generate button state
     */
    updateGenerateButton() {
        const hasApiKey = this.elements.apiKeyInput.value.trim().length > 0;
        const hasScene = this.currentScene.length > 0;
        const hasTitle = this.elements.titleInput.value.trim().length > 0;

        const canGenerate = hasApiKey && hasScene && hasTitle && !this.isGenerating;

        this.elements.generateBtn.disabled = !canGenerate;
    }

    /**
     * Load saved options
     */
    loadOptions() {
        const options = localStorage.getItem('generation_options');
        if (options) {
            try {
                const parsed = JSON.parse(options);
                if (parsed.aspectRatio) this.elements.aspectRatioSelect.value = parsed.aspectRatio;
                if (parsed.resolution) this.elements.resolutionSelect.value = parsed.resolution;
                if (parsed.outputFormat) this.elements.outputFormatSelect.value = parsed.outputFormat;
            } catch (error) {
                console.error('Failed to load options:', error);
            }
        }
    }

    /**
     * Save options to localStorage
     */
    saveOptions() {
        const options = {
            aspectRatio: this.elements.aspectRatioSelect.value,
            resolution: this.elements.resolutionSelect.value,
            outputFormat: this.elements.outputFormatSelect.value
        };
        localStorage.setItem('generation_options', JSON.stringify(options));
    }

    /**
     * Handle generate button click
     */
    async handleGenerate() {
        console.log('[UIManager] handleGenerate() called');
        console.log('[UIManager] currentScene:', this.currentScene);
        console.log('[UIManager] titleInput value:', this.elements.titleInput?.value);
        console.log('[UIManager] apiKeyInput value:', this.elements.apiKeyInput?.value);

        const scene = this.currentScene;
        const title = this.elements.titleInput.value.trim();
        const apiKey = this.elements.apiKeyInput.value.trim();

        // Validate inputs
        const validation = promptGenerator.validate(scene, title);
        if (!validation.isValid) {
            this.showNotification('输入验证失败', validation.errors.join(', '), 'error');
            return;
        }

        if (!apiKey) {
            this.showNotification('API Key 未设置', '请输入有效的 API Key', 'error');
            return;
        }

        try {
            this.startGenerating();

            // Generate prompt
            const prompt = promptGenerator.generatePrompt(scene, title);

            // Get options
            const options = {
                aspectRatio: this.elements.aspectRatioSelect.value,
                resolution: this.elements.resolutionSelect.value,
                outputFormat: this.elements.outputFormatSelect.value,
                scene,
                title
            };

            // Set up task manager callbacks
            taskManager.setCallbacks({
                onCreate: (data) => this.handleTaskCreate(data),
                onProgress: (data) => this.handleTaskProgress(data),
                onComplete: (data) => this.handleTaskComplete(data),
                onError: (data) => this.handleTaskError(data)
            });

            // Create task
            await taskManager.createTask(prompt, options);

        } catch (error) {
            this.handleGenerationError(error);
        }
    }

    /**
     * Start generating state
     */
    startGenerating() {
        this.isGenerating = true;
        this.elements.generateBtn.classList.add('loading');
        this.elements.generateBtn.disabled = true;

        // Hide previous results/errors
        this.elements.resultSection.classList.add('hidden');
        this.elements.errorSection.classList.add('hidden');

        // Show progress section
        this.elements.progressSection.classList.remove('hidden');

        // Reset progress
        this.updateProgress(0, '正在准备...', '正在生成提示词...');
    }

    /**
     * Handle task creation
     * @param {Object} data - Task creation data
     */
    handleTaskCreate(data) {
        this.currentTaskId = data.taskId;
        this.updateProgress(5, data.message, '任务创建成功，正在生成图片...');
    }

    /**
     * Handle task progress
     * @param {Object} data - Task progress data
     */
    handleTaskProgress(data) {
        const statusMessages = {
            'waiting': '正在生成中...',
            'processing': '正在处理中...'
        };

        const status = statusMessages[data.status] || '正在处理中...';
        const hint = this.getProgressHint(data.progress);

        this.updateProgress(data.progress, status, hint);
    }

    /**
     * Get progress hint message
     * @param {number} progress - Progress percentage
     * @returns {string} Hint message
     */
    getProgressHint(progress) {
        if (progress < 20) {
            return '正在调用 AI 模型...';
        } else if (progress < 40) {
            return '正在分析场景和词汇...';
        } else if (progress < 60) {
            return '正在生成插画...';
        } else if (progress < 80) {
            return '正在添加识字标签...';
        } else {
            return '即将完成...';
        }
    }

    /**
     * Handle task completion
     * @param {Object} data - Task completion data
     */
    handleTaskComplete(data) {
        this.endGenerating();

        // Hide progress
        this.elements.progressSection.classList.add('hidden');

        // Show result
        if (data.primaryUrl) {
            this.showResult(data.primaryUrl);
            this.showNotification('生成成功', '识字小报已生成完成！', 'success');
        } else {
            this.showError('生成完成但未获取到图片');
        }

        // Save to history
        taskManager.saveToHistory(data);
    }

    /**
     * Handle task error
     * @param {Object} data - Error data
     */
    handleTaskError(data) {
        this.endGenerating();

        // Hide progress
        this.elements.progressSection.classList.add('hidden');

        // Show error
        const errorMsg = data.error?.message || data.message || '生成失败，请重试';
        this.showError(errorMsg);
    }

    /**
     * Handle generation error
     * @param {Error} error - Error object
     */
    handleGenerationError(error) {
        this.endGenerating();
        this.elements.progressSection.classList.add('hidden');

        const errorMsg = error.message || '生成失败，请检查输入并重试';
        this.showError(errorMsg);
        this.showNotification('生成失败', errorMsg, 'error');
    }

    /**
     * End generating state
     */
    endGenerating() {
        this.isGenerating = false;
        this.elements.generateBtn.classList.remove('loading');
        this.updateGenerateButton();
    }

    /**
     * Update progress display
     * @param {number} percent - Progress percentage
     * @param {string} status - Status text
     * @param {string} hint - Hint text
     */
    updateProgress(percent, status, hint) {
        this.elements.progressBar.style.width = `${percent}%`;
        this.elements.progressStatus.textContent = status;
        this.elements.progressPercent.textContent = `${percent}%`;
        this.elements.progressHint.textContent = hint;
    }

    /**
     * Show result
     * @param {string} imageUrl - Image URL
     */
    showResult(imageUrl) {
        this.elements.resultImage.src = imageUrl;
        this.elements.resultSection.classList.remove('hidden');

        // Store URL for download
        this.currentImageUrl = imageUrl;
    }

    /**
     * Show error
     * @param {string} message - Error message
     */
    showError(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorSection.classList.remove('hidden');
    }

    /**
     * Handle download
     */
    async handleDownload() {
        if (!this.currentImageUrl) return;

        try {
            const extension = this.elements.outputFormatSelect.value;
            const filename = `识字小报_${this.currentScene}_${Date.now()}.${extension}`;

            await apiClient.downloadImage(this.currentImageUrl, filename);
            this.showNotification('下载成功', '图片已保存到本地', 'success');
        } catch (error) {
            console.error('[UIManager] Download error:', error);
            // Check if it's a CORS fallback scenario
            if (error.message && error.message.includes('在新标签页打开')) {
                this.showNotification('下载提示', '因跨域限制，图片已在新标签页打开', 'info', 8000);
            } else {
                this.showNotification('下载失败', error.message, 'error');
            }
        }
    }

    /**
     * Reset and regenerate
     */
    resetAndGenerate() {
        this.elements.resultSection.classList.add('hidden');
        this.elements.errorSection.classList.add('hidden');
        this.handleGenerate();
    }

    /**
     * Resume task if exists
     */
    resumeTaskIfNeeded() {
        if (taskManager.resumeTask()) {
            taskManager.setCallbacks({
                onCreate: (data) => this.handleTaskCreate(data),
                onProgress: (data) => this.handleTaskProgress(data),
                onComplete: (data) => this.handleTaskComplete(data),
                onError: (data) => this.handleTaskError(data)
            });

            this.showNotification('继续任务', '检测到未完成的任务，正在继续...', 'info');
        }
    }

    /**
     * Show notification
     * @param {string} title - Notification title
     * @param {string} message - Notification message
     * @param {string} type - Notification type: success, error, warning, info
     * @param {number} duration - Duration in ms, 0 for no auto-dismiss
     */
    showNotification(title, message, type = 'info', duration = 4000) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;

        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        notification.innerHTML = `
            <div class="notification-icon">${icons[type] || icons.info}</div>
            <div class="notification-content">
                <div class="notification-title">${title}</div>
                <div class="notification-message">${message}</div>
            </div>
        `;

        this.elements.notifications.appendChild(notification);

        // Auto dismiss after duration
        if (duration > 0) {
            setTimeout(() => {
                notification.classList.add('removing');
                notification.addEventListener('animationend', () => {
                    notification.remove();
                });
            }, duration);
        }

        // Allow manual dismiss on click
        notification.addEventListener('click', () => {
            notification.classList.add('removing');
            notification.addEventListener('animationend', () => {
                notification.remove();
            });
        });
    }

    /**
     * Clear all notifications
     */
    clearNotifications() {
        this.elements.notifications.innerHTML = '';
    }

    /**
     * Get form data
     * @returns {Object} Form data
     */
    getFormData() {
        return {
            apiKey: this.elements.apiKeyInput.value.trim(),
            scene: this.currentScene,
            title: this.elements.titleInput.value.trim(),
            aspectRatio: this.elements.aspectRatioSelect.value,
            resolution: this.elements.resolutionSelect.value,
            outputFormat: this.elements.outputFormatSelect.value
        };
    }

    /**
     * Reset form
     */
    resetForm() {
        this.elements.titleInput.value = '';
        this.currentScene = '';
        this.updateGenerateButton();
        this.elements.resultSection.classList.add('hidden');
        this.elements.errorSection.classList.add('hidden');
        this.elements.progressSection.classList.add('hidden');
    }
}

// Create singleton instance
const uiManager = new UIManager();
