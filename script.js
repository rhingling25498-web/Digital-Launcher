const I18N = {
 en: {
  tagline:"YOUR APPS. YOUR DIGITAL WORLD.",navHome:"Home",navApps:"Applications",navAbout:"About",explore:"Explore apps",
  eyebrow:"INDEPENDENT APP COLLECTION",heroTitle:'Ideas become<br><span>digital experiences.</span>',
  heroLead:"A home for useful apps, thoughtful tools, and projects built with passion. Explore the collection and find something made for you.",
  exploreCollection:"Explore applications",meetDeveloper:"Meet the developer",builtIndependently:"Built independently",madeUseful:"Designed with care. Made to be useful.",
  madeToExplore:"MADE TO EXPLORE",artCaption:"A LITTLE PLACE FOR BIG IDEAS ✳",statProjects:"PROJECTS IN THE COLLECTION",statCreator:"INDEPENDENT CREATOR",statIdeas:"IDEAS IN PROGRESS",
  collection:"THE COLLECTION",sectionTitle:'Explore the <span>applications.</span>',sectionLead:"Small tools and meaningful projects, all in one place.",appsProjects:"APPS & PROJECTS",
  searchPlaceholder:"Search applications...",noResults:"No applications match your search.",moreProjects:"More projects will be added as they are released.",
  aboutEyebrow:"ABOUT DIGITAL LAUNCHER",aboutTitle:'Created with curiosity.<br><span>Shared with everyone.</span>',
  aboutText:"Digital Launcher is an independent home for applications and digital projects. The goal is simple: build useful experiences, keep improving, and make them easy for everyone to discover.",
  footerMade:"Made with purpose.",backTop:"BACK TO TOP ↑",all:"All apps",productivity:"Productivity",language:"Language",lifestyle:"Lifestyle",
  android:"Android application",comingSoon:"Coming soon",download:"Download APK",downloadUnavailable:"Coming soon",version:"Version",size:"Size",appLabel:"APPLICATION",
  category:"Category",openDownload:"Download APK",appCountLabel:"APPLICATIONS AVAILABLE",downloadHint:"APK download link will be added soon."
 },
 my: {
  tagline:"သင့် App များ။ သင့် ဒစ်ဂျစ်တယ်ကမ္ဘာ။",navHome:"ပင်မစာမျက်နှာ",navApps:"အက်ပ်များ",navAbout:"အကြောင်း",explore:"App များကြည့်ရန်",
  eyebrow:"ကိုယ်တိုင်ဖန်တီးထားသော App စုစည်းမှု",heroTitle:'စိတ်ကူးများမှ<br><span>ဒစ်ဂျစ်တယ်အတွေ့အကြုံများ။</span>',
  heroLead:"အသုံးဝင်သော App များ၊ စိတ်ကူးကောင်းသော Tools များနှင့် စိတ်အားထက်သန်စွာ ဖန်တီးထားသော Project များကို တစ်နေရာတည်းတွင် ရှာဖွေလိုက်ပါ။",
  exploreCollection:"App များကြည့်ရန်",meetDeveloper:"ဖန်တီးသူအကြောင်း",builtIndependently:"ကိုယ်တိုင်ဖန်တီးထားသည်",madeUseful:"ဂရုတစိုက် ဒီဇိုင်းဆွဲပြီး အသုံးဝင်စေရန် ဖန်တီးထားသည်။",
  madeToExplore:"လေ့လာစူးစမ်းရန် ဖန်တီးထားသည်",artCaption:"စိတ်ကူးကြီးများအတွက် နေရာငယ်လေး ✳",statProjects:"စုစည်းထားသော Project များ",statCreator:"လွတ်လပ်စွာ ဖန်တီးသူ",statIdeas:"ဆက်လက်ဖန်တီးနေသော စိတ်ကူးများ",
  collection:"APP စုစည်းမှု",sectionTitle:'App များကို <span>လေ့လာကြည့်ပါ။</span>',sectionLead:"အသုံးဝင်သော App နှင့် Project များကို တစ်နေရာတည်းတွင် စုစည်းထားသည်။",appsProjects:"APP နှင့် PROJECT များ",
  searchPlaceholder:"App အမည်ဖြင့် ရှာဖွေရန်...",noResults:"ရှာဖွေမှုနှင့် ကိုက်ညီသော App မတွေ့ပါ။",moreProjects:"App အသစ်များ ထွက်ရှိလာသည်နှင့် ထပ်မံထည့်သွင်းပေးမည်။",
  aboutEyebrow:"DIGITAL LAUNCHER အကြောင်း",aboutTitle:'စူးစမ်းလိုစိတ်ဖြင့် ဖန်တီးသည်။<br><span>အားလုံးနှင့် မျှဝေသည်။</span>',
  aboutText:"Digital Launcher သည် ကိုယ်တိုင်ဖန်တီးထားသော Application များနှင့် Digital Project များကို စုစည်းထားသည့် နေရာတစ်ခုဖြစ်သည်။ အသုံးဝင်သော အတွေ့အကြုံများ ဖန်တီးရန်၊ ပိုမိုကောင်းမွန်အောင် ဆက်လက်ပြင်ဆင်ရန်နှင့် လူတိုင်း အလွယ်တကူ ရှာဖွေနိုင်ရန် ရည်ရွယ်ထားသည်။",
  footerMade:"ရည်ရွယ်ချက်ရှိရှိ ဖန်တီးထားသည်။",backTop:"အပေါ်သို့ ↑",all:"အားလုံး",productivity:"အသုံးဝင်ကိရိယာ",language:"ဘာသာစကား",lifestyle:"အထွေထွေ",
  android:"Android App",comingSoon:"မကြာမီ",download:"APK ဒေါင်းလုဒ်",downloadUnavailable:"မကြာမီ ရရှိမည်",version:"ဗားရှင်း",size:"ဖိုင်အရွယ်အစား",appLabel:"APPLICATION",
  category:"အမျိုးအစား",openDownload:"APK ဒေါင်းလုဒ်",appCountLabel:"ရရှိနိုင်သော APP အရေအတွက်",downloadHint:"APK Download Link ကို မကြာမီ ထည့်သွင်းပေးမည်။"
 }
};
let language = localStorage.getItem("dl-language") || "en";
let activeCategory = "all";
const catalog = Array.isArray(window.APP_CATALOG) ? window.APP_CATALOG : [];
const $ = (s)=>document.querySelector(s);
const t = (key)=>I18N[language][key] || I18N.en[key] || key;
function applyLanguage(){
 document.documentElement.lang = language==="my" ? "my" : "en";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key)});
 document.querySelectorAll("[data-i18n-html]").forEach(el=>{const key=el.dataset.i18nHtml;if(t(key))el.innerHTML=t(key)});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder)});
 $("#languageLabel").textContent = language==="en" ? "မြန်မာ" : "English";
 $("#languageToggle").setAttribute("aria-label", language==="en" ? "Switch to Burmese" : "Switch to English");
 renderFilters(); renderApps();
}
function categories(){
 const set = [...new Set(catalog.map(a=>a.category).filter(Boolean))];
 return ["all",...set];
}
function renderFilters(){
 const box=$("#filters"); box.innerHTML="";
 categories().forEach(cat=>{
  const b=document.createElement("button"); b.className="filter"+(activeCategory===cat?" active":"");
  b.dataset.filter=cat; b.textContent=t(cat); b.type="button";
  b.addEventListener("click",()=>{activeCategory=cat;renderFilters();renderApps()}); box.appendChild(b);
 });
}
function appCard(app,index){
 const card=document.createElement("article"); card.className="app-card reveal"; card.style.setProperty("--delay",`${Math.min(index,8)*65}ms`);
 const visual=document.createElement("div"); visual.className=`app-visual ${safeClass(app.theme||app.category||"default")}`;
 const symbol=document.createElement("span");symbol.className="app-symbol";symbol.textContent=app.icon||"✦";
 const label=document.createElement("span");label.className="visual-label";label.textContent=(app.category||"app").toUpperCase()+" • "+t("appLabel");
 visual.append(symbol,label);
 const info=document.createElement("div");info.className="app-info";
 const row=document.createElement("div");row.className="app-title-row";
 const h=document.createElement("h3");h.textContent=language==="my"?(app.nameMm||app.name):app.name;
 const badge=document.createElement("span");badge.className="version";badge.textContent=app.version?`v${app.version}`:"APP";
 row.append(h,badge);
 const p=document.createElement("p");p.textContent=language==="my"?(app.descriptionMm||app.description):app.description;
 const meta=document.createElement("div");meta.className="app-meta";
 const platform=document.createElement("span");platform.textContent=app.platform||(app.category==="language"?"Android / Desktop":t("android"));
 const status=document.createElement("span");status.textContent=app.downloadUrl?t("download"):t("comingSoon");meta.append(platform,status);
 let action;
 if(app.downloadUrl){
  action=document.createElement("a");action.href=app.downloadUrl;action.className="download-btn";action.target="_blank";action.rel="noopener";action.setAttribute("download","");
  action.innerHTML=`<span>${t("download")}</span><b>↓</b>`;
 }else{
  action=document.createElement("button");action.className="download-btn unavailable";action.type="button";action.disabled=true;
  action.innerHTML=`<span>${t("downloadUnavailable")}</span><b>⌛</b>`;
  action.title=t("downloadHint");
 }
 info.append(row,p,meta,action);card.append(visual,info);return card;
}
function safeClass(s){return String(s).toLowerCase().replace(/[^a-z0-9_-]/g,"-")}
function renderApps(){
 const q=($("#searchInput").value||"").trim().toLowerCase();
 const grid=$("#appGrid");grid.innerHTML="";
 const matches=catalog.filter(app=>{
  const categoryOk=activeCategory==="all"||app.category===activeCategory;
  const searchable=[app.name,app.nameMm,app.description,app.descriptionMm,app.category].join(" ").toLowerCase();
  return categoryOk&&searchable.includes(q);
 });
 matches.forEach((app,i)=>grid.appendChild(appCard(app,i)));
 $("#emptyState").hidden=matches.length!==0;
 const count=String(catalog.length).padStart(2,"0");
 $("#statApps").textContent=count;$("#appCount").textContent=count;$("#heroAppCount").textContent=count+"+";
 $("#appCount").setAttribute("aria-label",t("appCountLabel"));
 requestAnimationFrame(()=>document.querySelectorAll(".reveal").forEach(el=>observer.observe(el)));
}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.08});
$("#searchInput").addEventListener("input",renderApps);
$("#languageToggle").addEventListener("click",()=>{language=language==="en"?"my":"en";localStorage.setItem("dl-language",language);applyLanguage()});
$("#year").textContent=new Date().getFullYear();
$("#menuToggle").addEventListener("click",()=>$("#desktopNav").classList.toggle("mobile-open"));
document.querySelectorAll("#desktopNav a").forEach(a=>a.addEventListener("click",()=>$("#desktopNav").classList.remove("mobile-open")));
applyLanguage();
