"use strict";

const english = {
  skip: "Skip to content",
  navigation: "Main navigation",
  language: "Language",
  openMenu: "Open menu",
  close: "Close",
  navStory: "Story & heritage",
  navMenu: "Menu",
  navBranches: "Locations",
  navReserve: "Reservations",
  book: "Book a table",
  proof: "Rated 4.8★ by 10,987+ guests on Google",
  heroFirst: "Egyptian dining",
  heroSecond: "steeped in tradition.",
  heroIntro: "From our open kitchen to your table. Share time-honoured Egyptian dishes with the whole family, with Umm Kulthum playing in the background.",
  bookNow: "Reserve your table",
  hotline: "Hotline",
  storyTitle: "A seat at the Egyptian table",
  founder: "Authentic Egyptian cooking under the guidance of our founder, Hisham Anas, who cares deeply about preserving the recipes and flavours he grew up with.",
  pillar1: "Open kitchen, careful preparation",
  pillar1Text: "Watch your meal come together, from the preparation of ingredients to the finished plate.",
  pillar2: "Egyptian heritage and Umm Kulthum",
  pillar2Text: "Settle in among traditional Egyptian details and the unmistakable voice of Umm Kulthum.",
  pillar3: "Traditional recipes from Hisham Anas",
  pillar3Text: "Our founder oversees the preparation of Egyptian recipes passed down through generations.",
  pillar4: "Asmakna and direct ordering",
  pillar4Text: "Discover Asmakna in Dammam, or order Shajarat Al-Durr dishes from our official app.",
  menuTitle: "From our kitchen to your table",
  menuIntro: "Browse a selection of dishes. Your branch can confirm availability and prices.",
  selection: "Dishes for your reservation",
  category: "Menu categories",
  mainDishes: "Egyptian mains",
  grills: "Grills & casseroles",
  fish: "Asmakna",
  desserts: "Desserts & drinks",
  searchLabel: "Search all menu categories",
  searchPlaceholder: "Find a dish…",
  filterLabel: "Filter menu by branch",
  allBranches: "All branches",
  clearFilters: "Clear filters",
  fullMenu: "Full menu",
  egypt: "Egypt",
  saudi: "Saudi Arabia",
  branchesTitle: "Find your nearest table",
  branchesIntro: "Visit us in Egypt or Saudi Arabia. Choose a location for its address and phone number.",
  branchChoice: "Choose a location",
  directions: "Get directions",
  reserveIntro: "Prepare your request and call the branch to confirm your table.",
  name: "Name",
  namePlaceholder: "Full name",
  phone: "Phone number",
  branch: "Location",
  guests: "Guests",
  date: "Date",
  time: "Time",
  notes: "Notes (optional)",
  notesPlaceholder: "For example, family seating or a special occasion",
  selectionNotice: "Asmakna dishes are left out for this location. Choose Dammam to include them.",
  formError: "Please review the highlighted fields.",
  makeRequest: "Preview reservation request",
  needHelp: "For confirmation or enquiries",
  officialChannels: "App & official channels",
  channelsTitle: "Shajarat Al-Durr at home",
  channelsIntro: "Order and track your delivery through our official app, or explore the Asmakna menu in Dammam.",
  fishLink: "Asmakna",
  faqLabel: "Before your visit",
  faqTitle: "Frequently asked questions",
  faq1: "How do I book a table?",
  answer1: "Choose a location and fill in the form to preview your request. Call 17061 in Egypt or 0115185202 in Saudi Arabia to confirm the time with the restaurant team.",
  faq2: "Is the restaurant family-friendly?",
  answer2: "Families are welcome. Let the branch know how many people are coming and mention any seating or accessibility needs when you call.",
  faq3: "Can I see how the dishes are prepared?",
  answer3: "Yes, you can see the chefs at work in the open kitchen. Mention it in your reservation notes if you would like to sit nearby.",
  faq4: "How do I order delivery?",
  answer4: "Download the official Shajarat Al-Durr app and enter your address to see delivery options for your area.",
  faq5: "Does every branch have the same menu and prices?",
  answer5: "Menu availability and prices vary by location. Check the full menu for your country or contact your branch before visiting.",
  faq6: "Where can I find Asmakna?",
  answer6: "Asmakna is on Khaleej Road in Dammam. Browse its menu in the official channels section or call 920017753.",
  quickLinks: "Quick links",
  hotlineEgypt: "Egypt hotline",
  copyright: "© Shajarat Al-Durr Restaurant",
  demo: "Landing page demo",
  preview: "WhatsApp preview",
  requestTitle: "Reservation request summary",
  requestDescription: "Keep a copy or share it with a contact you choose in WhatsApp. The restaurant confirms reservations by phone.",
  copy: "Copy summary",
  share: "Share via WhatsApp",
  quote: "Egypt’s heritage lives at our table, in every recipe and every bite.",
  price: "Price confirmed by branch",
  add: "Add to request",
  remove: "Remove one",
  added: "Added to the reservation request",
  noDishes: "No dishes match your search or location.",
  dammamOnly: "The Asmakna preview is for Dammam. Select Dammam to explore it.",
  results: (count) => `${count} menu results`,
  call: (phone) => `Call ${phone}`,
  copied: "Summary copied.",
  selectCopy: "Select and copy the summary from the field above.",
  nameError: "Enter your full name.",
  phoneError: "Enter a valid phone number with 7–15 digits.",
  guestsError: "Enter a whole number from 1 to 30.",
  dateError: "Choose today or a later date.",
  timeError: "Choose a time.",
  pastError: "Choose a time in the future at your selected location.",
  summaryTitle: "Table request | Shajarat Al-Durr",
  dishesLabel: "Dish preferences",
  pending: "Please confirm availability with the branch.",
};

