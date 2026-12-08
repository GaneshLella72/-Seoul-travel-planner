/* Seoul Travel Planner
 * Plain JavaScript, no dependencies. Data is saved in your browser (localStorage).
 * Prices are rough per-person estimates in Korean won (KRW). Check official sources before travelling.
 */

const STORAGE_KEY = "seoul-travel-planner-v1";

const PLACES = [
  { id: "p1", type: "place", emoji: "🏯", name: "Gyeongbokgung Palace", area: "Jongno", cost: 3000, tip: "Biggest royal palace. Wear a hanbok for free entry. Catch the guard-changing ceremony." },
  { id: "p2", type: "place", emoji: "🏘️", name: "Bukchon Hanok Village", area: "Jongno", cost: 0, tip: "Traditional Korean houses on quiet hillside lanes. Be respectful, as people live here." },
  { id: "p3", type: "place", emoji: "🗼", name: "N Seoul Tower", area: "Namsan", cost: 16000, tip: "Best city views at sunset. Take the cable car or hike up Namsan." },
  { id: "p4", type: "place", emoji: "🛍️", name: "Myeongdong Shopping Street", area: "Jung-gu", cost: 0, tip: "Skincare, fashion and loads of street food. Busiest in the evening." },
  { id: "p5", type: "place", emoji: "🎶", name: "Hongdae Street", area: "Mapo", cost: 0, tip: "Youth culture, buskers, cafes and nightlife near Hongik University." },
  { id: "p6", type: "place", emoji: "🏛️", name: "Changdeokgung & Secret Garden", area: "Jongno", cost: 8000, tip: "UNESCO site. The Secret Garden needs a timed guided tour, so book ahead." },
  { id: "p7", type: "place", emoji: "🌉", name: "Dongdaemun Design Plaza (DDP)", area: "Dongdaemun", cost: 0, tip: "Zaha Hadid's futuristic building. Lovely lit up at night." },
  { id: "p8", type: "place", emoji: "🎎", name: "Insadong", area: "Jongno", cost: 0, tip: "Tea houses, crafts and souvenirs. Try traditional tea." },
  { id: "p9", type: "place", emoji: "🌊", name: "Cheonggyecheon Stream", area: "Jung-gu", cost: 0, tip: "A calm 11 km stream walk through the middle of the city." },
  { id: "p10", type: "place", emoji: "🏙️", name: "Seoul Sky (Lotte World Tower)", area: "Songpa", cost: 29000, tip: "One of the tallest towers in the world, with a glass-floor deck." },
  { id: "p11", type: "place", emoji: "📚", name: "Starfield Library (COEX)", area: "Gangnam", cost: 0, tip: "Giant bookshelves inside a mall. Great photos and free to visit." },
  { id: "p12", type: "place", emoji: "🌈", name: "Banpo Rainbow Fountain & Han River", area: "Seocho", cost: 0, tip: "Evening fountain show. Bring a picnic and order chicken delivery to the park." },
  { id: "p13", type: "place", emoji: "🎨", name: "Ihwa Mural Village", area: "Jongno", cost: 0, tip: "Colourful wall art on a hillside with city views." },
  { id: "p14", type: "place", emoji: "🪖", name: "War Memorial of Korea", area: "Yongsan", cost: 0, tip: "Excellent free museum on Korean history. Allow 2 to 3 hours." },
  { id: "p15", type: "place", emoji: "🎡", name: "Lotte World", area: "Songpa", cost: 62000, tip: "Indoor and outdoor theme park. Buy discounted tickets online." },
  { id: "p16", type: "place", emoji: "🌳", name: "Seoul Forest", area: "Seongdong", cost: 0, tip: "A huge park with deer, trails and trendy cafes nearby in Seongsu." }
];

