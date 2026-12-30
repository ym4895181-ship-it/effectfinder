
/* =========================================
   EFFECTFINDER
   Language + Categories + Description Search
========================================= */


/* =========================================
   TRANSLATIONS
========================================= */

const translations = {

    ar: {
        home: "الرئيسية",
        library: "مكتبة المؤثرات",
        about: "عن الموقع",

        heroBadge: "المكتبة الشاملة للمؤثرات البصرية",
        heroTitle: "اكتشف عالم",
        heroHighlight: "المؤثرات البصرية.",
        heroDescription: "استكشف أشهر المؤثرات والانتقالات المستخدمة في الفيديوهات. شاهد شكلها وتعرّف على طريقة عملها واكتشف أفكارًا إبداعية جديدة.",
        exploreButton: "استكشف المكتبة",
        exploreLabel: "استكشف",

        libraryTitle: "مكتبة المؤثرات",
        libraryDescription: "اكتشف المؤثرات التي تمنح فيديوهاتك حياة وإبداعًا.",
        effectsCount: "مؤثرات",

        searchPlaceholder: "اوصف المؤثر الذي تبحث عنه...",
        searchHint: "صف ما تراه في الفيديو، وسنبحث عن أقرب المؤثرات لوصفك.",

        categoriesTitle: "تصنيفات المؤثرات",

        all: "الكل",
        visual: "المؤثرات البصرية",
        lighting: "الإضاءة",
        transitions: "الانتقالات",
        text: "النصوص والحركة",
        distortion: "التشويش والاهتزاز",

        allEffects: "جميع المؤثرات",
        searchResults: "نتائج البحث",
        comingSoon: "قريبًا",
        comingDescription: "المزيد من المؤثرات قادم!",
        comingSubtitle: "نحن نجهّز شيئًا إبداعيًا. ترقّب أول مجموعة من المؤثرات.",

        noResultsTitle: "لم نعثر على مؤثر مناسب",
        noResultsDescription: "جرّب وصف المؤثر بطريقة مختلفة أو استخدم كلمات أخرى.",
        resetSearch: "عرض جميع المؤثرات",

        openEffect: "عرض التفاصيل",
        usageTitle: "متى وكيف تستخدمه؟",

        aboutLabel: "عن EFFECTFINDER",
        aboutTitle: "افهم المؤثرات.",
        aboutHighlight: "اصنع فيديوهات أفضل.",
        aboutDescription: "EffectFinder مكتبة بصرية تساعد صُنّاع المحتوى على اكتشاف مؤثرات الفيديو وفهم كيفية استخدامها في مشاريعهم.",

        footerText: "اكتشف. استكشف. أبدع.",
        copyright: "© 2026 EffectFinder. جميع الحقوق محفوظة.",

        categoryVisual: "المؤثرات البصرية",
        categoryLighting: "الإضاءة",
        categoryTransitions: "الانتقالات",
        categoryText: "النصوص والحركة",
        categoryDistortion: "التشويش والاهتزاز",

        languageLabel: "التبديل إلى الإنجليزية"
    },

    en: {
        home: "Home",
        library: "Effects Library",
        about: "About",

        heroBadge: "THE ULTIMATE VIDEO EFFECTS LIBRARY",
        heroTitle: "Discover the Art of",
        heroHighlight: "Visual Effects.",
        heroDescription: "Explore popular video effects and transitions. Watch how they look, understand how they work, and discover new creative possibilities.",
        exploreButton: "Explore Library",
        exploreLabel: "EXPLORE",

        libraryTitle: "Effects Library",
        libraryDescription: "Discover effects that bring your videos to life.",
        effectsCount: "EFFECTS",

        searchPlaceholder: "Describe the effect you're looking for...",
        searchHint: "Describe what you see in a video, and we'll find the closest matching effects.",

        categoriesTitle: "Effect Categories",

        all: "All",
        visual: "Visual Effects",
        lighting: "Lighting",
        transitions: "Transitions",
        text: "Text & Motion",
        distortion: "Distortion & Glitch",

        allEffects: "All Effects",
        searchResults: "Search Results",
        comingSoon: "Coming Soon",
        comingDescription: "More Effects Are Coming!",
        comingSubtitle: "We're preparing something creative. Stay tuned for the first collection.",

        noResultsTitle: "No matching effects found",
        noResultsDescription: "Try describing the effect differently or use other keywords.",
        resetSearch: "Show All Effects",

        openEffect: "View Details",
        usageTitle: "When and how to use it?",

        aboutLabel: "ABOUT EFFECTFINDER",
        aboutTitle: "Understand Effects.",
        aboutHighlight: "Create Better Videos.",
        aboutDescription: "EffectFinder is a visual library designed to help creators discover video effects and understand how to use them in their projects.",

        footerText: "Discover. Explore. Create.",
        copyright: "© 2026 EffectFinder. All rights reserved.",

        categoryVisual: "Visual Effects",
        categoryLighting: "Lighting",
        categoryTransitions: "Transitions",
        categoryText: "Text & Motion",
        categoryDistortion: "Distortion & Glitch",

        languageLabel: "Switch to Arabic"
    }

};