const arabic = {
  quote: "حضارة مصر تحضر على مائدتنا، في كل وصفة ومذاق.",
  price: "يُؤكد السعر حسب الفرع",
  add: "أضف لطلب الحجز",
  remove: "احذف واحدًا",
  added: "أُضيف إلى طلب الحجز",
  noDishes: "لا توجد أطباق تطابق البحث أو الفرع المختار.",
  dammamOnly: "مختارات أسماكنا تخص فرع الدمام. اختاروا الدمام للاطلاع عليها.",
  results: (count) => `عدد نتائج المنيو: ${count}`,
  call: (phone) => `اتصل على ${phone}`,
  copied: "تم نسخ الملخص.",
  selectCopy: "حدّدوا النص وانسخوا الملخّص من الحقل أعلاه.",
  nameError: "يرجى إدخال الاسم الكامل.",
  phoneError: "يرجى إدخال رقم هاتف صحيح من 7 إلى 15 رقمًا.",
  guestsError: "يرجى إدخال عدد صحيح من 1 إلى 30.",
  dateError: "يرجى اختيار تاريخ اليوم أو تاريخ لاحق.",
  timeError: "يرجى اختيار موعد.",
  pastError: "يرجى اختيار وقت لاحق حسب التوقيت المحلي للفرع.",
  summaryTitle: "طلب حجز طاولة | مطعم شجرة الدر",
  dishesLabel: "الأطباق المفضّلة",
  pending: "يرجى التواصل مع الفرع لتأكيد التوافر.",
};

const branches = {
  zayed: {
    name: ["الشيخ زايد", "Sheikh Zayed"],
    address: ["طريق وصلة دهشور، بين بوابة 4 وبوابة 5، الشيخ زايد", "Waslet Dahshur Road, between gates 4 and 5, Sheikh Zayed"],
    map: "Shajarat Al-Durr 2XR4+92Q Sheikh Zayed Egypt",
    line: "+20224359142",
    number: "+20 2 24359142",
    hotline: "17061",
    hotlineNumber: "17061",
    zone: "Africa/Cairo",
  },
  tagamoa: {
    name: ["التجمع الخامس", "Fifth Settlement"],
    address: ["بوينت 90 مول، القاهرة الجديدة", "Point 90 Mall, New Cairo"],
    map: "Shajarat Al-Durr Point 90 Mall New Cairo Egypt",
    line: "17061",
    number: "17061",
    hotline: "17061",
    hotlineNumber: "17061",
    zone: "Africa/Cairo",
  },
  khobar: {
    name: ["الخبر", "Al Khobar"],
    address: ["شارع الأمير طلال، مقابل مستشفى المانع، الخبر", "Prince Talal Street, opposite Al Mana Hospital, Al Khobar"],
    map: "Shajarat Al-Durr Prince Talal Street Al Khobar Saudi Arabia",
    line: "+966115185202",
    number: "0115185202",
    hotline: "+966115185202",
    hotlineNumber: "0115185202",
    zone: "Asia/Riyadh",
  },
  dammam: {
    name: ["الدمام", "Dammam"],
    address: ["طريق الخليج 8634، حي السلام، الدمام", "8634 Khaleej Road, As Salam, Dammam"],
    map: "Shajarat Al-Durr 8634 Khaleej Road Dammam Saudi Arabia",
    line: "+966115185202",
    number: "0115185202",
    hotline: "+966115185202",
    hotlineNumber: "0115185202",
    zone: "Asia/Riyadh",
  },
};

