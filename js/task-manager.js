/**
 * Task Manager Module
 * Manages task creation, polling, and state tracking
 */

class TaskManager {
    constructor(apiClient) {
        this.apiClient = apiClient || apiClient;
        this.activeTask = null;
        this.pollInterval = null;
        this.pollIntervalTime = 3000; // 3 seconds
        this.maxPollTime = 120000; // 2 minutes
        this.startTime = null;

        // Callback functions
        this.onCreate = null;
        this.onProgress = null;
        this.onComplete = null;
        this.onError = null;
    }

    /**
     * Create and manage a new task
     * @param {string} prompt - The prompt for generation
     * @param {Object} options - Task options
     * @returns {Promise<Object>} Task data
     */
    async createTask(prompt, options = {}) {
        // Stop any existing task
        this.stopPolling();

        try {
            if (this.onCreate) {
                this.onCreate({ type: 'create', message: '正在创建任务...' });
            }

            // Create the task via API
            const result = await this.apiClient.createTask(prompt, options);

            this.activeTask = {
                taskId: result.taskId,
                prompt,
                options,
                status: 'waiting',
                createdAt: Date.now()
            };

            // Save to localStorage
            this.saveActiveTask();

            if (this.onCreate) {
                this.onCreate({
                    type: 'created',
                    taskId: result.taskId,
                    message: '任务创建成功，开始生成...'
                });
            }

            // Start polling
            this.startPolling();

            return this.activeTask;
        } catch (error) {
            if (this.onError) {
                this.onError({
                    type: 'create_error',
                    error
                });
            }
            throw error;
        }
    }

    /**
     * Start polling for task status
     */
    startPolling() {
        if (!this.activeTask) {
            console.warn('No active task to poll');
            return;
        }

        this.startTime = Date.now();

        // Poll immediately first
        this.poll();

        // Set up interval
        this.pollInterval = setInterval(() => {
            this.poll();
        }, this.pollIntervalTime);
    }

    /**
     * Stop polling for task status
     */
    stopPolling() {
        if (this.pollInterval) {
            clearInterval(this.pollInterval);
            this.pollInterval = null;
        }
        this.startTime = null;
    }

    /**
     * Poll task status
     */
    async poll() {
        if (!this.activeTask) return;

        const elapsed = Date.now() - this.startTime;

        // Check timeout
        if (elapsed > this.maxPollTime) {
            this.stopPolling();
            const error = new Error('任务超时，请稍后重试');
            if (this.onError) {
                this.onError({
                    type: 'timeout',
                    error
                });
            }
            return;
        }

        try {
            const taskData = await this.apiClient.queryTask(this.activeTask.taskId);

            // Update task status
            this.activeTask.status = taskData.state;
            this.activeTask.resultJson = taskData.resultJson;
            this.activeTask.failCode = taskData.failCode;
            this.activeTask.failMsg = taskData.failMsg;
            this.activeTask.costTime = taskData.costTime;
            this.activeTask.completeTime = taskData.completeTime;

            // Save updated task
            this.saveActiveTask();

            // Calculate progress
            const progress = this.calculateProgress(elapsed);

            if (this.onProgress) {
                this.onProgress({
                    type: 'progress',
                    taskId: this.activeTask.taskId,
                    status: taskData.state,
                    progress,
                    elapsed,
                    maxTime: this.maxPollTime
                });
            }

            // Check if task is complete
            if (this.apiClient.isTaskSuccess(taskData)) {
                this.stopPolling();
                const resultUrls = this.apiClient.getResultUrls(taskData);

                if (this.onComplete) {
                    this.onComplete({
                        type: 'success',
                        taskId: this.activeTask.taskId,
                        resultUrls,
                        primaryUrl: this.apiClient.getPrimaryResultUrl(taskData),
                        taskData,
                        elapsed,
                        costTime: taskData.costTime
                    });
                }

                // Clear active task
                this.clearActiveTask();
            } else if (this.apiClient.isTaskFailed(taskData)) {
                this.stopPolling();

                const error = new Error(taskData.failMsg || '任务生成失败');
                error.failCode = taskData.failCode;

                if (this.onError) {
                    this.onError({
                        type: 'task_failed',
                        taskId: this.activeTask.taskId,
                        error,
                        taskData
                    });
                }

                // Clear active task
                this.clearActiveTask();
            }
        } catch (error) {
            // Don't stop polling on network errors, might be temporary
            if (this.onError) {
                this.onError({
                    type: 'poll_error',
                    error,
                    taskId: this.activeTask.taskId
                });
            }
        }
    }

