/**
 * Prompt Generator Module
 * Generates AI drawing prompts for children's literacy newsletter
 */

class PromptGenerator {
    constructor(vocabularyManager) {
        this.vocabularyManager = vocabularyManager;
    }

    /**
     * Generate a complete prompt for the literacy newsletter
     * @param {string} scene - The scene/topic (e.g., "超市")
     * @param {string} title - The newsletter title (e.g., "《走进超市》")
     * @param {Object} options - Additional options
     * @returns {string} Complete Markdown prompt
     */
    generatePrompt(scene, title, options = {}) {
        if (!scene) {
            throw new Error('Scene is required');
        }

        if (!title) {
            throw new Error('Title is required');
        }

        const standardScene = this.vocabularyManager.standardizeScene(scene);
        const formattedVocab = this.vocabularyManager.getFormattedVocabulary(standardScene);

        if (!formattedVocab) {
            throw new Error(`Vocabulary not found for scene: ${scene}`);
        }

        const prompt = this.fillTemplate(standardScene, title, formattedVocab, options);

        return prompt;
    }

    /**
     * Fill the prompt template with scene, title and vocabulary
     * @param {string} scene - The scene name
     * @param {string} title - The newsletter title
     * @param {Object} vocab - Formatted vocabulary object
     * @param {Object} options - Additional options
     * @returns {string} Filled prompt
     */
    fillTemplate(scene, title, vocab, options) {
        const template = this.getTemplate();
        let prompt = template;

        // Replace placeholders using simple string replacement first
        // Note: We use escape and then replace to avoid regex issues
        prompt = prompt.split('{{主题/场景}}').join(scene);
        prompt = prompt.split('{{标题}}').join(title);

        // Case-insensitive replacements
        prompt = prompt.replace(/\{\{scene\}\}/gi, scene);
        prompt = prompt.replace(/\{\{title\}\}/gi, title);

        // Replace vocabulary sections
        prompt = prompt.replace(
            /\{\{这里请列出你联想到的3-5个核心大词[^\}]*\}\}/g,
            vocab.core
        );
        prompt = prompt.replace(/\{\{core\}\}/gi, vocab.core);

        prompt = prompt.replace(
            /\{\{这里请列出你联想到的5-8个常用物品词[^\}]*\}\}/g,
            vocab.common
        );
        prompt = prompt.replace(/\{\{common\}\}/gi, vocab.common);

        prompt = prompt.replace(
            /\{\{这里请列出你联想到的3-5个环境词[^\}]*\}\}/g,
            vocab.environment
        );
        prompt = prompt.replace(/\{\{environment\}\}/gi, vocab.environment);

        // Remove any remaining placeholder markers
        prompt = prompt.replace(/\{\{[^\}]+\}\}/g, '');

        return prompt;
    }

    /**
     * Get the prompt template
     * @returns {string} The template string
     */
    getTemplate() {
        return `请生成一张儿童识字小报《{{主题/场景}}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{标题}}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {{主题/场景}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{主题/场景}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 {{主题/场景}} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{主题/场景}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
{{这里请列出你联想到的3-5个核心大词，如：shōu yín yuán 收银员, huò jià 货架...}}

**2. 常见物品/工具：**
{{这里请列出你联想到的5-8个常用物品词，如：píng guǒ 苹果, niú nǎi 牛奶, tuī chē 推车...}}

**3. 环境与装饰：**
{{这里请列出你联想到的3-5个环境词，如：chū kǒu 出口, dēng 灯, qiáng 墙...}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    /**
     * Validate prompt generation parameters
     * @param {string} scene - The scene name
     * @param {string} title - The newsletter title
     * @returns {Object} Validation result with isValid and errors
     */
    validate(scene, title) {
        const errors = [];

        if (!scene || scene.trim().length === 0) {
            errors.push('场景不能为空');
        } else if (!this.vocabularyManager.hasScene(scene)) {
            const standardScene = this.vocabularyManager.standardizeScene(scene);
            errors.push(`场景 "${scene}" 不在支持的场景列表中${standardScene !== scene ? `（已尝试映射到 "${standardScene}"）` : ''}`);
        }

        if (!title || title.trim().length === 0) {
            errors.push('标题不能为空');
        } else if (title.trim().length > 50) {
            errors.push('标题过长，请控制在50字以内');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Get a preview of the vocabulary that will be used
     * @param {string} scene - The scene name
     * @returns {Object|null} Vocabulary preview
     */
    getVocabularyPreview(scene) {
        const vocab = this.vocabularyManager.getVocabulary(scene);
        if (!vocab) return null;

        return {
            count: this.vocabularyManager.getVocabularyCount(scene),
            corePreview: vocab.core.slice(0, 3).map(item => `${item.word} ${item.hanzi}`).join(', '),
            commonPreview: vocab.common.slice(0, 3).map(item => `${item.word} ${item.hanzi}`).join(', '),
            environmentPreview: vocab.environment.slice(0, 2).map(item => `${item.word} ${item.hanzi}`).join(', ')
        };
    }

    /**
     * Generate prompt with custom template
     * @param {string} scene - The scene name
     * @param {string} title - The newsletter title
     * @param {string} customTemplate - Custom template string
     * @returns {string} Generated prompt
     */
    generateWithCustomTemplate(scene, title, customTemplate) {
        if (!customTemplate) {
            return this.generatePrompt(scene, title);
        }

        const standardScene = this.vocabularyManager.standardizeScene(scene);
        const formattedVocab = this.vocabularyManager.getFormattedVocabulary(standardScene);

        if (!formattedVocab) {
            throw new Error(`Vocabulary not found for scene: ${scene}`);
        }

        let prompt = customTemplate;

        // Replace all common placeholders
        const placeholders = {
            'scene': standardScene,
            'title': title,
            '主题/场景': standardScene,
            '标题': title,
            'core': formattedVocab.core,
            'common': formattedVocab.common,
            'environment': formattedVocab.environment
        };

        for (const [key, value] of Object.entries(placeholders)) {
            const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'gi');
            prompt = prompt.replace(regex, value);
        }

        return prompt;
    }

    /**
     * Get prompt statistics
     * @param {string} prompt - The generated prompt
     * @returns {Object} Statistics object
     */
    getPromptStats(prompt) {
        return {
            characterCount: prompt.length,
            lineCount: prompt.split('\n').length,
            wordCount: prompt.split(/\s+/).filter(w => w.length > 0).length,
            estimatedTokens: Math.ceil(prompt.length / 3) // Rough estimate for Chinese text
        };
    }
}

// Create singleton instance
const promptGenerator = new PromptGenerator(vocabularyManager);
