const dict = {
  ar: {
    brand:"أثر",
    home:"الرئيسية",
    library:"مكتبة المؤثرات",
    about:"عن الموقع",
    aboutBrand:"أثر",
    hero:"اكتشف عالم <span>المؤثرات البصرية.</span>",
    intro:"شاهد المؤثرات وتعرف على طريقة استخدامها في فيديوهاتك.",
    explore:"استكشف المكتبة",
    effects:"مؤثرات",
    search:"اوصف المؤثر الذي تبحث عنه...",
    hint:"صف ما تراه في الفيديو، وسنبحث عن أقرب المؤثرات لوصفك.",
    categories:"تصنيفات المؤثرات",
    uses:"تصفح حسب استخدامك",
    empty:"المزيد من المؤثرات قادم!",
    reset:"عرض جميع المؤثرات",
    requestTitle:"مش لاقي المؤثر اللي بتدور عليه؟",
    requestText:"اوصفه لنا، وهنحاول نضيفه للمكتبة قريب.",
    requestButton:"اطلب مؤثر",
    aboutText:"مكتبة بصرية تساعد صناع المحتوى على اكتشاف مؤثرات الفيديو.",
    back:"← العودة للمكتبة",
    all:"الكل",
    visual:"المؤثرات البصرية",
    lighting:"الإضاءة",
    transitions:"الانتقالات",
    text:"النصوص والحركة",
    distortion:"التشويش والاهتزاز",
    games:"الألعاب",
    cinematic:"سينمائي",
    anime:"أنمي",
    ads:"إعلانات",
    social:"السوشيال ميديا",
    general:"عام",
    favorites:"المفضلة",
    results:"نتائج البحث",
    details:"عرض التفاصيل",
    usage:"متى وكيف تستخدمه؟",
    similar:"مؤثرات مشابهة",
    noSimilar:"لا توجد مؤثرات مشابهة متاحة حاليًا.",
    noResults:"لم نعثر على مؤثر مناسب.",
    noFavorites:"لم تضف أي مؤثرات إلى المفضلة بعد.",
    copy:"نسخ الاسم الإنجليزي",
    copied:"تم النسخ!",
    share:"مشاركة الرابط",
    copiedLink:"تم نسخ الرابط!",
    added:"إضافة للمفضلة",
    removed:"إزالة من المفضلة",
    notFound:"المؤثر غير موجود.",
    copyError:"لم يتم النسخ، حاول مرة أخرى."
  },

  en: {
    brand:"Athar",
    home:"Home",
    library:"Effects Library",
    about:"About",
    aboutBrand:"Athar",
    hero:"Discover the Art of <span>Visual Effects.</span>",
    intro:"Watch effects and learn how to use them in your videos.",
    explore:"Explore Library",
    effects:"EFFECTS",
    search:"Describe the effect you're looking for...",
    hint:"Describe what you see in a video, and we'll find the closest matching effects.",
    categories:"Effect Categories",
    uses:"Browse by usage",
    empty:"More effects are coming!",
    reset:"Show All Effects",
    requestTitle:"Can't find the effect you're looking for?",
    requestText:"Describe it to us, and we'll try to add it to the library soon.",
    requestButton:"Request an Effect",
    aboutText:"A visual library helping creators discover video effects.",
    back:"← Back to Library",
    all:"All",
    visual:"Visual Effects",
    lighting:"Lighting",
    transitions:"Transitions",
    text:"Text & Motion",
    distortion:"Distortion & Glitch",
    games:"Games",
    cinematic:"Cinematic",
    anime:"Anime",
    ads:"Advertising",
    social:"Social Media",
    general:"General",
    favorites:"Favorites",
    results:"Search Results",
    details:"View Details",
    usage:"When and how to use it?",
    similar:"Similar Effects",
    noSimilar:"No similar effects are available yet.",
    noResults:"No matching effects found.",
    noFavorites:"You have not added any favorites yet.",
    copy:"Copy English Name",
    copied:"Copied!",
    share:"Share Link",
    copiedLink:"Link copied!",
    added:"Add to favorites",
    removed:"Remove from favorites",
    notFound:"Effect not found.",
    copyError:"Copy failed. Please try again."
  }
};

const videoBase =
  "https://raw.githubusercontent.com/ym4895181-ship-it/effectfinder/main/";