    /**
     * Calculate progress percentage
     * @param {number} elapsed - Elapsed time in milliseconds
     * @returns {number} Progress percentage (0-95 while waiting, 100 when complete)
     */
    calculateProgress(elapsed) {
        if (!this.startTime) return 0;

        // During waiting, show progress up to 95%
        const maxWaitingProgress = 95;
        const progress = Math.min(
            (elapsed / this.maxPollTime) * maxWaitingProgress,
            maxWaitingProgress
        );

        return Math.round(progress);
    }

    /**
     * Save active task to localStorage
     */
    saveActiveTask() {
        if (this.activeTask) {
            localStorage.setItem('active_generation_task', JSON.stringify(this.activeTask));
        }
    }

    /**
     * Load active task from localStorage
     * @returns {Object|null} Active task or null
     */
    loadActiveTask() {
        const stored = localStorage.getItem('active_generation_task');
        if (stored) {
            try {
                const task = JSON.parse(stored);
                // Check if task is still valid (less than 1 hour old)
                const age = Date.now() - task.createdAt;
                if (age < 3600000) {
                    this.activeTask = task;
                    return task;
                }
            } catch (error) {
                console.error('Failed to load active task:', error);
            }
        }
        return null;
    }

    /**
     * Clear active task from localStorage
     */
    clearActiveTask() {
        this.activeTask = null;
        localStorage.removeItem('active_generation_task');
    }

    /**
     * Check if there's an active task
     * @returns {boolean}
     */
    hasActiveTask() {
        return !!this.activeTask;
    }

    /**
     * Resume polling for existing task
     * @returns {boolean} True if task resumed
     */
    resumeTask() {
        if (!this.activeTask) {
            this.loadActiveTask();
        }

        if (this.activeTask && this.activeTask.status === 'waiting') {
            this.startPolling();
            return true;
        }

        return false;
    }

    /**
     * Cancel current task
     */
    cancelTask() {
        this.stopPolling();
        this.clearActiveTask();

        if (this.onError) {
            this.onError({
                type: 'cancelled',
                message: '任务已取消'
            });
        }
    }

    /**
     * Get task history from localStorage
     * @returns {Array} Array of completed tasks
     */
    getTaskHistory() {
        const stored = localStorage.getItem('generation_task_history');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (error) {
                console.error('Failed to load task history:', error);
            }
        }
        return [];
    }

    /**
     * Save completed task to history
     * @param {Object} taskData - Completed task data
     */
    saveToHistory(taskData) {
        const history = this.getTaskHistory();
        const historyItem = {
            taskId: taskData.taskId,
            prompt: this.activeTask?.prompt,
            scene: this.activeTask?.options?.scene,
            title: this.activeTask?.options?.title,
            resultUrls: taskData.resultUrls,
            primaryUrl: this.apiClient.getPrimaryResultUrl(taskData),
            completedAt: Date.now(),
            costTime: taskData.costTime
        };

        // Add to beginning of history
        history.unshift(historyItem);

        // Keep only last 20 tasks
        if (history.length > 20) {
            history.length = 20;
        }

        localStorage.setItem('generation_task_history', JSON.stringify(history));
    }

    /**
     * Clear task history
     */
    clearHistory() {
        localStorage.removeItem('generation_task_history');
    }

    /**
     * Set callback handlers
     * @param {Object} callbacks - Callback functions
     */
    setCallbacks(callbacks = {}) {
        if (callbacks.onCreate) {
            this.onCreate = callbacks.onCreate;
        }
        if (callbacks.onProgress) {
            this.onProgress = callbacks.onProgress;
        }
        if (callbacks.onComplete) {
            this.onComplete = callbacks.onComplete;
        }
        if (callbacks.onError) {
            this.onError = callbacks.onError;
        }
    }

    /**
     * Reset the task manager
     */
    reset() {
        this.stopPolling();
        this.clearActiveTask();
        this.activeTask = null;
        this.startTime = null;

        // Clear callbacks
        this.onCreate = null;
        this.onProgress = null;
        this.onComplete = null;
        this.onError = null;
    }

    /**
     * Get active task info
     * @returns {Object|null} Active task info
     */
    getActiveTaskInfo() {
        if (!this.activeTask) return null;

        return {
            taskId: this.activeTask.taskId,
            status: this.activeTask.status,
            createdAt: this.activeTask.createdAt,
            elapsed: this.startTime ? Date.now() - this.startTime : 0
        };
    }
}

// Create singleton instance
const taskManager = new TaskManager(apiClient);
