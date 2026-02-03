/**
 * Vocabulary Manager Module
 * Manages vocabulary retrieval and scene standardization
 */

class VocabularyManager {
    constructor() {
        this.cache = new Map();
    }

    /**
     * Get all available scenes
     * @returns {string[]} Array of scene names
     */
    getAllScenes() {
        return typeof getAllScenes === 'function' ? getAllScenes() : [];
    }

    /**
     * Get vocabulary data for a scene
     * @param {string} scene - The scene name
     * @returns {Object|null} Vocabulary object with core, common, environment arrays
     */
    getVocabulary(scene) {
        if (!scene) return null;

        const standardScene = this.standardizeScene(scene);

        // Check cache first
        const cacheKey = `vocab_${standardScene}`;
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        const vocab = typeof getVocabulary === 'function' ? getVocabulary(standardScene) : null;

        if (vocab) {
            this.cache.set(cacheKey, vocab);
        }

        return vocab;
    }

    /**
     * Standardize scene name using synonym mapping
     * @param {string} scene - The scene name to standardize
     * @returns {string} Standardized scene name
     */
    standardizeScene(scene) {
        if (!scene) return '';
        scene = scene.trim();

        return typeof standardizeScene === 'function' ? standardizeScene(scene) : scene;
    }

    /**
     * Check if a scene exists in the database
     * @param {string} scene - The scene name to check
     * @returns {boolean} True if scene exists
     */
    hasScene(scene) {
        if (!scene) return false;

        const standardScene = this.standardizeScene(scene);

        // Check cache first
        const cacheKey = `hasScene_${standardScene}`;
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        const exists = typeof hasScene === 'function' ? hasScene(standardScene) : false;
        this.cache.set(cacheKey, exists);

        return exists;
    }

    /**
     * Format a vocabulary item for prompt generation
     * @param {Object} item - Vocabulary item with word and hanzi
     * @returns {string} Formatted string "pinyin hanzi"
     */
    formatVocabularyItem(item) {
        if (!item || !item.word || !item.hanzi) return '';

        return typeof formatVocabularyItem === 'function'
            ? formatVocabularyItem(item)
            : `${item.word} ${item.hanzi}`;
    }

    /**
     * Get formatted vocabulary list for a scene
     * @param {string} scene - The scene name
     * @returns {Object|null} Object with core, common, environment formatted strings
     */
    getFormattedVocabulary(scene) {
        if (!scene) return null;

        const vocab = this.getVocabulary(scene);
        if (!vocab) return null;

        return {
            core: this.formatVocabularyList(vocab.core),
            common: this.formatVocabularyList(vocab.common),
            environment: this.formatVocabularyList(vocab.environment)
        };
    }

    /**
     * Format a vocabulary list
     * @param {Array} list - Array of vocabulary items
     * @returns {string} Comma-separated formatted string
     */
    formatVocabularyList(list) {
        if (!Array.isArray(list)) return '';

        return list
            .map(item => this.formatVocabularyItem(item))
            .filter(item => item.length > 0)
            .join(', ');
    }

    /**
     * Get scene suggestions based on partial input
     * @param {string} partial - Partial scene name
     * @returns {string[]} Array of suggested scene names
     */
    getSceneSuggestions(partial) {
        return typeof getSceneSuggestions === 'function'
            ? getSceneSuggestions(partial)
            : this.getAllScenes().slice(0, 5);
    }

    /**
     * Get vocabulary count for a scene
     * @param {string} scene - The scene name
     * @returns {Object} Object with counts for core, common, environment
     */
    getVocabularyCount(scene) {
        const vocab = this.getVocabulary(scene);
        if (!vocab) {
            return { core: 0, common: 0, environment: 0, total: 0 };
        }

        const core = vocab.core ? vocab.core.length : 0;
        const common = vocab.common ? vocab.common.length : 0;
        const environment = vocab.environment ? vocab.environment.length : 0;

        return {
            core,
            common,
            environment,
            total: core + common + environment
        };
    }

    /**
     * Clear the cache
     */
    clearCache() {
        this.cache.clear();
    }

    /**
     * Validate vocabulary data structure
     * @param {Object} vocab - Vocabulary object to validate
     * @returns {boolean} True if valid
     */
    validateVocabulary(vocab) {
        if (!vocab || typeof vocab !== 'object') {
            return false;
        }

        const requiredKeys = ['core', 'common', 'environment'];
        for (const key of requiredKeys) {
            if (!Array.isArray(vocab[key])) {
                return false;
            }
            for (const item of vocab[key]) {
                if (!item || typeof item !== 'object' || !item.word || !item.hanzi) {
                    return false;
                }
            }
        }

        return true;
    }

    /**
     * Get a random selection of vocabulary items
     * @param {string} scene - The scene name
     * @param {Object} counts - Desired counts for each category
     * @returns {Object} Random selection of vocabulary items
     */
    getRandomVocabulary(scene, counts = { core: 3, common: 5, environment: 3 }) {
        const vocab = this.getVocabulary(scene);
        if (!vocab) {
            return { core: [], common: [], environment: [] };
        }

        const randomSelect = (arr, count) => {
            const shuffled = [...arr].sort(() => Math.random() - 0.5);
            return shuffled.slice(0, Math.min(count, arr.length));
        };

        return {
            core: randomSelect(vocab.core, counts.core),
            common: randomSelect(vocab.common, counts.common),
            environment: randomSelect(vocab.environment, counts.environment)
        };
    }
}

// Create singleton instance
const vocabularyManager = new VocabularyManager();