const dishes = [
  { id: "molokhia", category: "main", name: ["ملوخية بالدجاج", "Molokhia with chicken"], description: ["ملوخية بتقلية الثوم، مع دجاج محمّر وأرز بالشعرية.", "Egyptian greens finished with garlic, served with roast chicken and vermicelli rice."] },
  { id: "fattah", category: "main", name: ["فتة باللحم", "Beef fattah"], description: ["طبقات من الخبز المحمّص والأرز مع اللحم وصلصة الثوم والخل.", "Layers of toasted flatbread and rice with tender beef and a garlic-vinegar sauce."] },
  { id: "pigeon", category: "main", name: ["حمام محشي", "Stuffed pigeon"], description: ["حمام محمّر بحشوة الفريك، من كلاسيكيات السفرة المصرية.", "Golden roast pigeon filled with freekeh, an Egyptian table classic."] },
  { id: "kofta", category: "grill", name: ["كفتة مشوية", "Charcoal-grilled kofta"], description: ["كفتة متبّلة ومشوية على الفحم، مع الخبز البلدي.", "Seasoned kofta cooked over charcoal, served with baladi flatbread."] },
  { id: "rice", category: "grill", name: ["طاجن أرز معمر", "Baked rice casserole"], description: ["أرز معمر كريمي بوجه ذهبي، مخبوز في طاجن فخاري.", "Creamy Egyptian rice baked to a golden crust in an earthenware pot."] },
  { id: "fish", category: "fish", name: ["سمك مشوي", "Grilled fish"], description: ["سمك كامل من مختارات أسماكنا، مشوي ويُقدَّم مع الليمون.", "A whole fish from the Asmakna selection, chargrilled and served with lemon."] },
  { id: "om-ali", category: "dessert", name: ["أم علي", "Om Ali"], description: ["رقائق مخبوزة بالحليب والمكسرات، تُقدَّم دافئة.", "A warm Egyptian pastry pudding baked with milk and topped with nuts."] },
  { id: "hibiscus", category: "dessert", name: ["كركديه بارد", "Iced hibiscus"], description: ["كركديه بطعم منعش ولون أحمر، يُقدَّم باردًا.", "A refreshing ruby-red hibiscus infusion served over ice."] },
];

const byId = (id) => document.getElementById(id);
const translatable = [...document.querySelectorAll("[data-i], [data-a], [data-p]")].map((element) => {
  const [attr, key] = element.dataset.i ? ["textContent", element.dataset.i]
    : element.dataset.a ? ["aria-label", element.dataset.a]
    : ["placeholder", element.dataset.p];
  const original = attr === "textContent" ? element.textContent : element.getAttribute(attr);
  arabic[key] = original;
  return { element, attr, key };
});

let language = "ar";
let category = "main";
let activeBranch = "zayed";
let quoteRevealed = false;
let quoteObserver;
let reservationSnapshot;
const quantities = new Map();
const errors = new Map();

const tabs = [...document.querySelectorAll("[data-category]")];
const branchButtons = new Map();
const search = byId("menu-search");
const menuBranch = byId("menu-branch");
const reservationBranch = byId("reservation-branch");
const form = byId("reservation-form");
const drawer = byId("drawer");
const drawerToggle = byId("open-drawer");
const requestDialog = byId("request-dialog");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