/* =========================================
   EFFECT DATA
========================================= */

const effects = [

    {
        id: "fade-in",

        category: "transitions",

        name: {
            ar: "ظهور تدريجي",
            en: "Fade In"
        },

        video: "https://raw.githubusercontent.com/ym4895181-ship-it/effectfinder/main/video5884364542825211002.mp4",

        description: {
            ar: "يبدأ المشهد بشاشة سوداء، ثم تظهر الصورة تدريجيًا من الظلام حتى تصبح واضحة بالكامل. يُعرف هذا التأثير باسم Fade In.",
            en: "The scene starts with a black screen, then the image gradually appears from darkness until it becomes fully visible. This effect is known as Fade In."
        },

        usage: {
            ar: "يُستخدم غالبًا في بداية الفيديو أو عند بداية مشهد جديد. يساعد على تقديم الصورة بطريقة ناعمة وسينمائية بدلًا من ظهورها بشكل مفاجئ.",
            en: "Commonly used at the beginning of a video or a new scene. It introduces the image smoothly and cinematically instead of showing it suddenly."
        },

        searchTerms: [
            "fade in",
            "fade-in",
            "fadein",
            "ظهور تدريجي",
            "الصورة تظهر تدريجيا",
            "الصورة تظهر من الظلام",
            "ظهور الصورة من شاشة سوداء",
            "شاشة سوداء ثم تظهر الصورة",
            "بداية سوداء",
            "تلاشي للداخل",
            "تلاشي من الأسود",
            "انتقال من الأسود",
            "ظهور بطيء",
            "ظهور ناعم",
            "ظهور تدريجي للصورة",
            "المشهد يبدأ بالظلام",
            "الصورة تنور تدريجيا",
            "فتح الصورة تدريجيا",
            "الصورة تظهر واحدة واحدة",
            "black screen",
            "gradual appearance",
            "gradual reveal",
            "fade from black",
            "fade from darkness",
            "slow reveal",
            "smooth reveal",
            "cinematic fade",
            "image gradually appears",
            "darkness to light",
            "black to image"
        ]
    }

];


/* =========================================
   CATEGORY DATA
========================================= */

const categories = [
    "all",
    "visual",
    "lighting",
    "transitions",
    "text",
    "distortion"
];


/* =========================================
   SEARCH SYNONYMS
========================================= */

const searchSynonyms = {

    "ظهور": ["يظهر", "تظهر", "ظهرت", "يبدأ", "بداية", "انكشاف"],
    "اختفاء": ["يختفي", "تختفي", "اختفى", "نهاية", "ينتهي"],
    "تدريجي": ["تدريجيا", "ببطء", "بشكل بطيء", "بالتدريج"],
    "سواد": ["أسود", "سوداء", "ظلام", "معتم"],
    "ضوء": ["إضاءة", "نور", "إنارة", "لمعان"],
    "سطوع": ["مضيء", "منير", "إضاءة"],
    "اهتزاز": ["يرتجف", "رجفة", "هزة", "يهتز"],
    "تشويش": ["خلل", "جليتش", "تقطيع", "اضطراب"],
    "حركة": ["تحريك", "متحرك", "يتحرك"],
    "انتقال": ["تحول", "تغيير", "مشهد جديد"],
    "صورة": ["فيديو", "مشهد", "لقطة"],
    "تلاشي": ["اختفاء", "ظهور", "تدريجي"],

    "fade": ["fadein", "fadeout", "transition", "gradual"],
    "glow": ["light", "lighting", "brightness", "shine"],
    "light": ["glow", "lighting", "brightness", "flash"],
    "blur": ["soft", "focus", "defocus"],
    "glitch": ["distortion", "error", "digital", "noise"],
    "shake": ["vibration", "movement", "jitter"],
    "transition": ["fade", "reveal", "change", "scene"],
    "reveal": ["appear", "show", "fadein"],
    "appear": ["reveal", "fadein", "show"],
    "disappear": ["fadeout", "hide", "vanish"],
    "black": ["dark", "screen", "fade"],
    "screen": ["display", "frame", "video"],
    "slow": ["gradual", "smooth", "soft"]
};


