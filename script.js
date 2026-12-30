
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
        comingSoon: "قريبًا",
        comingDescription: "المزيد من المؤثرات قادم!",
        comingSubtitle: "نحن نجهّز شيئًا إبداعيًا. ترقّب أول مجموعة من المؤثرات.",
        aboutLabel: "عن EFFECTFINDER",
        aboutTitle: "افهم المؤثرات.",
        aboutHighlight: "اصنع فيديوهات أفضل.",
        aboutDescription: "EffectFinder مكتبة بصرية تساعد صُنّاع المحتوى على اكتشاف مؤثرات الفيديو وفهم كيفية استخدامها في مشاريعهم.",
        footerText: "اكتشف. استكشف. أبدع.",
        copyright: "© 2026 EffectFinder. جميع الحقوق محفوظة."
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
        comingSoon: "Coming Soon",
        comingDescription: "More Effects Are Coming!",
        comingSubtitle: "We're preparing something creative. Stay tuned for the first collection.",
        aboutLabel: "ABOUT EFFECTFINDER",
        aboutTitle: "Understand Effects.",
        aboutHighlight: "Create Better Videos.",
        aboutDescription: "EffectFinder is a visual library designed to help creators discover video effects and understand how to use them in their projects.",
        footerText: "Discover. Explore. Create.",
        copyright: "© 2026 EffectFinder. All rights reserved."
    }
};

const languageToggle = document.getElementById("languageToggle");

function setLanguage(language) {
    const selectedLanguage = translations[language] ? language : "ar";

    document.documentElement.lang = selectedLanguage;
    document.documentElement.dir = selectedLanguage === "ar" ? "rtl" : "ltr";

    document.body.dir = selectedLanguage === "ar" ? "rtl" : "ltr";

    document.body.classList.toggle("arabic", selectedLanguage === "ar");
    document.body.classList.toggle("english", selectedLanguage === "en");

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[selectedLanguage][key]) {
            element.textContent = translations[selectedLanguage][key];
        }
    });

    if (languageToggle) {
        languageToggle.textContent = selectedLanguage === "ar" ? "EN" : "AR";
        languageToggle.setAttribute(
            "aria-label",
            selectedLanguage === "ar" ? "Switch to English" : "التبديل إلى العربية"
        );
    }

    localStorage.setItem("effectfinder-language", selectedLanguage);
}

const savedLanguage = localStorage.getItem("effectfinder-language") || "ar";

setLanguage(savedLanguage);

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const currentLanguage = document.documentElement.lang;
        const nextLanguage = currentLanguage === "ar" ? "en" : "ar";

        setLanguage(nextLanguage);
    });
}

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigationLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

console.log("EffectFinder language system is ready!");
