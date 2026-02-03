/**
 * API Client Module
 * Handles all API calls to Nano Banana Pro
 */

class ApiClient {
    constructor() {
        this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
        this.apiKey = null;
        this.loadApiKey();
        this.maxRetries = 3;
        this.retryDelay = 1000;
    }

    /**
     * Load API key from localStorage
     */
    loadApiKey() {
        const stored = localStorage.getItem('nano_banana_api_key');
        if (stored) {
            this.apiKey = stored;
        }
        return this.apiKey;
    }

    /**
     * Save API key to localStorage
     * @param {string} apiKey - The API key to save
     */
    saveApiKey(apiKey) {
        this.apiKey = apiKey;
        if (apiKey) {
            localStorage.setItem('nano_banana_api_key', apiKey);
        } else {
            localStorage.removeItem('nano_banana_api_key');
        }
    }

    /**
     * Check if API key is set
     * @returns {boolean}
     */
    hasApiKey() {
        return this.apiKey && this.apiKey.trim().length > 0;
    }

    /**
     * Get headers for API requests
     * @returns {Object} Headers object
     */
    getHeaders() {
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
        };
    }

    /**
     * Create a new generation task
     * @param {string} prompt - The prompt text
     * @param {Object} options - Additional options
     * @returns {Promise<Object>} Response with taskId
     */
    async createTask(prompt, options = {}) {
        const {
            aspectRatio = '3:4',
            resolution = '1K',
            outputFormat = 'png',
            imageInput = [],
            callBackUrl = null
        } = options;

        const payload = {
            model: 'nano-banana-pro',
            input: {
                prompt,
                aspect_ratio: aspectRatio,
                resolution,
                output_format: outputFormat,
                image_input: imageInput
            }
        };

        if (callBackUrl) {
            payload.callBackUrl = callBackUrl;
        }

        try {
            const response = await fetch(`${this.baseUrl}/createTask`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(payload)
            });

            return await this.handleResponse(response, 'createTask');
        } catch (error) {
            throw new ApiError('创建任务失败', error);
        }
    }

    /**
     * Query task status and results
     * @param {string} taskId - The task ID
     * @returns {Promise<Object>} Task status and results
     */
    async queryTask(taskId) {
        if (!taskId) {
            throw new Error('Task ID is required');
        }

        try {
            const url = `${this.baseUrl}/recordInfo?taskId=${encodeURIComponent(taskId)}`;
            const response = await fetch(url, {
                method: 'GET',
                headers: this.getHeaders()
            });

            return await this.handleResponse(response, 'queryTask');
        } catch (error) {
            throw new ApiError('查询任务失败', error);
        }
    }

    /**
     * Query task with retry logic
     * @param {string} taskId - The task ID
     * @param {number} maxRetries - Maximum retry attempts
     * @returns {Promise<Object>} Task status and results
     */
    async queryTaskWithRetry(taskId, maxRetries = this.maxRetries) {
        let lastError = null;

        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                return await this.queryTask(taskId);
            } catch (error) {
                lastError = error;

                // Don't retry on authentication errors
                if (error.code === 401 || error.code === 402) {
                    throw error;
                }

                // Wait before retry
                if (attempt < maxRetries) {
                    await this.delay(this.retryDelay * (attempt + 1));
                }
            }
        }

        throw lastError;
    }

    /**
     * Handle API response
     * @param {Response} response - Fetch response object
     * @param {string} operation - Operation name for error messages
     * @returns {Promise<Object>} Parsed response data
     */
    async handleResponse(response, operation) {
        const text = await response.text();
        let data;

        try {
            data = JSON.parse(text);
        } catch (parseError) {
            throw new ApiError(`${operation}: 响应解析失败`, { status: response.status, text });
        }

        if (!response.ok) {
            const errorMsg = data.msg || this.getErrorMessage(data.code) || '请求失败';
            throw new ApiError(errorMsg, {
                code: data.code,
                status: response.status,
                failCode: data.failCode,
                failMsg: data.failMsg
            });
        }

        if (data.code !== 200) {
            const errorMsg = data.msg || this.getErrorMessage(data.code) || '请求失败';
            throw new ApiError(errorMsg, {
                code: data.code,
                failCode: data.failCode,
                failMsg: data.failMsg
            });
        }

        return data.data;
    }

    /**
     * Get user-friendly error message from error code
     * @param {number} code - Error code
     * @returns {string} Error message
     */
    getErrorMessage(code) {
        const errorMessages = {
            400: '请求参数错误',
            401: 'API Key 无效或已过期',
            402: '账户余额不足',
            404: '资源未找到',
            422: '参数验证失败',
            429: '请求过于频繁，请稍后再试',
            500: '服务器内部错误'
        };

        return errorMessages[code] || `未知错误 (代码: ${code})`;
    }

    /**
     * Parse task result JSON
     * @param {string} resultJson - The resultJson string
     * @returns {Object|null} Parsed result object
     */
    parseResultJson(resultJson) {
        if (!resultJson) return null;

        try {
            return JSON.parse(resultJson);
        } catch (error) {
            console.error('Failed to parse resultJson:', error);
            return null;
        }
    }

    /**
     * Get result URLs from task data
     * @param {Object} taskData - Task data from queryTask
     * @returns {string[]} Array of result URLs
     */
    getResultUrls(taskData) {
        if (!taskData) return [];

        const resultJson = this.parseResultJson(taskData.resultJson);
        if (resultJson && resultJson.resultUrls) {
            return resultJson.resultUrls;
        }

        return [];
    }

    /**
     * Get primary result URL (first one)
     * @param {Object} taskData - Task data from queryTask
     * @returns {string|null} Primary result URL
     */
    getPrimaryResultUrl(taskData) {
        const urls = this.getResultUrls(taskData);
        return urls.length > 0 ? urls[0] : null;
    }

    /**
     * Check if task is completed successfully
     * @param {Object} taskData - Task data from queryTask
     * @returns {boolean}
     */
    isTaskSuccess(taskData) {
        return taskData && taskData.state === 'success';
    }

    /**
     * Check if task failed
     * @param {Object} taskData - Task data from queryTask
     * @returns {boolean}
     */
    isTaskFailed(taskData) {
        return taskData && taskData.state === 'fail';
    }

    /**
     * Check if task is still waiting
     * @param {Object} taskData - Task data from queryTask
     * @returns {boolean}
     */
    isTaskWaiting(taskData) {
        return taskData && taskData.state === 'waiting';
    }

    /**
     * Test API key validity
     * @returns {Promise<Object>} Test result
     */
    async testApiKey() {
        if (!this.hasApiKey()) {
            return {
                valid: false,
                error: 'API Key 未设置'
            };
        }

        try {
            // Try to create a minimal task to test
            const testPrompt = 'Test';
            const result = await this.createTask(testPrompt, {
                aspectRatio: '1:1',
                resolution: '1K'
            });

            return {
                valid: true,
                taskId: result.taskId
            };
        } catch (error) {
            return {
                valid: false,
                error: error.message
            };
        }
    }

    /**
     * Download image from URL
     * @param {string} url - Image URL
     * @param {string} filename - Desired filename
     * @returns {Promise<void>}
     */
    async downloadImage(url, filename = 'image.png') {
        try {
            // Try direct download via anchor tag with CORS mode
            const response = await fetch(url, {
                mode: 'cors',
                credentials: 'omit',
                headers: {
                    'Accept': 'image/*'
                }
            });

            if (!response.ok) {
                throw new Error(`下载失败: ${response.status}`);
            }

            const blob = await response.blob();

            // Create download link
            const downloadUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = filename;
            // Add rel attributes for better browser compatibility
            link.rel = 'noopener noreferrer';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(downloadUrl);

        } catch (error) {
            // Fallback: open image in new tab
            console.warn('Download failed, opening in new tab:', error);
            const newWindow = window.open(url, '_blank');
            if (newWindow) {
                newWindow.focus();
            }
            throw new ApiError('下载失败，已在新标签页打开图片', error);
        }
    }

    /**
     * Utility: Delay execution
     * @param {number} ms - Milliseconds to delay
     * @returns {Promise}
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

/**
 * Custom API Error class
 */
class ApiError extends Error {
    constructor(message, details = {}) {
        super(message);
        this.name = 'ApiError';
        this.code = details.code || details.status || null;
        this.failCode = details.failCode || null;
        this.failMsg = details.failMsg || null;
        this.details = details;
    }
}

// Create singleton instance
const apiClient = new ApiClient();
