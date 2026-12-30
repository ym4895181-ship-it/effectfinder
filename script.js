/* =========================================
   EFFECTFINDER - TRANSLATIONS
========================================= */

const dict = {
  ar: {
    home: "الرئيسية",
    library: "مكتبة المؤثرات",
    about: "عن الموقع",
    hero: "اكتشف عالم <span>المؤثرات البصرية.</span>",
    intro: "شاهد المؤثرات وتعرف على طريقة استخدامها في فيديوهاتك.",
    explore: "استكشف المكتبة",
    effects: "مؤثرات",
    search: "اوصف المؤثر الذي تبحث عنه...",
    hint: "صف ما تراه في الفيديو، وسنبحث عن أقرب المؤثرات لوصفك.",
    categories: "تصنيفات المؤثرات",
    uses: "تصفح حسب استخدامك",
    empty: "المزيد من المؤثرات قادم!",
    reset: "عرض جميع المؤثرات",
    aboutText: "مكتبة بصرية تساعد صناع المحتوى على اكتشاف مؤثرات الفيديو.",
    back: "← العودة للمكتبة",
    all: "الكل",
    visual: "المؤثرات البصرية",
    lighting: "الإضاءة",
    transitions: "الانتقالات",
    text: "النصوص والحركة",
    distortion: "التشويش والاهتزاز",
    games: "الألعاب",
    cinematic: "سينمائي",
    anime: "أنمي",
    ads: "إعلانات",
    social: "السوشيال ميديا",
    general: "عام",
    favorites: "المفضلة",
    results: "نتائج البحث",
    details: "عرض التفاصيل",
    usage: "متى وكيف تستخدمه؟",
    similar: "مؤثرات مشابهة",
    noSimilar: "لا توجد مؤثرات مشابهة متاحة حاليًا.",
    noResults: "لم نعثر على مؤثر مناسب.",
    noFavorites: "لم تضف أي مؤثرات إلى المفضلة بعد.",
    copy: "نسخ الاسم الإنجليزي",
    copied: "تم النسخ!",
    share: "مشاركة الرابط",
    copiedLink: "تم نسخ الرابط!",
    added: "إضافة للمفضلة",
    removed: "إزالة من المفضلة",
    notFound: "المؤثر غير موجود.",
    copyError: "لم يتم النسخ، حاول مرة أخرى."
  },

  en: {
    home: "Home",
    library: "Effects Library",
    about: "About",
    hero: "Discover the Art of <span>Visual Effects.</span>",
    intro: "Watch effects and learn how to use them in your videos.",
    explore: "Explore Library",
    effects: "EFFECTS",
    search: "Describe the effect you're looking for...",
    hint: "Describe what you see in a video, and we'll find the closest matching effects.",
    categories: "Effect Categories",
    uses: "Browse by usage",
    empty: "More effects are coming!",
    reset: "Show All Effects",
    aboutText: "A visual library helping creators discover video effects.",
    back: "← Back to Library",
    all: "All",
    visual: "Visual Effects",
    lighting: "Lighting",
    transitions: "Transitions",
    text: "Text & Motion",
    distortion: "Distortion & Glitch",
    games: "Games",
    cinematic: "Cinematic",
    anime: "Anime",
    ads: "Advertising",
    social: "Social Media",
    general: "General",
    favorites: "Favorites",
    results: "Search Results",
    details: "View Details",
    usage: "When and how to use it?",
    similar: "Similar Effects",
    noSimilar: "No similar effects are available yet.",
    noResults: "No matching effects found.",
    noFavorites: "You have not added any favorites yet.",
    copy: "Copy English Name",
    copied: "Copied!",
    share: "Share Link",
    copiedLink: "Link copied!",
    added: "Add to favorites",
    removed: "Remove from favorites",
    notFound: "Effect not found.",
    copyError: "Copy failed. Please try again."
  }
};

/* =========================================
   EFFECT DATA
========================================= */

