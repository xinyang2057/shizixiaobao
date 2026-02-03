/**
 * Vocabulary Database for Children's Literacy Newsletter
 * Contains vocabulary data for various scenes/scenarios
 */

const VOCABULARY_DATABASE = {
    // 超市
    "超市": {
        core: [
            { word: "shōu yín yuán", hanzi: "收银员" },
            { word: "huò jià", hanzi: "货架" },
            { word: "shāng chē", hanzi: "购物车" },
            { word: "shāng lán", hanzi: "购物篮" },
            { word: "chū kǒu", hanzi: "出口" }
        ],
        common: [
            { word: "píng guǒ", hanzi: "苹果" },
            { word: "niú nǎi", hanzi: "牛奶" },
            { word: "miàn bāo", hanzi: "面包" },
            { word: "yú ròu", hanzi: "鱼肉" },
            { word: "shuǐ guǒ", hanzi: "水果" },
            { word: "shū cài", hanzi: "蔬菜" },
            { word: "xiāng cháng", hanzi: "香肠" },
            { word: "mì táng", hanzi: "蜜糖" }
        ],
        environment: [
            { word: "qiáng", hanzi: "墙" },
            { word: "dēng", hanzi: "灯" },
            { word: "mén", hanzi: "门" },
            { word: "bō li", hanzi: "玻璃" }
        ]
    },

    // 医院
    "医院": {
        core: [
            { word: "yī shēng", hanzi: "医生" },
            { word: "hù shì", hanzi: "护士" },
            { word: "zhěn suǒ", hanzi: "诊所" },
            { word: "bing chuáng", hanzi: "病床" },
            { word: "yào pǐn", hanzi: "药品" }
        ],
        common: [
            { word: "tǐ wēn ji", hanzi: "体温计" },
            { word: "yào xiāng", hanzi: "药箱" },
            { word: "zhěn duàn", hanzi: "诊断" },
            { word: "xiāo dú", hanzi: "消毒" },
            { word: "guà hào", hanzi: "挂号" },
            { word: "chā fāng", hanzi: "处方" },
            { word: "zhēn tóu", hanzi: "针头" },
            { word: "miàn zhào", hanzi: "口罩" }
        ],
        environment: [
            { word: "guà hào chù", hanzi: "挂号处" },
            { word: "dào yào chuāng", hanzi: "倒药窗" },
            { word: "jǐ jiù chē", hanzi: "救护车" }
        ]
    },

    // 公园
    "公园": {
        core: [
            { word: "huā", hanzi: "花" },
            { word: "shù", hanzi: "树" },
            { word: "cǎo dì", hanzi: "草地" },
            { word: "lù", hanzi: "路" }
        ],
        common: [
            { word: "qiū qiān", hanzi: "秋千" },
            { word: "huá tǐ", hanzi: "滑梯" },
            { word: "qiāo qiāo bǎn", hanzi: "跷跷板" },
            { word: "yī zi", hanzi: "椅子" },
            { word: "nido", hanzi: "鸟" },
            { word: "hú", hanzi: "湖" },
            { word: "qiáo", hanzi: "桥" },
            { word: "tíng zi", hanzi: "亭子" }
        ],
        environment: [
            { word: "tài yáng", hanzi: "太阳" },
            { word: "yún", hanzi: "云" },
            { word: "tiān kōng", hanzi: "天空" },
            { word: "shān", hanzi: "山" }
        ]
    },

    // 学校
    "学校": {
        core: [
            { word: "lǎo shī", hanzi: "老师" },
            { word: "xué shēng", hanzi: "学生" },
            { word: "jiǎng tái", hanzi: "讲台" },
            { word: "hēi bǎn", hanzi: "黑板" },
            { word: "kè zhuō", hanzi: "课桌" }
        ],
        common: [
            { word: "shū", hanzi: "书" },
            { word: "bǐ", hanzi: "笔" },
            { word: "zhuān tóu", hanzi: "转头" },
            { word: "běn zi", hanzi: "本子" },
            { word: "bāo", hanzi: "包" },
            { word: "tí yù", hanzi: "体育" },
            { word: "yīn yuè", hanzi: "音乐" },
            { word: "huà huà", hanzi: "画画" }
        ],
        environment: [
            { word: "jiào shì", hanzi: "教室" },
            { word: "xiào mén", hanzi: "校门" },
            { word: "qí gān", hanzi: "旗杆" },
            { word: "guǎng chǎng", hanzi: "广场" }
        ]
    },

    // 图书馆
    "图书馆": {
        core: [
            { word: "tú shū", hanzi: "图书" },
            { word: "shū jià", hanzi: "书架" },
            { word: "yue lǎn shì", hanzi: "阅览室" },
            { word: "guǎn yuán", hanzi: "管理员" },
            { word: "shū zhuō", hanzi: "书桌" }
        ],
        common: [
            { word: "zhōng", hanzi: "钟" },
            { word: "dēng", hanzi: "灯" },
            { word: "yǐ zi", hanzi: "椅子" },
            { word: "biān qiān", hanzi: "标签" },
            { word: "shū qiān", hanzi: "书签" },
            { word: "bāo pí zhǐ", hanzi: "包皮纸" },
            { word: "zuò zhèn", hanzi: "座位" },
            { word: "zhuān tiān", hanzi: "专栏" }
        ],
        environment: [
            { word: "qiáng", hanzi: "墙" },
            { word: "mén", hanzi: "门" },
            { word: "chuāng", hanzi: "窗" },
            { word: "dì bǎn", hanzi: "地板" }
        ]
    },

    // 动物园
    "动物园": {
        core: [
            { word: "shī zi", hanzi: "狮子" },
            { word: "lǎo hǔ", hanzi: "老虎" },
            { word: "dà xiàng", hanzi: "大象" },
            { word: "cháng jǐng lù", hanzi: "长颈鹿" },
            { word: "hóu zi", hanzi: "猴子" }
        ],
        common: [
            { word: "tù zi", hanzi: "兔子" },
            { word: "niǎo", hanzi: "鸟" },
            { word: "yú", hanzi: "鱼" },
            { word: "hé mă", hanzi: "河马" },
            { word: "biān fú", hanzi: "蝙蝠" },
            { word: "shé", hanzi: "蛇" },
            { word: "páng xiè", hanzi: "螃蟹" },
            { word: "xiā", hanzi: "虾" }
        ],
        environment: [
            { word: "lóng zi", hanzi: "笼子" },
            { word: "shuǐ chí", hanzi: "水池" },
            { word: "shù", hanzi: "树" },
            { word: "shí tou", hanzi: "石头" }
        ]
    },

    // 交通
    "交通": {
        core: [
            { word: "qì chē", hanzi: "汽车" },
            { word: "gōng jiāo chē", hanzi: "公交车" },
            { word: "dì tiě", hanzi: "地铁" },
            { word: "zì xíng chē", hanzi: "自行车" },
            { word: "lù kǒu", hanzi: "路口" }
        ],
        common: [
            { word: "hóng lǜ dēng", hanzi: "红绿灯" },
            { word: "biāo zhì", hanzi: "标志" },
            { word: "pái", hanzi: "牌" },
            { word: "zhàn pái", hanzi: "站牌" },
            { word: "xiàng dǎo", hanzi: "向导" },
            { word: "chéng zuò", hanzi: "乘坐" },
            { word: "xí rén", hanzi: "行人" },
            { word: "mén", hanzi: "门" }
        ],
        environment: [
            { word: "mǎ lù", hanzi: "马路" },
            { word: "rén xíng dào", hanzi: "人行道" },
            { word: "qiáo", hanzi: "桥" },
            { word: "jiāo tōng xìng", hanzi: "交通星" }
        ]
    },

    // 厨房
    "厨房": {
        core: [
            { word: "guō", hanzi: "锅" },
            { word: "shāo shuǐ", hanzi: "烧水" },
            { word: "zào tái", hanzi: "灶台" },
            { word: "yǐn shuǐ jī", hanzi: "饮水机" },
            { word: "chú tái", hanzi: "厨台" }
        ],
        common: [
            { word: "pán zi", hanzi: "盘子" },
            { word: "wǎn", hanzi: "碗" },
            { word: "kuài zi", hanzi: "筷子" },
            { word: "sháo zi", hanzi: "勺子" },
            { word: "dāo", hanzi: "刀" },
            { word: "chā zi", hanzi: "叉子" },
            { word: "cā zhuō bù", hanzi: "擦桌布" },
            { word: "wèi jīng", hanzi: "味精" }
        ],
        environment: [
            { word: "bīng xiāng", hanzi: "冰箱" },
            { word: "chú guì", hanzi: "橱柜" },
            { word: "qiáng", hanzi: "墙" },
            { word: "dì bǎn", hanzi: "地板" }
        ]
    },

    // 浴室
    "浴室": {
        core: [
            { word: "yù gāng", hanzi: "浴缸" },
            { word: "tǒu", hanzi: "头" },
            { word: "shǒu", hanzi: "手" },
            { word: "xǐ liǎn pén", hanzi: "洗脸盆" },
            { word: "xǐ yī jī", hanzi: "洗衣机" }
        ],
        common: [
            { word: "yá shuā", hanzi: "牙刷" },
            { word: "yá gāo", hanzi: "牙膏" },
            { word: "máo jīn", hanzi: "毛巾" },
            { word: "shā fā", hanzi: "沙发" },
            { word: "xiāng zào", hanzi: "香皂" },
            { word: "xiāng shuǐ", hanzi: "香水" },
            { word: "tòu jìng", hanzi: "透镜" },
            { word: "chuāng lián", hanzi: "窗帘" }
        ],
        environment: [
            { word: "chuāng", hanzi: "窗" },
            { word: "mén", hanzi: "门" },
            { word: "dì bǎn", hanzi: "地板" },
            { word: "qiáng", hanzi: "墙" }
        ]
    },

    // 卧室
    "卧室": {
        core: [
            { word: "chuáng", hanzi: "床" },
            { word: "zhěn tou", hanzi: "枕头" },
            { word: "bèi zi", hanzi: "被子" },
            { word: "chuáng tóu guì", hanzi: "床头柜" },
            { word: "dēng", hanzi: "灯" }
        ],
        common: [
            { word: "yī chù", hanzi: "衣橱" },
            { word: "yī guì", hanzi: "衣柜" },
            { word: "tǐ zi", hanzi: "梯子" },
            { word: "chuāng lián", hanzi: "窗帘" },
            { word: "shū zhuō", hanzi: "书桌" },
            { word: "yǐ zi", hanzi: "椅子" },
            { word: "jìng zi", hanzi: "镜子" },
            { word: "zhào piàn", hanzi: "照片" }
        ],
        environment: [
            { word: "chuāng", hanzi: "窗" },
            { word: "mén", hanzi: "门" },
            { word: "qiáng", hanzi: "墙" },
            { word: "dì bǎn", hanzi: "地板" }
        ]
    }
};