const FOODS = [
  { id: "f1", type: "food", emoji: "🌶️", name: "Tteokbokki", area: "Street food", cost: 4000, tip: "Chewy rice cakes in spicy-sweet gochujang sauce." },
  { id: "f2", type: "food", emoji: "🍲", name: "Kimchi Jjigae", area: "Restaurant", cost: 9000, tip: "Hearty kimchi stew, usually served with rice." },
  { id: "f3", type: "food", emoji: "🍚", name: "Bibimbap", area: "Restaurant", cost: 10000, tip: "Rice topped with vegetables, egg and gochujang. Easy for vegetarians (ask for no meat)." },
  { id: "f4", type: "food", emoji: "🥩", name: "Korean BBQ (Samgyeopsal)", area: "Restaurant", cost: 18000, tip: "Grill pork belly at the table and wrap it in lettuce. Usually min 2 portions." },
  { id: "f5", type: "food", emoji: "🥞", name: "Hotteok", area: "Street food", cost: 2000, tip: "Sweet pancake with brown sugar and nuts. Perfect in winter." },
  { id: "f6", type: "food", emoji: "🍙", name: "Gimbap", area: "Snack", cost: 3500, tip: "Cheap rice rolls. Great for a quick lunch or a picnic." },
  { id: "f7", type: "food", emoji: "🐔", name: "Samgyetang", area: "Restaurant", cost: 17000, tip: "Whole young chicken soup with ginseng and rice." },
  { id: "f8", type: "food", emoji: "🍧", name: "Bingsu", area: "Cafe", cost: 9000, tip: "Shaved-ice dessert with fruit, red bean or injeolmi." },
  { id: "f9", type: "food", emoji: "🍗", name: "Korean Fried Chicken", area: "Restaurant", cost: 20000, tip: "Crunchy and sauced. Order yangnyeom (spicy-sweet) with a cold drink." },
  { id: "f10", type: "food", emoji: "🍜", name: "Jajangmyeon", area: "Restaurant", cost: 7000, tip: "Noodles in black bean sauce. A classic comfort meal." },
  { id: "f11", type: "food", emoji: "🍜", name: "Naengmyeon", area: "Restaurant", cost: 11000, tip: "Cold buckwheat noodles, refreshing even in winter." },
  { id: "f12", type: "food", emoji: "🥟", name: "Gwangjang Market Feast", area: "Market", cost: 12000, tip: "Try mayak gimbap, bindaetteok (mung bean pancake) and mandu dumplings." }
];

const DEFAULT_PACKING = [
  "Passport & visa / K-ETA (if needed)",
  "Travel insurance",
  "T-money / transit card",
  "Power bank",
  "Type C/F plug adapter (220V)",
  "Comfortable walking shoes",
  "Warm layers (winter) or umbrella (summer)",
  "Portable Wi-Fi / eSIM",
  "Some cash in KRW",
  "Reusable water bottle"
];

const CURRENCY_DEFAULT_RATES = { INR: 0.06, USD: 0.00072, EUR: 0.00062, GBP: 0.00054 };
const CURRENCY_SYMBOLS = { INR: "₹", USD: "$", EUR: "€", GBP: "£" };

/* ---------- State ---------- */

function defaultState() {
  return {
    startDate: "",
    days: 3,
    travellers: 1,
    budget: 500000,
    currency: "INR",
    rate: CURRENCY_DEFAULT_RATES.INR,
    items: [],
    packing: DEFAULT_PACKING.map((text) => ({ id: uid(), text, done: false }))
  };
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  } catch (err) {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    /* storage can be blocked in private mode; the app still works for this session */
  }
}

let state = loadState();
let activeDay = 1;
let filter = "all";
let query = "";

/* ---------- Helpers ---------- */

const $ = (id) => document.getElementById(id);

function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function won(n) {
  return "₩" + Math.round(n).toLocaleString("en-US");
}

function home(nWon) {
  const value = nWon * state.rate;
  const symbol = CURRENCY_SYMBOLS[state.currency] || "";
  const digits = value < 10 ? 2 : 0;
  return symbol + value.toLocaleString("en-US", { maximumFractionDigits: digits });
}