/* =========================================
   ELEMENTS
========================================= */

const languageToggle = document.getElementById("languageToggle");

const searchInput = document.getElementById("effectSearch");
const clearSearchButton = document.getElementById("clearSearch");

const categoryList = document.getElementById("categoryList");

const effectsGrid = document.getElementById("effectsGrid");

const effectsCount = document.getElementById("effectsCount");

const resultsTitle = document.getElementById("resultsTitle");
const resultsNumber = document.getElementById("resultsNumber");

const emptyState = document.getElementById("emptyState");
const noResults = document.getElementById("noResults");

const resetSearchButton = document.getElementById("resetSearch");

const effectModal = document.getElementById("effectModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

const modalVideo = document.getElementById("modalVideo");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalUsage = document.getElementById("modalUsage");


/* =========================================
   APPLICATION STATE
========================================= */

let currentLanguage = "ar";
let activeCategory = "all";
let currentSearch = "";

let currentVisibleEffects = [];

let mobileVideoObserver = null;


/* =========================================
   LANGUAGE SYSTEM
========================================= */

function setLanguage(language) {

    currentLanguage = translations[language] ? language : "ar";

    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.body.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.body.classList.toggle(
        "arabic",
        currentLanguage === "ar"
    );

    document.body.classList.toggle(
        "english",
        currentLanguage === "en"
    );


    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        const translatedText = translations[currentLanguage][key];

        if (translatedText !== undefined) {
            element.textContent = translatedText;
        }

    });


    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        const translatedText = translations[currentLanguage][key];

        if (translatedText !== undefined) {
            element.placeholder = translatedText;
        }

    });


    if (languageToggle) {

        languageToggle.textContent =
            currentLanguage === "ar" ? "EN" : "AR";

        languageToggle.setAttribute(
            "aria-label",
            translations[currentLanguage].languageLabel
        );

    }


    localStorage.setItem(
        "effectfinder-language",
        currentLanguage
    );


    renderCategories();
    renderEffects();

    console.log("Language changed:", currentLanguage);

}


const savedLanguage =
    localStorage.getItem("effectfinder-language") || "ar";

setLanguage(savedLanguage);


if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        const nextLanguage =
            currentLanguage === "ar" ? "en" : "ar";

        setLanguage(nextLanguage);

    });

}


/* =========================================
   TEXT NORMALIZATION
========================================= */

function normalizeText(text) {

    return String(text || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[\u064B-\u065F\u0670]/g, "")
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();

}


/* =========================================
   TOKENIZE TEXT
========================================= */

function tokenize(text) {

    return normalizeText(text)
        .split(" ")
        .filter(word => word.length > 1);

}


/* =========================================
   EXPAND SEARCH WORDS
========================================= */

function expandSearchWords(words) {

    const expanded = new Set(words);

    words.forEach(word => {

        Object.entries(searchSynonyms).forEach(([key, synonyms]) => {

            const normalizedKey = normalizeText(key);

            const normalizedSynonyms =
                synonyms.map(item => normalizeText(item));

            if (
                word === normalizedKey ||
                normalizedSynonyms.includes(word)
            ) {

                expanded.add(normalizedKey);

                normalizedSynonyms.forEach(synonym => {
                    expanded.add(synonym);
                });

            }

        });

    });

    return [...expanded];

}


/* =========================================
   GET EFFECT TEXT
========================================= */

function getEffectSearchText(effect) {

    const name =
        effect.name?.[currentLanguage] || "";

    const description =
        effect.description?.[currentLanguage] || "";

    const usage =
        effect.usage?.[currentLanguage] || "";

    const alternateName =
        effect.name?.[currentLanguage === "ar" ? "en" : "ar"] || "";

    const alternateDescription =
        effect.description?.[currentLanguage === "ar" ? "en" : "ar"] || "";

    const searchTerms =
        Array.isArray(effect.searchTerms)
            ? effect.searchTerms.join(" ")
            : "";

    return normalizeText([
        name,
        description,
        usage,
        alternateName,
        alternateDescription,
        searchTerms,
        effect.category
    ].join(" "));

}


