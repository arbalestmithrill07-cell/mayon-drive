/* =========================================================
   Mayon Drive — site config
   Edit these values to update the website.
   ========================================================= */
const CONFIG = {
  // Business WhatsApp number. Leave "" until you have it.
  //  - Empty: customers review/copy their request and pick the recipient in WhatsApp.
  //  - Set (international format, digits only, e.g. "639XXXXXXXXX"): the booking
  //    button opens a WhatsApp chat straight to this number with the booking typed in,
  //    and the "Chat on WhatsApp" buttons appear.
  whatsappNumber: "",

  businessName: "Mayon Drive Car Rental Services",

  // Fleet shown on the website and in the booking form.
  // Change names, example models, seats or add/remove entries freely.
  fleet: [
    { type: "Sedan", models: "e.g. Toyota Vios, Corolla Altis",        seats: "4–5 seats",   trans: "Automatic / Manual", best: "City trips & couples",    icon: "sedan" },
    { type: "SUV",   models: "e.g. Toyota Fortuner, Montero Sport",    seats: "7 seats",     trans: "Automatic",          best: "Mountain roads & tours", icon: "suv" },
    { type: "MPV",   models: "e.g. Toyota Innova, Mitsubishi Xpander", seats: "7–8 seats",   trans: "Automatic / Manual", best: "Families & luggage",     icon: "suv" },
    { type: "Van",   models: "e.g. Toyota Hiace, Nissan Urvan",        seats: "12–15 seats", trans: "With driver",        best: "Groups & events",        icon: "van" },
  ],
};

/* ---------- Icons ---------- */
const CAR_ICONS = {
  sedan: '<svg viewBox="0 0 64 28" aria-hidden="true"><path d="M6 20c-2 0-4-1-4-3v-3c0-2 1.5-3 3.5-3.3L14 9.5 21 4c1.3-1 3-1.5 4.6-1.5H40c2 0 3.8.8 5.2 2.2L50.5 10l7 1.2C60 11.6 62 13.4 62 16v1.5c0 1.5-1 2.5-2.5 2.5H57a6 6 0 0 0-12 0H19a6 6 0 0 0-12 0H6Zm13-10.5h11V5h-5.4c-1 0-1.9.3-2.6.9L19 9.5Zm14 0h13l-3.6-3.6A3.5 3.5 0 0 0 40 5h-7v4.5ZM13 25a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm38 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>',
  suv:   '<svg viewBox="0 0 64 30" aria-hidden="true"><path d="M5 22c-2 0-3-1-3-3v-5c0-2 1.2-3.4 3.2-3.8L12 9l5-6c.8-1 2-1.5 3.3-1.5H44c1.4 0 2.7.6 3.6 1.7L53 9.5l6 1.2c2 .4 3 1.8 3 3.8V19c0 1.8-1 3-3 3h-2a6 6 0 0 0-12 0H19a6 6 0 0 0-12 0H5Zm12-12.5h13V4h-9.2c-.8 0-1.5.4-2 1L17 9.5Zm16 0h16l-4-4.7A2.5 2.5 0 0 0 43 4H33v5.5ZM13 27a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm38 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>',
  van:   '<svg viewBox="0 0 64 30" aria-hidden="true"><path d="M4 22c-1.5 0-2.5-1-2.5-2.5V6C1.5 3.5 3.5 1.5 6 1.5h36c1.6 0 3 .7 4 2L56 13l4.3 1.3c1.4.4 2.2 1.6 2.2 3V20c0 1.2-.8 2-2 2H57a6 6 0 0 0-12 0H19a6 6 0 0 0-12 0H4Zm2-17v7h10V5H6Zm13 0v7h10V5H19Zm13 0v7h10V5H32Zm13 0v7h8.5L46.4 5.6A1.5 1.5 0 0 0 45 5ZM13 27a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm38 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>',
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
document.documentElement.classList.add("js");

const WA_NUMBER = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
const HAS_NUMBER = WA_NUMBER.length >= 10 && WA_NUMBER.length <= 15;

// api.whatsapp.com is used instead of wa.me: some PH ISP/router DNS servers
// fail to resolve wa.me (DNS_PROBE_FINISHED_NXDOMAIN).
function waLink(text) {
  const phone = HAS_NUMBER ? `phone=${WA_NUMBER}&` : "";
  return `https://api.whatsapp.com/send?${phone}text=${encodeURIComponent(text)}`;
}

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-PH", { weekday: "short", year: "numeric", month: "short", day: "numeric" });
}

function formatTime(t) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${ampm}`;
}

function bookingRef() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MD-${ymd}-${rand}`;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Direct-chat mode (only when a number is set) ---------- */
if (HAS_NUMBER) {
  const quickMsg = `Hi ${CONFIG.businessName}! I'd like to ask about renting a car.`;
  $$(".js-wa-quick").forEach((a) => { a.href = waLink(quickMsg); a.hidden = false; });
  $("#bookIntro").textContent = "Three quick steps. At the end, WhatsApp opens a chat with us with your booking already typed in — just press send. Your ride is confirmed when we reply with availability and the rate.";
  $("#contactTitle").textContent = "Prefer to chat first?";
  $("#contactText").textContent = "Tap the green WhatsApp button anytime to message our team directly.";
  $("#sendLabel").textContent = "Send to Mayon Drive";
  $("#sendNote").textContent = "WhatsApp opens a chat with Mayon Drive with your request typed in. Tap Send to submit it.";
}