const effects = [

  {
    id: "fade-in",

    category: "transitions",

    addedAt: "2026-12-30",

    uses: [
      "general",
      "cinematic",
      "anime",
      "games",
      "ads",
      "social"
    ],

    similar: [
      "flash",
      "fade-out",
      "cross-dissolve",
      "film-burn"
    ],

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
      "المشهد يبدأ بالظلام",
      "black screen",
      "gradual appearance",
      "gradual reveal",
      "fade from black",
      "fade from darkness",
      "slow reveal",
      "smooth reveal",
      "cinematic fade",
      "darkness to light",
      "black to image"
    ]
  },

  {
    id: "flash",

    category: "lighting",

    addedAt: "2026-12-30",

    uses: [
      "games",
      "anime",
      "ads",
      "social",
      "general"
    ],

    similar: [
      "fade-in",
      "fade-out",
      "film-burn"
    ],

    name: {
      ar: "الوميض",
      en: "Flash"
    },

    video: "https://raw.githubusercontent.com/ym4895181-ship-it/effectfinder/main/InShot_20261230_203923378.mp4",

    description: {
      ar: "ظهور مفاجئ وسريع للصورة أو المشهد على هيئة وميض. يُعرف هذا التأثير باسم Flash.",
      en: "A sudden and quick flash appearance of an image or scene. This effect is known as Flash."
    },

    usage: {
      ar: "يُستخدم للفت انتباه المشاهد في لحظة مهمة، أو للانتقال بشكل مفاجئ وسريع بين المشاهد، خصوصًا في فيديوهات الألعاب والأنمي والإعلانات.",
      en: "Used to grab the viewer's attention at an important moment, or to transition suddenly and quickly between scenes, especially in gaming, anime, and advertising videos."
    },

    searchTerms: [
      "flash",
      "الوميض",
      "وميض",
      "فلاش",
      "ظهور مفاجئ",
      "ظهور سريع",
      "الصورة تظهر فجأة",
      "المشهد يظهر فجأة",
      "ومضة",
      "ومضة ضوء",
      "ضوء مفاجئ",
      "إضاءة مفاجئة",
      "انتقال مفاجئ",
      "انتقال سريع",
      "لفت الانتباه",
      "sudden appearance",
      "quick appearance",
      "sudden flash",
      "flash of light",
      "light flash",
      "bright flash",
      "sudden transition",
      "quick transition",
      "attention"
    ]
  }

];

/* =========================================
   CATEGORIES AND USAGES
========================================= */

const categories = [
  "all",
  "visual",
  "lighting",
  "transitions",
  "text",
  "distortion"
];

const uses = [
  "games",
  "cinematic",
  "anime",
  "ads",
  "social",
  "general"
];

/* =========================================
   SEARCH SYNONYMS
========================================= */

const synonyms = {

  "ظهور": ["يظهر", "تظهر", "ظهرت", "يبدأ", "بداية", "انكشاف"],
  "اختفاء": ["يختفي", "تختفي", "اختفى", "نهاية", "ينتهي"],
  "تدريجي": ["تدريجيا", "ببطء", "بالتدريج"],
  "سواد": ["أسود", "سوداء", "ظلام", "معتم"],
  "ضوء": ["إضاءة", "نور", "إنارة", "لمعان"],
  "سطوع": ["مضيء", "منير", "إضاءة"],
  "اهتزاز": ["يرتجف", "رجفة", "هزة", "يهتز"],
  "تشويش": ["خلل", "جليتش", "تقطيع", "اضطراب"],
  "حركة": ["تحريك", "متحرك", "يتحرك"],
  "انتقال": ["تحول", "تغيير", "مشهد جديد"],
  "صورة": ["فيديو", "مشهد", "لقطة"],
  "تلاشي": ["اختفاء", "ظهور", "تدريجي"],
  "وميض": ["فلاش", "ومضة", "يومض", "مفاجئ"],
  "مفاجئ": ["فجأة", "سريع", "وميض"],

  "fade": ["fadein", "fadeout", "transition", "gradual"],
  "glow": ["light", "lighting", "brightness", "shine"],
  "light": ["glow", "lighting", "brightness", "flash"],
  "flash": ["light", "sudden", "quick", "bright"],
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
   HELPERS AND STATE
========================================= */

const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

let lang = readStorage("effectfinder-language", "ar");

if (!dict[lang]) lang = "ar";

let favorites = new Set(
  readStorage("effectfinder-favorites", [])
);

let category = "all";
let use = "all";
let query = "";
let current = null;
let observer = null;

const t = key => dict[lang][key] || key;

/* =========================================
   LANGUAGE
========================================= */

function setLanguage(value) {

  lang = value;

  saveStorage("effectfinder-language", lang);

  document.documentElement.lang = lang;

  document.documentElement.dir =
    lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-t]").forEach(element => {

    const value = t(element.dataset.t);

    if (element.dataset.t === "hero") {
      element.innerHTML = value;
    } else {
      element.textContent = value;
    }

  });

  document.querySelectorAll("[data-ph]").forEach(element => {
    element.placeholder = t(element.dataset.ph);
  });

  $("languageToggle").textContent =
    lang === "ar" ? "EN" : "AR";

  $("languageToggle").setAttribute(
    "aria-label",
    lang === "ar" ? "Switch to English" : "التبديل إلى العربية"
  );

  render();
  route(false);

}