const messages = () => language === "en" ? english : arabic;
const label = (pair) => pair[language === "en" ? 1 : 0];
const hasDish = (dish, branch) => dish.category !== "fish" || !branch || branch === "dammam";
const counter = () => [...quantities.values()].reduce((sum, amount) => sum + amount, 0);

function renderQuote() {
  const quote = byId("quote");
  const value = messages().quote;
  quoteObserver?.disconnect();
  quote.classList.remove("quote-awaiting", "quote-visible");
  quote.removeAttribute("aria-label");
  quote.textContent = value;
  if (reduceMotion.matches || !("IntersectionObserver" in window)) return;

  quote.textContent = "";
  quote.setAttribute("aria-label", value);
  value.split(" ").forEach((word, index) => {
    const piece = document.createElement("span");
    piece.className = "quote-word";
    piece.style.setProperty("--word-index", index);
    piece.setAttribute("aria-hidden", "true");
    piece.textContent = word;
    if (index) quote.append(" ");
    quote.append(piece);
  });
  if (quoteRevealed) return;
  quote.classList.add("quote-awaiting");
  quoteObserver = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    quoteRevealed = true;
    quote.classList.replace("quote-awaiting", "quote-visible");
    observer.disconnect();
  }, { threshold: 0.38 });
  quoteObserver.observe(quote);
}

function setLanguage(next) {
  language = next === "en" ? "en" : "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  const text = messages();
  for (const { element, attr, key } of translatable) {
    if (attr === "textContent") element.textContent = text[key];
    else element.setAttribute(attr, text[key]);
  }
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
  try { localStorage.setItem("shajarat-language", language); } catch { /* The switch still works in memory. */ }
  renderQuote();
  renderBranch();
  renderMenu();
  renderSelection();
  renderErrors();
  if (requestDialog.open && reservationSnapshot) renderSummary();
}

function initializeBranches() {
  for (const [key, branch] of Object.entries(branches)) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.branch = key;
    button.addEventListener("click", () => selectBranch(key));
    byId("branch-options").append(button);
    branchButtons.set(key, button);
    for (const select of [menuBranch, reservationBranch]) {
      select.add(new Option(branch.name[0], key));
    }
  }
}

function selectBranch(key) {
  activeBranch = key;
  reservationBranch.value = key;
  renderBranch();
  renderSelection();
  errors.delete("date");
  errors.delete("time");
  renderErrors();
}