/* ---------- Header: solid on scroll, mobile menu, active link ---------- */
const header = $("#siteHeader");
const nav = $("#nav");
const toggle = $("#menuToggle");
const toTop = $("#toTop");

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 30);
  toTop.classList.toggle("show", y > 700);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  nav.classList.toggle("open", open);
  header.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("#nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

const navLinks = $$('#nav a[href^="#"]:not(.btn)');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) sectionObserver.observe(s); });

/* ---------- Fleet cards + vehicle choices ---------- */
const fleetGrid = $("#fleetGrid");
const vehicleChoices = $("#vehicleChoices");

fleetGrid.innerHTML = CONFIG.fleet.map((car) => `
  <article class="car-card reveal">
    <div class="car-visual">${CAR_ICONS[car.icon] || CAR_ICONS.sedan}<span class="car-seats">${esc(car.seats)}</span></div>
    <div class="car-body">
      <h3>${esc(car.type)}</h3>
      <p class="models">${esc(car.models)}</p>
      <ul class="specs"><li>${esc(car.trans)}</li><li>${esc(car.best)}</li></ul>
      <a href="#book" class="btn btn-gold btn-sm" data-vehicle="${esc(car.type)}">Reserve</a>
    </div>
  </article>`).join("");

const vehicles = [...CONFIG.fleet, { type: "Any available / recommend for me", label: "Not sure", models: "We'll recommend the best fit", seats: "", icon: "sedan" }];
vehicleChoices.innerHTML = vehicles.map((car, i) => `
  <label class="choice">
    <input type="radio" name="vehicle" id="vh-${i}" value="${esc(car.type)}" />
    <span class="v-card">${CAR_ICONS[car.icon] || CAR_ICONS.sedan}
      <span><b>${esc(car.label || car.type)}</b><small>${esc(car.seats ? `${car.seats} · ${car.models.replace(/^e\.g\. /, "")}` : car.models)}</small></span>
    </span>
  </label>`).join("");

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("in"); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  el.style.setProperty("--d", `${Math.min(siblings.indexOf(el), 5) * 0.07}s`);
  revealObserver.observe(el);
});

/* ---------- Service card spotlight ---------- */
$$(".service-card").forEach((card) => card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
}));

/* ---------- Booking wizard ---------- */
const form = $("#bookingForm");
const panels = $$(".step-panel", form);
const progressItems = $$("#progress li");
const progressFill = $("#progressFill");
const prevBtn = $("#prevBtn");
const prevLabel = $("#prevLabel");
const nextBtn = $("#nextBtn");
const nextLabel = $("#nextLabel");
const errorBox = $("#formError");
const message = $("#requestMessage");
const share = $("#sendBtn");
const copyStatus = $("#copyStatus");
const NEXT_LABELS = ["Next: Vehicle", "Next: Your details", "Review request"];
let step = 0;

const field = (n) => form.elements[n];
const val = (n) => (field(n)?.value || "").trim();

function setRadio(name, value) {
  const radio = $$(`input[name="${name}"]`, form).find((r) => r.value === value);
  if (radio) radio.checked = true;
}