$("languageToggle").onclick = () => {
  setLanguage(lang === "ar" ? "en" : "ar");
};

/* =========================================
   SMART SEARCH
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

function calculateScore(effect) {

  const q = normalizeText(query);

  if (!q) return 1;

  const words = q.split(" ").filter(word => word.length > 1);

  if (!words.length) return 0;

  const expanded = new Set(words);

  words.forEach(word => {

    Object.entries(synonyms).forEach(([key, values]) => {

      const group = [key, ...values].map(normalizeText);

      if (group.includes(word)) {
        group.forEach(item => expanded.add(item));
      }

    });

  });

  const text = normalizeText([
    Object.values(effect.name),
    Object.values(effect.description),
    Object.values(effect.usage),
    effect.searchTerms,
    effect.category,
    effect.uses
  ].flat(Infinity).join(" "));

  const tokens = new Set(text.split(" "));

  const direct = words.filter(word => tokens.has(word)).length;

  const extra = [...expanded].filter(
    word => tokens.has(word)
  ).length;

  return (
    direct / words.length * 70 +
    extra / expanded.size * 30 +
    (text.includes(q) ? 15 : 0)
  );

}

/* =========================================
   NEW BADGE
========================================= */

function isNew(effect) {

  if (!effect.addedAt) return false;

  const date = Date.parse(effect.addedAt + "T00:00:00");

  const age = Date.now() - date;

  return age >= 0 && age < 30 * 86400000;

}

/* =========================================
   EFFECT URL
========================================= */

function effectURL(id) {

  const url = new URL(location.href);

  url.hash = "";

  url.searchParams.set("effect", id);

  return url.href;

}

/* =========================================
   FILTER BUTTONS
========================================= */

function filterButtons(id, items, active, onSelect, counts) {

  const box = $(id);

  box.replaceChildren();

  items.forEach(key => {

    const button = document.createElement("button");

    button.className = key === active ? "active" : "";

    button.setAttribute("aria-pressed", key === active);

    button.innerHTML =
      escapeHTML(t(key)) +
      (counts
        ? `<span class="category-count">${counts(key)}</span>`
        : "");

    button.onclick = () => onSelect(key);

    box.append(button);

  });

}

/* =========================================
   FAVORITES
========================================= */

function favoriteButton(effect, className = "") {

  const button = document.createElement("button");

  const update = () => {

    const saved = favorites.has(effect.id);

    button.className =
      "favorite " + className + (saved ? " active" : "");

    button.textContent = saved ? "♥" : "♡";

    button.setAttribute("aria-pressed", saved);

    button.setAttribute(
      "aria-label",
      t(saved ? "removed" : "added")
    );

    button.title = t(saved ? "removed" : "added");

  };

  update();

  button.onclick = event => {

    event.preventDefault();
    event.stopPropagation();

    if (favorites.has(effect.id)) {
      favorites.delete(effect.id);
    } else {
      favorites.add(effect.id);
    }

    saveStorage(
      "effectfinder-favorites",
      [...favorites]
    );

    render();

    if (current) {
      update();
    }

  };

  return button;

}