function branchClock(branch) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: branch.zone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  const parts = Object.fromEntries(formatter.formatToParts().map(({ type, value }) => [type, value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

function renderBranch() {
  for (const [key, button] of branchButtons) {
    const name = label(branches[key].name);
    button.textContent = name;
    button.setAttribute("aria-pressed", String(key === activeBranch));
    menuBranch.querySelector(`[value="${key}"]`).textContent = name;
    reservationBranch.querySelector(`[value="${key}"]`).textContent = name;
  }
  const branch = branches[activeBranch];
  byId("branch-title").textContent = label(branch.name);
  byId("branch-address").textContent = label(branch.address);
  byId("branch-phone").textContent = branch.number;
  byId("branch-phone").href = `tel:${branch.line}`;
  byId("branch-map").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.map)}`;
  byId("form-call").href = `tel:${branch.hotline}`;
  byId("form-call").textContent = branch.hotlineNumber;
  byId("visit-date").min = branchClock(branch).date;
  byId("guest-phone").placeholder = branch.zone === "Africa/Cairo" ? "+20" : "+966";
}

function searchable(text) {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}|ـ/gu, "").replace(/ى/g, "ي").trim();
}

function setCategory(key, clearSearch = true) {
  category = key;
  if (clearSearch) search.value = "";
  for (const tab of tabs) {
    const selected = tab.dataset.category === category;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  byId("menu-panel").setAttribute("aria-labelledby", `tab-${category}`);
  renderMenu();
}

function dishCard(dish) {
  const item = document.createElement("article");
  item.className = "dish-card";
  item.innerHTML = '<img width="768" height="512" alt="" loading="lazy"><div class="dish-content"><h3></h3><p></p><span class="price-note"></span><button class="button button-outline dish-add" type="button"><span class="dish-plus" aria-hidden="true">+</span><span></span></button></div>';
  item.querySelector("img").src = `assets/${dish.id}.jpg`;
  item.querySelector("h3").textContent = label(dish.name);
  item.querySelector("p").textContent = label(dish.description);
  item.querySelector(".price-note").textContent = messages().price;
  const button = item.querySelector("button");
  button.dataset.dish = dish.id;
  button.lastElementChild.textContent = messages().add;
  button.setAttribute("aria-label", `${messages().add} · ${label(dish.name)}`);
  button.setAttribute("aria-disabled", String((quantities.get(dish.id) || 0) >= 30));
  return item;
}

function renderMenu() {
  const words = searchable(search.value).split(/\s+/).filter(Boolean);
  const available = dishes.filter((dish) => {
    if (!hasDish(dish, menuBranch.value)) return false;
    if (words.length === 0) return dish.category === category;
    const haystack = searchable([...dish.name, ...dish.description, dish.id].join(" "));
    return words.every((word) => haystack.includes(word));
  });
  byId("dish-grid").replaceChildren(...available.map(dishCard));
  byId("menu-empty").hidden = available.length > 0;
  byId("menu-empty-text").textContent = !words.length && category === "fish" ? messages().dammamOnly : messages().noDishes;
  byId("menu-status").textContent = messages().results(available.length);
}

function renderSelection() {
  byId("selection-count").textContent = counter();
  byId("selected-dishes").hidden = quantities.size === 0;
  let restricted = false;
  const entries = [];
  for (const dish of dishes) {
    const amount = quantities.get(dish.id);
    if (!amount) continue;
    restricted ||= !hasDish(dish, activeBranch);
    const row = document.createElement("li");
    const item = document.createElement("span");
    item.textContent = `${label(dish.name)} × ${amount}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.dataset.remove = dish.id;
    remove.textContent = messages().remove;
    remove.setAttribute("aria-label", `${messages().remove} · ${label(dish.name)}`);
    row.append(item, remove);
    entries.push(row);
  }
  byId("selection-list").replaceChildren(...entries);
  byId("selection-notice").hidden = !restricted;
}

function renderErrors() {
  byId("form-status").hidden = errors.size === 0;
  for (const name of ["name", "phone", "guests", "date", "time"]) {
    const field = form.elements.namedItem(name);
    const note = byId(`${name}-error`);
    const error = errors.get(name);
    field.toggleAttribute("aria-invalid", Boolean(error));
    if (error) field.setAttribute("aria-invalid", "true");
    note.hidden = !error;
    note.textContent = error ? messages()[error] : "";
  }
}

function validateRequest() {
  const data = Object.fromEntries(new FormData(form));
  data.name = data.name.trim();
  data.notes = data.notes.trim();
  data.phone = data.phone.trim().replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) % 16));
  const now = branchClock(branches[activeBranch]);
  const phoneDigits = data.phone.replace(/\D/g, "");
  errors.clear();
  if (data.name.length < 2 || !/\p{L}/u.test(data.name)) errors.set("name", "nameError");
  if (!/^\+?[\d\s().-]+$/.test(data.phone) || phoneDigits.length < 7 || phoneDigits.length > 15) errors.set("phone", "phoneError");
  if (!Number.isInteger(Number(data.guests)) || Number(data.guests) < 1 || Number(data.guests) > 30) errors.set("guests", "guestsError");
  if (!data.date || data.date < now.date) errors.set("date", "dateError");
  if (!data.time) errors.set("time", "timeError");
  else if (data.date === now.date && data.time <= now.time) errors.set("time", "pastError");
  renderErrors();
  if (errors.size > 0) {
    form.elements.namedItem(errors.keys().next().value).focus();
    return null;
  }
  return { ...data, branch: activeBranch, quantities: new Map(quantities) };
}