/* =========================================
   SEARCH MATCH SCORE
========================================= */

function calculateMatchScore(query, effect) {

    const queryWords = tokenize(query);

    if (!queryWords.length) {
        return 0;
    }

    const expandedWords = expandSearchWords(queryWords);

    const effectText = getEffectSearchText(effect);

    const effectWords = new Set(tokenize(effectText));

    let matchedWords = 0;
    let directMatches = 0;


    expandedWords.forEach(word => {

        if (effectWords.has(word)) {
            matchedWords++;
        }

    });


    queryWords.forEach(word => {

        if (effectWords.has(word)) {
            directMatches++;
        }

    });


    const directScore =
        (directMatches / queryWords.length) * 70;

    const expandedScore =
        (matchedWords / expandedWords.length) * 30;


    let phraseBonus = 0;

    if (effectText.includes(normalizeText(query))) {
        phraseBonus = 15;
    }


    const finalScore = Math.min(
        100,
        directScore + expandedScore + phraseBonus
    );

    return Math.round(finalScore);

}


/* =========================================
   CATEGORY SYSTEM
========================================= */

function getCategoryName(category) {

    const categoryNames = {
        visual: "categoryVisual",
        lighting: "categoryLighting",
        transitions: "categoryTransitions",
        text: "categoryText",
        distortion: "categoryDistortion"
    };

    const key = categoryNames[category];

    if (!key) {
        return category;
    }

    return translations[currentLanguage][key];

}


function renderCategories() {

    if (!categoryList) return;

    categoryList.innerHTML = "";

    categories.forEach(category => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "category-button";

        if (activeCategory === category) {
            button.classList.add("active");
        }


        const categoryEffects =
            category === "all"
                ? effects
                : effects.filter(effect => effect.category === category);


        const categoryName =
            translations[currentLanguage][category];


        button.innerHTML = `
            <span>${categoryName}</span>
            <span class="category-count">${categoryEffects.length}</span>
        `;


        button.addEventListener("click", () => {

            activeCategory = category;

            renderCategories();
            renderEffects();

        });


        categoryList.appendChild(button);

    });

}


/* =========================================
   FILTER EFFECTS
========================================= */

function getFilteredEffects() {

    let filtered = [...effects];


    if (activeCategory !== "all") {

        filtered = filtered.filter(effect => {
            return effect.category === activeCategory;
        });

    }


    if (currentSearch.trim()) {

        filtered = filtered
            .map(effect => ({
                ...effect,
                matchScore: calculateMatchScore(currentSearch, effect)
            }))
            .filter(effect => effect.matchScore > 0)
            .sort((a, b) => b.matchScore - a.matchScore);

    }


    return filtered;

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(value) {

    return String(value || "").replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


/* =========================================
   CREATE EFFECT CARD
========================================= */

function createEffectCard(effect) {

    const name =
        effect.name?.[currentLanguage] || "Effect";

    const video =
        escapeHTML(effect.video);

    const categoryName =
        getCategoryName(effect.category);

    const card = document.createElement("article");

    card.className = "effect-card";

    card.tabIndex = 0;

    card.setAttribute("role", "button");

    card.setAttribute(
        "aria-label",
        `${name} - ${translations[currentLanguage].openEffect}`
    );


    card.innerHTML = `

        <div class="effect-preview">

            <video
                muted
                loop
                playsinline
                preload="metadata"
            ></video>

            <span class="preview-label">
                ${escapeHTML(categoryName)}
            </span>

        </div>

        <div class="effect-card-info">

            <span class="effect-card-category">
                ${escapeHTML(categoryName)}
            </span>

            <h3>${escapeHTML(name)}</h3>

            <span class="effect-card-open">
                ${translations[currentLanguage].openEffect}
                <span>←</span>
            </span>

        </div>

    `;


    const videoElement = card.querySelector("video");

    videoElement.src = video;


    card.addEventListener("click", () => {
        openEffectDetails(effect);
    });


    card.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            openEffectDetails(effect);

        }

    });


    // Desktop: play only while hovering

    const isTouchDevice =
        window.matchMedia("(hover: none)").matches;


    if (!isTouchDevice) {

        card.addEventListener("mouseenter", () => {

            videoElement.play().catch(() => {});

        });


        card.addEventListener("mouseleave", () => {

            videoElement.pause();

            videoElement.currentTime = 0;

        });

    }


    return card;

}