/* =========================================
   CREATE EFFECT CARD
========================================= */

function createCard(effect) {

  const card = document.createElement("article");

  card.className = "effect-card";

  card.innerHTML = `

    <a href="${escapeHTML(effectURL(effect.id))}">

      <div class="effect-preview">

        <video
          muted
          loop
          playsinline
          preload="metadata"
          src="${escapeHTML(effect.video)}"
        ></video>

        <span class="preview-label">
          ${escapeHTML(t(effect.category))}
        </span>

        ${isNew(effect)
          ? '<span class="new-badge">NEW</span>'
          : ""}

      </div>

      <div class="effect-card-info">

        <span class="effect-card-category">
          ${escapeHTML(t(effect.category))}
        </span>

        <h3>${escapeHTML(effect.name[lang])}</h3>

        <span class="effect-card-open">
          ${escapeHTML(t("details"))} ←
        </span>

      </div>

    </a>

  `;

  card.append(
    favoriteButton(effect, "card-favorite")
  );

  const video = card.querySelector("video");

  if (matchMedia("(hover:hover)").matches) {

    card.addEventListener("mouseenter", () => {
      video.play().catch(() => {});
    });

    card.addEventListener("mouseleave", () => {
      video.pause();

      try {
        video.currentTime = 0;
      } catch {}
    });

  }

  return card;

}

/* =========================================
   MOBILE VIDEO OBSERVER
========================================= */

function observeVideos() {

  observer?.disconnect();

  if (!matchMedia("(hover:none)").matches) return;

  if (!("IntersectionObserver" in window)) return;

  observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      const video = entry.target;

      if (entry.isIntersecting) {

        video.play().catch(() => {});

      } else {

        video.pause();

        try {
          video.currentTime = 0;
        } catch {}

      }

    });

  }, {
    threshold: 0.55
  });

  document
    .querySelectorAll(".effect-preview video")
    .forEach(video => observer.observe(video));

}

/* =========================================
   RENDER EFFECTS
========================================= */