const effects = [
  {
    id:"fade-in",
    category:"transitions",
    addedAt:"2026-12-30",
    uses:["general","cinematic","anime","games","ads","social"],
    similar:["flash"],
    name:{ar:"Fade In - ظهور تدريجي",en:"Fade In"},
    video:videoBase+"video5884364542825211002.mp4",
    description:{
      ar:"يبدأ المشهد بشاشة سوداء، ثم تظهر الصورة تدريجيًا من الظلام حتى تصبح واضحة بالكامل. يُعرف هذا التأثير باسم Fade In.",
      en:"The scene starts with a black screen, then the image gradually appears from darkness until it becomes fully visible."
    },
    usage:{
      ar:"يُستخدم غالبًا في بداية الفيديو أو عند بداية مشهد جديد، إذ يقدم الصورة بطريقة ناعمة وسينمائية بدلًا من ظهورها بشكل مفاجئ.",
      en:"Used at the beginning of a video or new scene to introduce the image smoothly and cinematically."
    },
    searchTerms:[
      "fade in","fade-in","fadein","ظهور تدريجي",
      "الصورة تظهر تدريجيا","الصورة تظهر من الظلام",
      "شاشة سوداء ثم تظهر الصورة","بداية سوداء",
      "تلاشي من الأسود","انتقال من الأسود",
      "ظهور بطيء","ظهور ناعم",
      "black screen","gradual appearance",
      "gradual reveal","fade from black",
      "fade from darkness","slow reveal",
      "smooth reveal","cinematic fade",
      "darkness to light","black to image"
    ]
  },

  {
    id:"flash",
    category:"lighting",
    addedAt:"2026-12-30",
    uses:["games","anime","ads","social","general"],
    similar:["fade-in"],
    name:{ar:"Flash - الوميض",en:"Flash"},
    video:videoBase+"flash.mp4",
    description:{
      ar:"ظهور مفاجئ وسريع للصورة أو المشهد على هيئة وميض. يُعرف هذا التأثير باسم Flash.",
      en:"A sudden and quick flash appearance of an image or scene."
    },
    usage:{
      ar:"يُستخدم للفت انتباه المشاهد في لحظة مهمة، أو للانتقال بشكل مفاجئ وسريع بين المشاهد، خصوصًا في فيديوهات الألعاب والأنمي والإعلانات.",
      en:"Used to grab attention or transition quickly between scenes."
    },
    searchTerms:[
      "flash","الوميض","وميض","فلاش",
      "ظهور مفاجئ","ظهور سريع",
      "الصورة تظهر فجأة","المشهد يظهر فجأة",
      "ومضة","ومضة ضوء","ضوء مفاجئ",
      "إضاءة مفاجئة","انتقال مفاجئ",
      "sudden appearance","quick appearance",
      "sudden flash","flash of light",
      "bright flash","quick transition"
    ]
  },

  {
    id:"glitch",
    category:"distortion",
    addedAt:"2026-12-30",
    uses:["games","anime","ads","social"],
    similar:["rgb","noise"],
    name:{ar:"Glitch - التشويش الرقمي",en:"Glitch"},
    video:videoBase+"glitch.mp4",
    description:{
      ar:"تتقطع الصورة وتضطرب للحظة، وتظهر فيها خطوط وانفصال في الألوان كأن خللًا رقميًا أصاب الفيديو.",
      en:"The image breaks up and distorts for a moment, creating a digital error effect."
    },
    usage:{
      ar:"يُستخدم في الانتقالات السريعة والمشاهد التقنية وفيديوهات الألعاب والأنمي، لإضافة إحساس بالخلل أو التوتر أو الطاقة.",
      en:"Used in fast transitions, tech scenes, gaming and anime videos."
    },
    searchTerms:[
      "glitch","جليتش","تشويش رقمي",
      "الصورة تقطع","تقطيع الصورة",
      "خلل في الفيديو","اضطراب الصورة",
      "خطوط في الصورة","انفصال الألوان",
      "تلفزيون خربان","شاشة خربانة",
      "digital error","image distortion",
      "screen distortion","tv glitch",
      "color split","distortion"
    ]
  },

  {
    id:"shake",
    category:"distortion",
    addedAt:"2026-12-30",
    uses:["games","anime","ads","social"],
    similar:["glitch"],
    name:{ar:"Shake - الاهتزاز",en:"Shake"},
    video:videoBase+"shake.mp4",
    description:{
      ar:"تهتز الصورة بسرعة في اتجاهات مختلفة، فيبدو المشهد وكأن الكاميرا ترتجف.",
      en:"The image shakes rapidly in different directions, making the camera appear to tremble."
    },
    usage:{
      ar:"يُستخدم لإبراز اللحظات القوية والحركة السريعة، خصوصًا في فيديوهات الألعاب والأنمي.",
      en:"Used to emphasize powerful moments and movement in fast-paced edits."
    },
    searchTerms:[
      "shake","شيك","الاهتزاز","اهتزاز",
      "اهتزاز الشاشة","الشاشة تهتز",
      "الصورة تهتز","رجفة","هزة",
      "اهتزاز الكاميرا","camera shake",
      "screen shake","shaking",
      "vibration","trembling","jitter"
    ]
  },

  {
    id:"blur",
    category:"visual",
    addedAt:"2026-12-30",
    uses:["cinematic","ads","social","general"],
    similar:["moment","soul"],
    name:{ar:"Blur - الضبابية",en:"Blur"},
    video:videoBase+"blur.mp4",
    description:{
      ar:"تصبح الصورة ضبابية وغير واضحة التفاصيل، فتبدو وكأنها خارج نطاق التركيز.",
      en:"The image becomes blurry and loses its details, looking out of focus."
    },
    usage:{
      ar:"يُستخدم لإخفاء الخلفية أو الانتقال بين المشاهد أو توجيه الانتباه إلى عنصر معين.",
      en:"Used to hide backgrounds, transition between scenes or direct attention."
    },
    searchTerms:[
      "blur","بلور","الضبابية","ضبابية",
      "صورة ضبابية","الصورة غير واضحة",
      "عدم وضوح","خارج التركيز",
      "تمويه","غباش","blurry",
      "out of focus","defocus",
      "soft focus","unfocused"
    ]
  },

  {
    id:"noise",
    category:"distortion",
    addedAt:"2026-12-30",
    uses:["cinematic","games","anime","social"],
    similar:["glitch","rgb"],
    name:{ar:"Noise - حبيبات التشويش",en:"Noise"},
    video:videoBase+"noise.mp4",
    description:{
      ar:"تظهر على الصورة حبيبات وخطوط تشويش تشبه تشويش شاشات التلفاز القديمة.",
      en:"Grain and interference lines appear over the image, resembling old television static."
    },
    usage:{
      ar:"يُستخدم لإضافة طابع قديم أو سينمائي إلى الفيديو، أو لمحاكاة تسجيلات الكاميرات القديمة.",
      en:"Used to create a vintage or cinematic appearance."
    },
    searchTerms:[
      "noise","نويز","حبيبات التشويش",
      "تشويش","حبيبات","تشويش تلفزيون",
      "شاشة قديمة","نقط على الصورة",
      "خطوط تشويش","grain","film grain",
      "tv static","static","old tv"
    ]
  },

  {
    id:"rgb",
    category:"distortion",
    addedAt:"2026-12-30",
    uses:["games","anime","ads","social"],
    similar:["glitch","noise"],
    name:{ar:"RGB - انفصال الألوان",en:"RGB"},
    video:videoBase+"rgb.mp4",
    description:{
      ar:"تنفصل ألوان الصورة عن بعضها، فيظهر حول العناصر ظلال حمراء وزرقاء وخضراء.",
      en:"The colors of the image separate, creating red, blue and green shadows."
    },
    usage:{
      ar:"يُستخدم في فيديوهات الألعاب والأنمي والمونتاج السريع لإضافة طاقة بصرية وطابع رقمي.",
      en:"Used to add digital style and visual energy to fast-paced edits."
    },
    searchTerms:[
      "rgb","انفصال الألوان","ألوان منفصلة",
      "ظل أحمر وأزرق","أحمر وأزرق",
      "تشويش ألوان","ألوان الصورة منفصلة",
      "color separation","rgb split",
      "chromatic aberration","color split"
    ]
  },

  {
    id:"soul",
    category:"visual",
    addedAt:"2026-12-30",
    uses:["anime","games","social","cinematic"],
    similar:["fade-in","blur"],
    name:{ar:"Soul - خروج الروح",en:"Soul"},
    video:videoBase+"soul.mp4",
    description:{
      ar:"تخرج نسخة شفافة من الصورة أو الشخصية وتبتعد عنها ثم تتلاشى، وكأن الروح تغادر الجسد.",
      en:"A transparent copy of the character moves away and fades."
    },
    usage:{
      ar:"يُستخدم في المشاهد الدرامية والخيالية وفيديوهات الأنمي للتعبير عن الصدمة أو خروج الروح.",
      en:"Used in dramatic and fantasy scenes to create a ghost-like effect."
    },
    searchTerms:[
      "soul","سول","خروج الروح",
      "الروح تخرج","نسخة شفافة",
      "شبح يخرج","روح الشخصية",
      "صورة شفافة تبتعد",
      "ghost copy","transparent copy",
      "soul leaving body","spirit","ghost"
    ]
  },

  {
    id:"moment",
    category:"visual",
    addedAt:"2026-12-30",
    uses:["social","ads","general","cinematic"],
    similar:["blur"],
    name:{ar:"Moment - إطار اللحظة",en:"Moment"},
    video:videoBase+"moment.mp4",
    description:{
      ar:"تظهر الصورة داخل إطار أبيض يشبه الصور المطبوعة، بينما تكون الخلفية ضبابية.",
      en:"The image appears inside a white printed-photo frame with a blurred background."
    },
    usage:{
      ar:"يُستخدم لإبراز لحظة أو ذكرى معينة داخل الفيديو، خصوصًا في فيديوهات السوشيال ميديا.",
      en:"Used to highlight a special moment or memory."
    },
    searchTerms:[
      "moment","مومنت","إطار اللحظة",
      "إطار صورة","صورة داخل إطار",
      "إطار أبيض","صورة مطبوعة",
      "ذكرى","لحظة","photo frame",
      "white frame","polaroid",
      "printed photo","memory"
    ]
  }
];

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