function renderSummary() {
  const data = reservationSnapshot;
  const text = messages();
  const branch = branches[data.branch];
  const date = new Date(`${data.date}T12:00:00Z`);
  const time = new Date(`2000-01-01T${data.time}:00Z`);
  const preferences = dishes.flatMap((dish) => {
    const count = data.quantities.get(dish.id);
    return count && hasDish(dish, data.branch) ? [`${label(dish.name)} × ${count}`] : [];
  });
  const summary = [
    text.summaryTitle,
    "",
    `${text.name}: ${data.name}`,
    `${text.phone}: ${data.phone}`,
    `${text.branch}: ${label(branch.name)}`,
    `${text.date}: ${new Intl.DateTimeFormat(language, { dateStyle: "full", timeZone: "UTC" }).format(date)}`,
    `${text.time}: ${new Intl.DateTimeFormat(language, { timeStyle: "short", timeZone: "UTC" }).format(time)}`,
    `${text.guests}: ${data.guests}`,
  ];
  if (data.notes) summary.push(`${text.notes}: ${data.notes}`);
  if (preferences.length) summary.push(`${text.dishesLabel}: ${preferences.join(language === "ar" ? "، " : ", ")}`);
  summary.push("", text.pending);
  const value = summary.join("\n");
  byId("request-text").value = value;
  byId("request-call").textContent = text.call(branch.hotlineNumber);
  byId("request-call").href = `tel:${branch.hotline}`;
  byId("share-request").href = `https://wa.me/?text=${encodeURIComponent(value)}`;
  byId("copy-status").textContent = "";
}

initializeBranches();
let initialLanguage = "ar";
try { initialLanguage = localStorage.getItem("shajarat-language"); } catch { /* Use the Arabic default. */ }
setLanguage(initialLanguage);

for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
}
reduceMotion.addEventListener("change", renderQuote);

drawerToggle.addEventListener("click", () => {
  drawer.showModal();
  drawerToggle.setAttribute("aria-expanded", "true");
});
drawer.addEventListener("close", () => drawerToggle.setAttribute("aria-expanded", "false"));
for (const link of drawer.querySelectorAll("a[href^='#']")) {
  link.addEventListener("click", () => drawer.close());
}
matchMedia("(min-width: 55.01rem)").addEventListener("change", ({ matches }) => {
  if (matches && drawer.open) drawer.close();
});
for (const dialog of [drawer, requestDialog]) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

for (const tab of tabs) {
  tab.addEventListener("click", () => setCategory(tab.dataset.category));
  tab.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(tab);
    const rtl = document.documentElement.dir === "rtl";
    const steps = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1
      : event.key in steps ? (index + steps[event.key] + tabs.length) % tabs.length : null;
    if (next === null) return;
    event.preventDefault();
    setCategory(tabs[next].dataset.category);
    tabs[next].focus();
  });
}
search.addEventListener("input", renderMenu);
menuBranch.addEventListener("change", renderMenu);
byId("clear-filters").addEventListener("click", () => {
  menuBranch.value = "";
  setCategory(category);
  search.focus();
});

byId("dish-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-dish]");
  if (!button || button.getAttribute("aria-disabled") === "true") return;
  const dish = button.dataset.dish;
  const amount = (quantities.get(dish) || 0) + 1;
  quantities.set(dish, amount);
  button.setAttribute("aria-disabled", String(amount >= 30));
  renderSelection();
  byId("menu-status").textContent = `${messages().added} (${counter()})`;
});
byId("selection-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  const dish = button.dataset.remove;
  const amount = quantities.get(dish) - 1;
  if (amount) quantities.set(dish, amount);
  else quantities.delete(dish);
  byId("dish-grid").querySelector(`[data-dish="${dish}"]`)?.setAttribute("aria-disabled", "false");
  renderSelection();
  const nextButton = byId("selection-list").querySelector(`[data-remove="${dish}"]`)
    || byId("selection-list").querySelector("button") || byId("reservation").querySelector(".form-submit");
  nextButton.focus();
});

reservationBranch.addEventListener("change", () => selectBranch(reservationBranch.value));
form.addEventListener("input", (event) => {
  if (errors.delete(event.target.name)) renderErrors();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  reservationSnapshot = validateRequest();
  if (!reservationSnapshot) return;
  renderSummary();
  requestDialog.showModal();
});
byId("copy-request").addEventListener("click", async () => {
  const summary = byId("request-text");
  try {
    await navigator.clipboard.writeText(summary.value);
    byId("copy-status").textContent = messages().copied;
  } catch {
    summary.focus();
    summary.select();
    byId("copy-status").textContent = messages().selectCopy;
  }
});
requestDialog.addEventListener("close", () => {
  reservationSnapshot = null;
  byId("request-text").value = "";
  byId("share-request").removeAttribute("href");
});