/* =========================================
   MOBILE VIDEO VISIBILITY
========================================= */

function setupMobileVideoObserver() {

    if (mobileVideoObserver) {

        mobileVideoObserver.disconnect();

        mobileVideoObserver = null;

    }


    const isTouchDevice =
        window.matchMedia("(hover: none)").matches;


    if (!isTouchDevice) return;


    mobileVideoObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            const video = entry.target;

            if (entry.isIntersecting) {

                video.play().catch(() => {});

            } else {

                video.pause();

                video.currentTime = 0;

            }

        });

    }, {
        threshold: 0.55
    });


    document
        .querySelectorAll(".effect-preview video")
        .forEach(video => {

            mobileVideoObserver.observe(video);

        });

}


/* =========================================
   RENDER EFFECTS
========================================= */

function renderEffects() {

    if (!effectsGrid) return;


    const filteredEffects = getFilteredEffects();

    currentVisibleEffects = filteredEffects;


    effectsGrid.innerHTML = "";


    // Update total effects count

    effectsCount.textContent =
        String(effects.length).padStart(2, "0");


    // Update results count

    resultsNumber.textContent =
        filteredEffects.length;


    // Update results heading

    resultsTitle.textContent =
        currentSearch.trim()
            ? translations[currentLanguage].searchResults
            : activeCategory === "all"
                ? translations[currentLanguage].allEffects
                : getCategoryName(activeCategory);


    // Update clear button

    clearSearchButton.hidden =
        !currentSearch.trim();


    // No effects have been added yet

    if (effects.length === 0) {

        emptyState.hidden = false;

        noResults.hidden = true;

        effectsGrid.hidden = true;

        return;

    }


    // Effects exist but search found nothing

    if (filteredEffects.length === 0) {

        emptyState.hidden = true;

        noResults.hidden = false;

        effectsGrid.hidden = true;

        return;

    }


    // Display matching effects

    emptyState.hidden = true;

    noResults.hidden = true;

    effectsGrid.hidden = false;


    filteredEffects.forEach(effect => {

        const card = createEffectCard(effect);

        effectsGrid.appendChild(card);

    });


    setupMobileVideoObserver();

}


/* =========================================
   SEARCH EVENTS
========================================= */

if (searchInput) {

    searchInput.addEventListener("input", event => {

        currentSearch = event.target.value;

        renderEffects();

    });

}


if (clearSearchButton) {

    clearSearchButton.addEventListener("click", () => {

        searchInput.value = "";

        currentSearch = "";

        renderEffects();

        searchInput.focus();

    });

}


if (resetSearchButton) {

    resetSearchButton.addEventListener("click", () => {

        searchInput.value = "";

        currentSearch = "";

        activeCategory = "all";

        renderCategories();

        renderEffects();

        searchInput.focus();

    });

}


/* =========================================
   EFFECT DETAILS
========================================= */

function openEffectDetails(effect) {

    if (!effectModal) return;


    const name =
        effect.name?.[currentLanguage] || "Effect";

    const description =
        effect.description?.[currentLanguage] || "";

    const usage =
        effect.usage?.[currentLanguage] || "";


    modalTitle.textContent = name;

    modalCategory.textContent =
        getCategoryName(effect.category);

    modalDescription.textContent = description;

    modalUsage.textContent = usage;


    modalVideo.src = effect.video;

    effectModal.hidden = false;

    document.body.style.overflow = "hidden";


    modalVideo.play().catch(() => {});

}


function closeEffectDetails() {

    if (!effectModal) return;

    modalVideo.pause();

    modalVideo.removeAttribute("src");

    modalVideo.load();

    effectModal.hidden = true;

    document.body.style.overflow = "";

}


if (modalClose) {

    modalClose.addEventListener("click", closeEffectDetails);

}


if (modalBackdrop) {

    modalBackdrop.addEventListener("click", closeEffectDetails);

}


document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !effectModal.hidden) {

        closeEffectDetails();

    }

});


/* =========================================
   NAVIGATION ACTIVE STATE
========================================= */

const navigationLinks =
    document.querySelectorAll(".nav-link");


navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* =========================================
   INITIALIZE
========================================= */

renderCategories();

renderEffects();