function clamp(n, min, max, fallback) {
  const num = Number(n);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function dayLabel(day) {
  if (!state.startDate) return "";
  const d = new Date(state.startDate + "T00:00:00");
  if (isNaN(d)) return "";
  d.setDate(d.getDate() + day - 1);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

function itemsForDay(day) {
  return state.items
    .filter((i) => i.day === day)
    .sort((a, b) => {
      if (a.time && b.time) return a.time.localeCompare(b.time);
      return 0; // keep manual order when a time is missing
    });
}

function totalPerPerson() {
  return state.items.reduce((sum, i) => sum + (Number(i.cost) || 0), 0);
}

/* ---------- Rendering ---------- */

function renderSettings() {
  $("startDate").value = state.startDate;
  $("days").value = state.days;
  $("travellers").value = state.travellers;
  $("budget").value = state.budget;
  $("currency").value = state.currency;
  $("currencyLabel").textContent = state.currency;
  $("rate").value = state.rate;
}

function renderSummary() {
  const perPerson = totalPerPerson();
  const total = perPerson * state.travellers;
  const remaining = state.budget - total;
  const pct = state.budget > 0 ? Math.min(100, (total / state.budget) * 100) : 0;
  const barClass = total > state.budget ? "over" : pct > 80 ? "warn" : "";
  const dailyAvg = state.days > 0 ? total / state.days : 0;

  $("summary").innerHTML = `
    <div class="stat">
      <div class="label">Planned spending</div>
      <div class="value">${won(total)}</div>
      <div class="sub">≈ ${home(total)} for ${state.travellers} traveller${state.travellers > 1 ? "s" : ""}</div>
    </div>
    <div class="stat ${remaining < 0 ? "over" : "ok"}">
      <div class="label">${remaining < 0 ? "Over budget" : "Remaining budget"}</div>
      <div class="value">${won(Math.abs(remaining))}</div>
      <div class="sub">≈ ${home(Math.abs(remaining))}</div>
    </div>
    <div class="stat">
      <div class="label">Per person / per day</div>
      <div class="value">${won(perPerson)}</div>
      <div class="sub">Avg ${won(dailyAvg)} per day (all travellers)</div>
    </div>
    <div class="stat">
      <div class="label">Budget used</div>
      <div class="value">${state.budget > 0 ? Math.round((total / state.budget) * 100) : 0}%</div>
      <div class="progress ${barClass}"><span style="width:${pct}%"></span></div>
    </div>`;
}

function renderExplore() {
  const q = query.trim().toLowerCase();
  const all = [...PLACES, ...FOODS].filter((p) => {
    if (filter !== "all" && p.type !== filter) return false;
    if (!q) return true;
    return (p.name + " " + p.area + " " + p.tip).toLowerCase().includes(q);
  });

  $("addTarget").textContent = "Day " + activeDay;

  if (all.length === 0) {
    $("exploreList").innerHTML = '<p class="empty">Nothing matches your search.</p>';
    return;
  }

  $("exploreList").innerHTML = all
    .map(
      (p) => `
      <article class="place">
        <div class="emoji" aria-hidden="true">${p.emoji}</div>
        <h3>${esc(p.name)}</h3>
        <div class="meta"><span class="tag ${p.type}">${p.type === "food" ? "Food" : "Place"}</span> ${esc(p.area)}</div>
        <div class="tip">${esc(p.tip)}</div>
        <div class="bottom">
          <span class="price">${p.cost === 0 ? "Free" : won(p.cost)}</span>
          <button class="btn small primary" data-action="add" data-id="${p.id}">+ Add</button>
        </div>
      </article>`
    )
    .join("");
}

function renderTabs() {
  let html = "";
  for (let d = 1; d <= state.days; d++) {
    const label = dayLabel(d);
    html += `<button class="tab ${d === activeDay ? "active" : ""}" role="tab" aria-selected="${d === activeDay}" data-action="tab" data-day="${d}">Day ${d}${label ? `<small>${esc(label)}</small>` : ""}</button>`;
  }
  $("dayTabs").innerHTML = html;
}

function renderItems() {
  const list = itemsForDay(activeDay);
  if (list.length === 0) {
    $("itemList").innerHTML = `<li class="empty">Nothing planned for Day ${activeDay} yet. Add places or food from the left, or create your own stop below.</li>`;
    return;
  }

  const dayTotal = list.reduce((s, i) => s + (Number(i.cost) || 0), 0);
  $("itemList").innerHTML =
    list
      .map(
        (i, idx) => `
      <li class="item">
        <input class="time" type="time" value="${esc(i.time || "")}" data-action="time" data-id="${i.id}" aria-label="Time for ${esc(i.name)}" />
        <div>
          <div class="name">${i.type === "food" ? "🍽️ " : i.type === "place" ? "📍 " : "✏️ "}${esc(i.name)}</div>
          <div class="cost">${Number(i.cost) > 0 ? won(i.cost) + " per person" : "Free"}</div>
        </div>
        <div class="actions">
          <button class="icon-btn" title="Move up" aria-label="Move up" data-action="up" data-id="${i.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button class="icon-btn" title="Move down" aria-label="Move down" data-action="down" data-id="${i.id}" ${idx === list.length - 1 ? "disabled" : ""}>↓</button>
          <button class="icon-btn del" title="Remove" aria-label="Remove" data-action="remove" data-id="${i.id}">✕</button>
        </div>
      </li>`
      )
      .join("") +
    `<li class="day-total">Day ${activeDay} total: <strong>${won(dayTotal)}</strong> per person</li>`;
}

function renderPacking() {
  const done = state.packing.filter((p) => p.done).length;
  $("packProgress").textContent = `${done} / ${state.packing.length} packed`;
  $("packList").innerHTML = state.packing
    .map(
      (p) => `
      <li class="pack-item ${p.done ? "done" : ""}">
        <input type="checkbox" ${p.done ? "checked" : ""} data-action="pack-toggle" data-id="${p.id}" aria-label="${esc(p.text)}" />
        <span>${esc(p.text)}</span>
        <button class="icon-btn del" aria-label="Remove ${esc(p.text)}" data-action="pack-remove" data-id="${p.id}">✕</button>
      </li>`
    )
    .join("");
}

function renderAll() {
  renderSettings();
  renderSummary();
  renderExplore();
  renderTabs();
  renderItems();
  renderPacking();
}

/* ---------- Actions ---------- */

function addItem(data) {
  state.items.push({
    id: uid(),
    name: data.name,
    type: data.type,
    cost: Number(data.cost) || 0,
    time: data.time || "",
    day: activeDay
  });
  saveState();
  renderSummary();
  renderItems();
}

function moveItem(id, direction) {
  const dayList = itemsForDay(activeDay);
  const idx = dayList.findIndex((i) => i.id === id);
  const swap = dayList[idx + direction];
  if (idx < 0 || !swap) return;
  const a = state.items.indexOf(dayList[idx]);
  const b = state.items.indexOf(swap);
  [state.items[a], state.items[b]] = [state.items[b], state.items[a]];
  // If both have times, swap them too so the new order sticks.
  const ta = state.items[a].time;
  state.items[a].time = state.items[b].time;
  state.items[b].time = ta;
  saveState();
  renderItems();
}

function buildText() {
  const lines = ["SEOUL TRAVEL PLAN", "================="];
  if (state.startDate) lines.push("Start date: " + state.startDate);
  lines.push(`Days: ${state.days} | Travellers: ${state.travellers}`);
  lines.push("");
  for (let d = 1; d <= state.days; d++) {
    const label = dayLabel(d);
    lines.push(`DAY ${d}${label ? " (" + label + ")" : ""}`);
    const list = itemsForDay(d);
    if (list.length === 0) lines.push("  (nothing planned)");
    list.forEach((i) => {
      lines.push(`  ${i.time ? i.time + "  " : ""}- ${i.name}  [${Number(i.cost) > 0 ? won(i.cost) : "Free"} pp]`);
    });
    lines.push("");
  }
  const perPerson = totalPerPerson();
  const total = perPerson * state.travellers;
  lines.push(`Per person: ${won(perPerson)}`);
  lines.push(`Total: ${won(total)} (about ${home(total)})`);
  lines.push(`Budget: ${won(state.budget)} | Remaining: ${won(state.budget - total)}`);
  return lines.join("\n");
}

function downloadText() {
  const blob = new Blob([buildText()], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "seoul-itinerary.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ---------- Events ---------- */

function bindSettings() {
  $("startDate").addEventListener("input", (e) => {
    state.startDate = e.target.value;
    saveState();
    renderTabs();
  });

  $("days").addEventListener("change", (e) => {
    state.days = Math.round(clamp(e.target.value, 1, 14, 3));
    state.items.forEach((i) => { if (i.day > state.days) i.day = state.days; });
    if (activeDay > state.days) activeDay = state.days;
    saveState();
    renderAll();
  });

  $("travellers").addEventListener("change", (e) => {
    state.travellers = Math.round(clamp(e.target.value, 1, 20, 1));
    saveState();
    renderAll();
  });

  $("budget").addEventListener("input", (e) => {
    state.budget = clamp(e.target.value, 0, 1e10, 0);
    saveState();
    renderSummary();
  });

  $("currency").addEventListener("change", (e) => {
    state.currency = e.target.value;
    state.rate = CURRENCY_DEFAULT_RATES[state.currency];
    saveState();
    renderAll();
  });

  $("rate").addEventListener("input", (e) => {
    state.rate = clamp(e.target.value, 0, 1000, state.rate);
    saveState();
    renderSummary();
  });
}

function bindEvents() {
  bindSettings();

  $("search").addEventListener("input", (e) => {
    query = e.target.value;
    renderExplore();
  });

  $("filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    filter = btn.dataset.filter;
    document.querySelectorAll("#filters .chip").forEach((c) => c.classList.toggle("active", c === btn));
    renderExplore();
  });

  // Explore: add item
  $("exploreList").addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="add"]');
    if (!btn) return;
    const found = [...PLACES, ...FOODS].find((p) => p.id === btn.dataset.id);
    if (found) addItem(found);
    btn.textContent = "✓ Added";
    setTimeout(() => { btn.textContent = "+ Add"; }, 900);
  });

  // Day tabs
  $("dayTabs").addEventListener("click", (e) => {
    const tab = e.target.closest('[data-action="tab"]');
    if (!tab) return;
    activeDay = Number(tab.dataset.day);
    renderTabs();
    renderItems();
    $("addTarget").textContent = "Day " + activeDay;
  });

  // Itinerary list actions
  $("itemList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === "remove") {
      state.items = state.items.filter((i) => i.id !== id);
      saveState();
      renderSummary();
      renderItems();
    } else if (btn.dataset.action === "up") {
      moveItem(id, -1);
    } else if (btn.dataset.action === "down") {
      moveItem(id, 1);
    }
  });

  $("itemList").addEventListener("change", (e) => {
    if (e.target.dataset.action !== "time") return;
    const item = state.items.find((i) => i.id === e.target.dataset.id);
    if (!item) return;
    item.time = e.target.value;
    saveState();
    renderItems();
  });

  // Custom stop
  $("customForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("customName").value.trim();
    if (!name) return;
    addItem({ name, type: "custom", cost: $("customCost").value, time: $("customTime").value });
    e.target.reset();
    $("customName").focus();
  });

  // Packing
  $("packForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("packInput").value.trim();
    if (!text) return;
    state.packing.push({ id: uid(), text, done: false });
    saveState();
    renderPacking();
    e.target.reset();
  });

  $("packList").addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="pack-remove"]');
    if (!btn) return;
    state.packing = state.packing.filter((p) => p.id !== btn.dataset.id);
    saveState();
    renderPacking();
  });

  $("packList").addEventListener("change", (e) => {
    if (e.target.dataset.action !== "pack-toggle") return;
    const item = state.packing.find((p) => p.id === e.target.dataset.id);
    if (!item) return;
    item.done = e.target.checked;
    saveState();
    renderPacking();
  });

  // Export / print / reset
  $("downloadBtn").addEventListener("click", downloadText);

  $("printBtn").addEventListener("click", () => {
    $("printView").textContent = buildText();
    window.print();
  });

  $("resetBtn").addEventListener("click", () => {
    if (!confirm("This will delete your whole plan and packing list. Continue?")) return;
    state = defaultState();
    activeDay = 1;
    saveState();
    renderAll();
  });
}

bindEvents();
renderAll();