// Synonym mapping - maps alternative scene names to standard names
const SYNONYM_MAP = {
    "商场": "超市",
    "菜场": "超市",
    "菜市场": "超市",
    "便利店": "超市",
    "诊所": "医院",
    "卫生院": "医院",
    "卫生院": "医院",
    "花园": "公园",
    "游乐场": "公园",
    "校园": "学校",
    "教室": "学校",
    "书店": "图书馆",
    "书房": "图书馆",
    "野生动物园": "动物园",
    "车行": "交通",
    "道路": "交通",
    "街道": "交通",
    "餐厅": "厨房",
    "厨房间": "厨房",
    "卫生间": "浴室",
    "洗手间": "浴室",
    "厕所": "浴室",
    "睡房": "卧室",
    "房间": "卧室"
};

// Get all available scene names
function getAllScenes() {
    return Object.keys(VOCABULARY_DATABASE);
}

// Get vocabulary for a specific scene
function getVocabulary(scene) {
    const standardScene = standardizeScene(scene);
    return VOCABULARY_DATABASE[standardScene] || null;
}

// Standardize scene name using synonym mapping
function standardizeScene(scene) {
    if (!scene) return null;
    scene = scene.trim();
    // Check direct match first
    if (VOCABULARY_DATABASE[scene]) {
        return scene;
    }
    // Check synonym mapping
    if (SYNONYM_MAP[scene]) {
        return SYNONYM_MAP[scene];
    }
    // Return original if no mapping found
    return scene;
}