const synonyms = {
  "ظهور":["يظهر","تظهر","بداية","انكشاف"],
  "اختفاء":["يختفي","تختفي","نهاية"],
  "تدريجي":["تدريجيا","ببطء"],
  "سواد":["أسود","سوداء","ظلام"],
  "ضوء":["إضاءة","نور","لمعان"],
  "اهتزاز":["رجفة","هزة","يهتز"],
  "تشويش":["خلل","جليتش","تقطيع"],
  "حركة":["تحريك","يتحرك"],
  "انتقال":["تحول","تغيير"],
  "صورة":["فيديو","مشهد","لقطة"],
  "وميض":["فلاش","ومضة","مفاجئ"],
  "ضبابية":["تمويه","غباش"],
  "ألوان":["لون","أحمر","أزرق"],
  "روح":["شبح","شفافة"],
  "إطار":["ذكرى","لحظة"],
  "fade":["fadein","transition","gradual"],
  "light":["glow","lighting","flash"],
  "flash":["light","sudden","bright"],
  "blur":["soft","focus"],
  "glitch":["distortion","error","noise","rgb"],
  "shake":["vibration","movement"],
  "noise":["grain","static"],
  "rgb":["color","separation"],
  "soul":["ghost","spirit"],
  "moment":["frame","photo","memory"]
};