function showStep(n, { scroll = true } = {}) {
  step = n;
  panels.forEach((p, i) => { p.hidden = i !== n; });
  progressItems.forEach((li, i) => {
    li.classList.toggle("active", i === n);
    li.classList.toggle("done", i < n);
  });
  progressFill.style.width = `${((n + 1) / panels.length) * 100}%`;
  prevBtn.hidden = n === 0;
  nextBtn.hidden = n === 3;
  if (n < 3) nextLabel.textContent = NEXT_LABELS[n];
  prevLabel.textContent = n === 3 ? "Edit details" : "Back";
  errorBox.textContent = "";
  if (scroll) form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function fail(msg, el) {
  errorBox.textContent = msg;
  if (el) {
    const isField = el.matches("input, select, textarea");
    el.classList.add(isField ? "invalid" : "group-invalid");
    (isField ? el : el.querySelector("input"))?.focus({ preventScroll: true });
  }
  return false;
}

function clearErrors() {
  errorBox.textContent = "";
  $$(".invalid", form).forEach((el) => el.classList.remove("invalid"));
  $$(".group-invalid", form).forEach((el) => el.classList.remove("group-invalid"));
}

function validateStep(n) {
  clearErrors();
  if (n === 0) {
    if (!val("service")) return fail("Please choose a service.", $("#serviceChoices"));
    if (!val("pickup")) return fail("Please enter your pick-up location.", field("pickup"));
    if (!val("pickupDate")) return fail("Please choose a pick-up date.", field("pickupDate"));
    if (val("pickupDate") < todayISO()) return fail("Pick-up date can't be in the past.", field("pickupDate"));
    if (!val("pickupTime")) return fail("Please choose a pick-up time.", field("pickupTime"));
    if (val("returnDate") && val("returnDate") < val("pickupDate")) return fail("Return date must be on or after the pick-up date.", field("returnDate"));
  }
  if (n === 1) {
    if (!val("vehicle")) return fail("Please choose a vehicle (or “Not sure”).", vehicleChoices);
    const p = Number(val("passengers"));
    if (!Number.isInteger(p) || p < 1 || p > 30) return fail("Passengers must be between 1 and 30.", field("passengers"));
  }
  if (n === 2) {
    if (!val("name")) return fail("Please enter your full name.", field("name"));
    if (val("phone").replace(/\D/g, "").length < 10) return fail("Please enter a valid mobile number.", field("phone"));
  }
  return true;
}

function buildBooking() {
  return [
    `🚗 *NEW BOOKING REQUEST*`,
    `*${CONFIG.businessName}*`,
    `Ref: *${bookingRef()}*`,
    ``,
    `👤 *Name:* ${val("name")}`,
    `📱 *Mobile:* ${val("phone")}`,
    ``,
    `🛎️ *Service:* ${val("service")}`,
    `🚙 *Vehicle:* ${val("vehicle")}`,
    `📍 *Pick-up:* ${val("pickup")}`,
    val("dropoff") ? `🏁 *Drop-off / Destination:* ${val("dropoff")}` : null,
    `📅 *Pick-up date:* ${formatDate(val("pickupDate"))} at ${formatTime(val("pickupTime"))}`,
    val("returnDate") ? `🔁 *Return date:* ${formatDate(val("returnDate"))}` : null,
    `👥 *Passengers:* ${val("passengers") || "1"}`,
    val("notes") ? `📝 *Notes:* ${val("notes")}` : null,
    ``,
    `Please confirm availability and rate. Thank you!`,
  ].filter((l) => l !== null).join("\n");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (step > 2 || !validateStep(step)) return;
  if (step < 2) { showStep(step + 1); return; }
  const text = buildBooking();
  message.value = text;
  share.href = waLink(text);
  copyStatus.textContent = "";
  showStep(3);
});

prevBtn.addEventListener("click", () => showStep(step === 3 ? 0 : step - 1));

/* Live trip summary */
function updateSummary() {
  const when = val("pickupDate") ? `${formatDate(val("pickupDate"))}${val("pickupTime") ? `, ${formatTime(val("pickupTime"))}` : ""}` : "";
  const data = {
    service: val("service"), vehicle: val("vehicle"), pickup: val("pickup"), dropoff: val("dropoff"),
    when, returnDate: formatDate(val("returnDate")), passengers: val("passengers") || "1",
  };
  $$("[data-sum]").forEach((dd) => {
    const v = data[dd.dataset.sum];
    dd.textContent = v || "—";
    dd.classList.toggle("filled", Boolean(v) && dd.dataset.sum !== "passengers");
  });
}

form.addEventListener("input", (e) => {
  e.target.classList.remove("invalid");
  e.target.closest(".group-invalid")?.classList.remove("group-invalid");
  updateSummary();
});
form.addEventListener("change", updateSummary);

/* Passenger stepper */
const pax = field("passengers");
function bumpPax(d) {
  pax.value = Math.min(30, Math.max(1, (Number(pax.value) || 1) + d));
  pax.dispatchEvent(new Event("input", { bubbles: true }));
}
$("#paxMinus").addEventListener("click", () => bumpPax(-1));
$("#paxPlus").addEventListener("click", () => bumpPax(1));

/* Dates */
field("pickupDate").min = todayISO();
field("returnDate").min = todayISO();
$("#qb-date").min = todayISO();
field("pickupDate").addEventListener("change", () => { field("returnDate").min = val("pickupDate") || todayISO(); });

/* Copy request */
$("#copyRequest").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    copyStatus.textContent = "";
    toast("Request copied ✓");
  } catch {
    message.focus();
    message.select();
    copyStatus.textContent = "Use your device’s Copy command to copy the selected request.";
  }
});

/* ---------- Shortcuts into the wizard ---------- */
function goToBooking() {
  showStep(0, { scroll: false });
  updateSummary();
}

fleetGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-vehicle]");
  if (!btn) return;
  setRadio("vehicle", btn.dataset.vehicle);
  goToBooking();
});
$$(".js-pick-service").forEach((a) => a.addEventListener("click", () => {
  setRadio("service", a.dataset.service);
  goToBooking();
}));
$$(".js-pick-tour").forEach((a) => a.addEventListener("click", () => {
  setRadio("service", "Bicol Tour");
  field("dropoff").value = a.dataset.tour;
  goToBooking();
}));

$("#quickBook").addEventListener("submit", (e) => {
  e.preventDefault();
  if ($("#qb-service").value) setRadio("service", $("#qb-service").value);
  if ($("#qb-pickup").value.trim()) field("pickup").value = $("#qb-pickup").value.trim();
  if ($("#qb-date").value) field("pickupDate").value = $("#qb-date").value;
  goToBooking();
  $("#book").scrollIntoView({ behavior: "smooth" });
});

$("#year").textContent = new Date().getFullYear();
showStep(0, { scroll: false });
updateSummary();