// Check if a scene exists in the database
function hasScene(scene) {
    const standardScene = standardizeScene(scene);
    return VOCABULARY_DATABASE.hasOwnProperty(standardScene);
}

// Format vocabulary item for prompt
function formatVocabularyItem(item) {
    return `${item.word} ${item.hanzi}`;
}

// Get formatted vocabulary list for a scene
function getFormattedVocabulary(scene) {
    const vocab = getVocabulary(scene);
    if (!vocab) return null;

    return {
        core: vocab.core.map(formatVocabularyItem).join(', '),
        common: vocab.common.map(formatVocabularyItem).join(', '),
        environment: vocab.environment.map(formatVocabularyItem).join(', ')
    };
}

// Get scene suggestions based on partial input
function getSceneSuggestions(partial) {
    if (!partial || partial.length < 1) {
        return getAllScenes().slice(0, 5);
    }

    partial = partial.toLowerCase();
    const scenes = getAllScenes();

    // Exact matches and partial matches
    const suggestions = scenes.filter(scene =>
        scene.toLowerCase().includes(partial)
    );

    // Also check synonyms
    const synonymScenes = Object.entries(SYNONYM_MAP)
        .filter(([synonym]) => synonym.toLowerCase().includes(partial))
        .map(([, standardScene]) => {
            const isDirectMatch = scenes.includes(standardScene);
            return isDirectMatch ? standardScene : `${standardScene} (原:${Object.keys(SYNONYM_MAP).find(s => SYNONYM_MAP[s] === standardScene)})`;
        });

    // Combine and deduplicate
    const allSuggestions = [...new Set([...suggestions, ...synonymScenes])];

    return allSuggestions.slice(0, 8);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        VOCABULARY_DATABASE,
        SYNONYM_MAP,
        getAllScenes,
        getVocabulary,
        standardizeScene,
        hasScene,
        formatVocabularyItem,
        getFormattedVocabulary,
        getSceneSuggestions
    };
}