function render() {

  filterButtons(
    "categoryList",
    [...categories, "favorites"],
    category,

    key => {
      category = key;
      render();
    },

    key => {

      if (key === "all") return effects.length;

      if (key === "favorites") {
        return effects.filter(
          effect => favorites.has(effect.id)
        ).length;
      }

      return effects.filter(
        effect => effect.category === key
      ).length;

    }
  );

  filterButtons(
    "usageList",
    ["all", ...uses],
    use,

    key => {
      use = key;
      render();
    }
  );

  const filtered = effects
    .filter(effect => {

      const categoryMatch =
        category === "all" ||
        (category === "favorites"
          ? favorites.has(effect.id)
          : effect.category === category);

      const useMatch =
        use === "all" ||
        effect.uses?.includes(use);

      return categoryMatch && useMatch;

    })
    .map(effect => ({
      effect,
      score: calculateScore(effect)
    }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.effect);

  $("effectsCount").textContent =
    String(effects.length).padStart(2, "0");

  $("resultsNumber").textContent = filtered.length;

  $("resultsTitle").textContent =
    query.trim()
      ? t("results")
      : category === "favorites"
        ? t("favorites")
        : use !== "all"
          ? t(use)
          : t(category);

  $("clearSearch").hidden = !query.trim();

  $("effectsGrid").replaceChildren();

  $("effectsGrid").hidden = !filtered.length;

  $("emptyState").hidden = !!effects.length;

  $("noResults").hidden =
    !!filtered.length || !effects.length;

  $("noResultsText").textContent =
    category === "favorites" && !query
      ? t("noFavorites")
      : t("noResults");

  filtered.forEach(effect => {
    $("effectsGrid").append(createCard(effect));
  });

  observeVideos();

}

/* =========================================
   SEARCH EVENTS
========================================= */

$("effectSearch").oninput = event => {
  query = event.target.value;
  render();
};

$("clearSearch").onclick = () => {
  $("effectSearch").value = "";
  query = "";
  render();
  $("effectSearch").focus();
};

$("resetSearch").onclick = () => {
  $("effectSearch").value = "";
  query = "";
  category = "all";
  use = "all";
  render();
  $("effectSearch").focus();
};

/* =========================================
   COPY BUTTONS
========================================= */

function notify(button, text) {

  button.textContent = text;

  setTimeout(() => {

    if (button.isConnected) {
      button.textContent = button.dataset.label;
    }

  }, 1600);

}

async function copyText(text, button, successKey) {

  try {

    await navigator.clipboard.writeText(text);

  } catch {

    try {

      const input = document.createElement("textarea");

      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";

      document.body.append(input);

      input.select();

      const success = document.execCommand("copy");

      input.remove();

      if (!success) throw new Error();

    } catch {

      notify(button, t("copyError"));

      return;

    }

  }

  notify(button, t(successKey));

}

function actionButton(label, callback) {

  const button = document.createElement("button");

  button.textContent = t(label);

  button.dataset.label = t(label);

  button.onclick = () => callback(button);

  return button;

}

/* =========================================
   INDEPENDENT EFFECT PAGE
========================================= */

function route(scroll = true) {

  const id = new URL(location.href)
    .searchParams.get("effect");

  current = id
    ? effects.find(effect => effect.id === id) || null
    : null;

  $("homeView").hidden = Boolean(id);

  $("detailView").hidden = !id;

  document.title = current
    ? current.name[lang] + " | EffectFinder"
    : "EffectFinder";

  if (!id) {

    document
      .querySelectorAll("#detailView video")
      .forEach(video => {
        video.pause();
        video.removeAttribute("src");
        video.load();
      });

    if (scroll) window.scrollTo(0, 0);

    return;

  }

  const box = $("detailContent");

  box.replaceChildren();

  if (!current) {
    box.textContent = t("notFound");
    return;
  }

  const effect = current;

  const layout = document.createElement("div");

  layout.className = "detail-layout";

  layout.innerHTML = `

    <video
      class="detail-video"
      src="${escapeHTML(effect.video)}"
      controls
      playsinline
      preload="metadata"
    ></video>

    <div class="detail-info">

      <span class="tag">
        ${escapeHTML(t(effect.category))}
      </span>

      <h1>${escapeHTML(effect.name[lang])}</h1>

      <p>${escapeHTML(effect.description[lang])}</p>

      <h3>${escapeHTML(t("usage"))}</h3>

      <p>${escapeHTML(effect.usage[lang])}</p>

      <div class="tags">

        ${(effect.uses || []).map(item => `
          <span class="tag">
            ${escapeHTML(t(item))}
          </span>
        `).join("")}

      </div>

      <div class="detail-actions"></div>

    </div>

  `;

  box.append(layout);

  const actions = layout.querySelector(".detail-actions");

  actions.append(
    favoriteButton(effect),

    actionButton("copy", button => {
      copyText(effect.name.en, button, "copied");
    }),

    actionButton("share", button => {
      copyText(effectURL(effect.id), button, "copiedLink");
    })
  );

  const video = layout.querySelector("video");

  video.play().catch(() => {});

  /* Similar Effects */

  const section = document.createElement("section");

  section.className = "similar";

  section.innerHTML = `
    <h2>${escapeHTML(t("similar"))}</h2>
  `;

  const similar = effects.filter(item => {

    if (item.id === effect.id) return false;

    return (
      (effect.similar || []).includes(item.id) ||
      item.category === effect.category
    );

  });

  if (similar.length) {

    const grid = document.createElement("div");

    grid.className = "grid";

    similar.forEach(item => {
      grid.append(createCard(item));
    });

    section.append(grid);

  } else {

    const message = document.createElement("p");

    message.className = "muted";

    message.textContent = t("noSimilar");

    section.append(message);

  }

  box.append(section);

  observeVideos();

  if (scroll) window.scrollTo(0, 0);

}

/* =========================================
   NAVIGATION
========================================= */

$("backButton").onclick = () => {

  const url = new URL(location.href);

  url.searchParams.delete("effect");

  url.hash = "library";

  location.href = url.href;

};

window.addEventListener("popstate", () => {
  route();
});

/* =========================================
   INITIALIZE
========================================= */

setLanguage(lang);