const $ = id => document.getElementById(id);

function escapeHTML(value){
  return String(value ?? "").replace(
    /[&<>"']/g,
    char => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#39;"
    }[char])
  );
}

function readStorage(key,fallback){
  try{
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  }catch{
    return fallback;
  }
}

function saveStorage(key,value){
  try{
    localStorage.setItem(key,JSON.stringify(value));
  }catch{}
}

let lang = readStorage("effectfinder-language","ar");

if(!dict[lang]) lang="ar";

let favorites = new Set(
  readStorage("effectfinder-favorites",[])
);

let category="all";
let use="all";
let query="";
let current=null;
let observer=null;

const t = key => dict[lang][key] || key;

/* Language */

function setLanguage(value){
  lang=value;

  saveStorage("effectfinder-language",lang);

  document.documentElement.lang=lang;
  document.documentElement.dir=
    lang==="ar"?"rtl":"ltr";

  document.querySelectorAll("[data-t]").forEach(element=>{
    const key=element.dataset.t;

    if(key==="hero"){
      element.innerHTML=t(key);
    }else{
      element.textContent=t(key);
    }
  });

  document.querySelectorAll("[data-ph]").forEach(element=>{
    element.placeholder=t(element.dataset.ph);
  });

  $("languageToggle").textContent=
    lang==="ar"?"EN":"AR";

  $("languageToggle").setAttribute(
    "aria-label",
    lang==="ar"?"Switch to English":"التبديل إلى العربية"
  );

  $("menuToggle").setAttribute(
    "aria-label",
    lang==="ar"?"فتح التصنيفات":"Open categories"
  );

  render();
  route(false);
}

$("languageToggle").onclick=()=>{
  setLanguage(lang==="ar"?"en":"ar");
};

/* Sidebar menu */

function openSidebar(){
  $("categorySidebar").classList.add("open");
  $("sidebarBackdrop").classList.add("show");
  $("menuToggle").classList.add("active");
  $("menuToggle").setAttribute("aria-expanded","true");
  document.body.classList.add("sidebar-open");
}

function closeSidebar(){
  $("categorySidebar").classList.remove("open");
  $("sidebarBackdrop").classList.remove("show");
  $("menuToggle").classList.remove("active");
  $("menuToggle").setAttribute("aria-expanded","false");
  document.body.classList.remove("sidebar-open");
}

$("menuToggle").addEventListener("click",()=>{
  if($("categorySidebar").classList.contains("open")){
    closeSidebar();
  }else{
    openSidebar();
  }
});

$("closeSidebar").addEventListener("click",closeSidebar);
$("sidebarBackdrop").addEventListener("click",closeSidebar);

document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    closeSidebar();
  }
});

/* Search */

function normalizeText(text){
  return String(text || "")
    .toLowerCase()
    .replace(/[أإآ]/g,"ا")
    .replace(/ى/g,"ي")
    .replace(/ة/g,"ه")
    .replace(/[\u064B-\u065F\u0670]/g,"")
    .replace(/[^\p{L}\p{N}\s]/gu," ")
    .replace(/\s+/g," ")
    .trim();
}

function calculateScore(effect){
  const q=normalizeText(query);

  if(!q) return 1;

  const words=q.split(" ")
    .filter(word=>word.length>1);

  if(!words.length) return 0;

  const expanded=new Set(words);

  words.forEach(word=>{
    Object.entries(synonyms).forEach(([key,values])=>{
      const group=[key,...values].map(normalizeText);

      if(group.includes(word)){
        group.forEach(item=>expanded.add(item));
      }
    });
  });

  const text=normalizeText([
    Object.values(effect.name),
    Object.values(effect.description),
    Object.values(effect.usage),
    effect.searchTerms,
    effect.category,
    effect.uses
  ].flat(Infinity).join(" "));

  const tokens=new Set(text.split(" "));

  const direct=words.filter(
    word=>tokens.has(word)
  ).length;

  const extra=[...expanded].filter(
    word=>tokens.has(word)
  ).length;

  return direct/words.length*70+
    extra/expanded.size*30+
    (text.includes(q)?15:0);
}

function isNew(effect){
  if(!effect.addedAt) return false;

  const age=Date.now()-
    Date.parse(effect.addedAt+"T00:00:00");

  return age>=0 && age<30*86400000;
}

function effectURL(id){
  const url=new URL(location.href);
  url.hash="";
  url.searchParams.set("effect",id);
  return url.href;
}

/* Filters */

function filterButtons(id,items,active,onSelect,counts){
  const box=$(id);
  box.replaceChildren();

  items.forEach(key=>{
    const button=document.createElement("button");

    button.className=key===active?"active":"";
    button.setAttribute("aria-pressed",key===active);

    button.innerHTML=
      escapeHTML(t(key))+
      (counts
        ? `<span class="category-count">${counts(key)}</span>`
        : "");

    button.onclick=()=>{
      onSelect(key);
      closeSidebar();
    };

    box.append(button);
  });
}

/* Favorites */

function favoriteButton(effect,className=""){
  const button=document.createElement("button");

  const update=()=>{
    const saved=favorites.has(effect.id);

    button.className=
      "favorite "+className+
      (saved?" active":"");

    button.textContent=saved?"♥":"♡";
    button.setAttribute("aria-pressed",saved);

    button.setAttribute(
      "aria-label",
      t(saved?"removed":"added")
    );

    button.title=t(saved?"removed":"added");
  };

  update();

  button.onclick=event=>{
    event.preventDefault();
    event.stopPropagation();

    if(favorites.has(effect.id)){
      favorites.delete(effect.id);
    }else{
      favorites.add(effect.id);
    }

    saveStorage(
      "effectfinder-favorites",
      [...favorites]
    );

    render();

    if(current) update();
  };

  return button;
}

/* Effect cards */

function createCard(effect){
  const card=document.createElement("article");

  card.className="effect-card";

  card.innerHTML=`
    <a href="${escapeHTML(effectURL(effect.id))}">
      <div class="effect-preview">
        <video
          muted
          loop
          playsinline
          preload="metadata"
          src="${escapeHTML(effect.video)}#t=0.5"
        ></video>

        <span class="preview-label cat-${escapeHTML(effect.category)}">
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
    favoriteButton(effect,"card-favorite")
  );

  const video=card.querySelector("video");

  if(matchMedia("(hover:hover)").matches){
    card.addEventListener("mouseenter",()=>{
      video.play().catch(()=>{});
    });

    card.addEventListener("mouseleave",()=>{
      video.pause();

      try{
        video.currentTime=0.5;
      }catch{}
    });
  }

  return card;
}

function observeVideos(){
  observer?.disconnect();

  if(!matchMedia("(hover:none)").matches) return;
  if(!("IntersectionObserver" in window)) return;

  observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      const video=entry.target;

      if(entry.isIntersecting){
        video.play().catch(()=>{});
      }else{
        video.pause();
      }
    });
  },{
    threshold:0.55
  });

  document
    .querySelectorAll(".effect-preview video")
    .forEach(video=>observer.observe(video));
}

/* Main rendering */

function render(){
  filterButtons(
    "categoryList",
    [...categories,"favorites"],
    category,
    key=>{
      category=key;
      render();
    },
    key=>{
      if(key==="all") return effects.length;

      if(key==="favorites"){
        return effects.filter(
          effect=>favorites.has(effect.id)
        ).length;
      }

      return effects.filter(
        effect=>effect.category===key
      ).length;
    }
  );

  filterButtons(
    "usageList",
    ["all",...uses],
    use,
    key=>{
      use=key;
      render();
    }
  );

  const filtered=effects
    .filter(effect=>{
      const categoryMatch=
        category==="all" ||
        (category==="favorites"
          ? favorites.has(effect.id)
          : effect.category===category);

      const useMatch=
        use==="all" ||
        effect.uses.includes(use);

      return categoryMatch && useMatch;
    })
    .map(effect=>({
      effect,
      score:calculateScore(effect)
    }))
    .filter(item=>item.score>0)
    .sort((a,b)=>{
      if(query.trim() && b.score!==a.score){
        return b.score-a.score;
      }

      return String(b.effect.addedAt || "")
        .localeCompare(
          String(a.effect.addedAt || "")
        );
    })
    .map(item=>item.effect);

  $("effectsCount").textContent=
    String(effects.length).padStart(2,"0");

  $("resultsNumber").textContent=filtered.length;

  $("resultsTitle").textContent=
    query.trim()
      ? t("results")
      : category==="favorites"
        ? t("favorites")
        : use!=="all"
          ? t(use)
          : t(category);

  $("clearSearch").hidden=!query.trim();

  $("effectsGrid").replaceChildren();
  $("effectsGrid").hidden=!filtered.length;

  $("emptyState").hidden=!!effects.length;

  $("noResults").hidden=
    !!filtered.length || !effects.length;

  $("noResultsText").textContent=
    category==="favorites" && !query
      ? t("noFavorites")
      : t("noResults");

  filtered.forEach(effect=>{
    $("effectsGrid").append(createCard(effect));
  });

  observeVideos();
}

/* Search controls */

$("effectSearch").oninput=event=>{
  query=event.target.value;
  render();
};

$("clearSearch").onclick=()=>{
  $("effectSearch").value="";
  query="";
  render();
  $("effectSearch").focus();
};

$("resetSearch").onclick=()=>{
  $("effectSearch").value="";
  query="";
  category="all";
  use="all";
  render();
  $("effectSearch").focus();
};

/* Copy and share */

function notify(button,text){
  button.textContent=text;

  setTimeout(()=>{
    if(button.isConnected){
      button.textContent=button.dataset.label;
    }
  },1600);
}

async function copyText(text,button,successKey){
  try{
    await navigator.clipboard.writeText(text);
  }catch{
    try{
      const input=document.createElement("textarea");

      input.value=text;
      input.style.position="fixed";
      input.style.opacity="0";

      document.body.append(input);
      input.select();

      const success=document.execCommand("copy");
      input.remove();

      if(!success) throw new Error();
    }catch{
      notify(button,t("copyError"));
      return;
    }
  }

  notify(button,t(successKey));
}

async function shareEffect(effect,button){
  const url=effectURL(effect.id);

  if(navigator.share){
    try{
      await navigator.share({
        title:effect.name[lang]+" | Athar",
        text:effect.description[lang],
        url
      });

      return;
    }catch(error){
      if(error?.name==="AbortError") return;
    }
  }

  copyText(url,button,"copiedLink");
}

function actionButton(label,callback){
  const button=document.createElement("button");

  button.textContent=t(label);
  button.dataset.label=t(label);
  button.onclick=()=>callback(button);

  return button;
}

/* Effect details and routing */

function route(scroll=true){
  const id=new URL(location.href)
    .searchParams.get("effect");

  current=id
    ? effects.find(effect=>effect.id===id) || null
    : null;

  $("homeView").hidden=Boolean(id);
  $("detailView").hidden=!id;

  document.body.classList.toggle("detail-page",Boolean(id));

  closeSidebar();

  document.title=current
    ? current.name[lang]+" | Athar"
    : "Athar";

  if(!id){
    document
      .querySelectorAll("#detailView video")
      .forEach(video=>{
        video.pause();
        video.removeAttribute("src");
        video.load();
      });

    if(scroll) window.scrollTo(0,0);

    return;
  }

  const box=$("detailContent");

  box.replaceChildren();

  if(!current){
    box.textContent=t("notFound");
    return;
  }

  const effect=current;

  const layout=document.createElement("div");

  layout.className="detail-layout";

  layout.innerHTML=`
    <video
      class="detail-video"
      src="${escapeHTML(effect.video)}"
      controls
      playsinline
      preload="metadata"
    ></video>

    <div class="detail-info">
      <span class="tag cat-${escapeHTML(effect.category)}">
        ${escapeHTML(t(effect.category))}
      </span>

      <h1>${escapeHTML(effect.name[lang])}</h1>

      <p>${escapeHTML(effect.description[lang])}</p>

      <h3>${escapeHTML(t("usage"))}</h3>

      <p>${escapeHTML(effect.usage[lang])}</p>

      <div class="tags">
        ${effect.uses.map(item=>`
          <span class="tag">
            ${escapeHTML(t(item))}
          </span>
        `).join("")}
      </div>

      <div class="detail-actions"></div>
    </div>
  `;

  box.append(layout);

  const actions=layout.querySelector(".detail-actions");

  actions.append(
    favoriteButton(effect),

    actionButton("copy",button=>{
      copyText(effect.name.en,button,"copied");
    }),

    actionButton("share",button=>{
      shareEffect(effect,button);
    })
  );

  const video=layout.querySelector("video");
  video.play().catch(()=>{});

  const section=document.createElement("section");

  section.className="similar";

  section.innerHTML=`
    <h2>${escapeHTML(t("similar"))}</h2>
  `;

  const similar=effects.filter(item=>{
    if(item.id===effect.id) return false;

    return effect.similar.includes(item.id) ||
      item.category===effect.category;
  });

  if(similar.length){
    const grid=document.createElement("div");

    grid.className="grid";

    similar.forEach(item=>{
      grid.append(createCard(item));
    });

    section.append(grid);
  }else{
    const message=document.createElement("p");

    message.className="muted";
    message.textContent=t("noSimilar");

    section.append(message);
  }

  box.append(section);

  observeVideos();

  if(scroll) window.scrollTo(0,0);
}

/* Back button */

$("backButton").onclick=()=>{
  const url=new URL(location.href);

  url.searchParams.delete("effect");
  url.hash="library";

  location.href=url.href;
};

window.addEventListener("popstate",()=>{
  route();
});

/* Start */

setLanguage(lang);
