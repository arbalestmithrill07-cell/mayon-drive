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
    { type: "Sedan",      models: "e.g. Toyota Vios, Corolla Altis", seats: "4–5 seats", trans: "Automatic / Manual", icon: "sedan" },
    { type: "SUV",        models: "e.g. Toyota Fortuner, Montero Sport", seats: "7 seats", trans: "Automatic", icon: "suv" },
    { type: "MPV",        models: "e.g. Toyota Innova, Mitsubishi Xpander", seats: "7–8 seats", trans: "Automatic / Manual", icon: "suv" },
    { type: "Van",        models: "e.g. Toyota Hiace, Nissan Urvan", seats: "12–15 seats", trans: "With driver", icon: "van" },
  ],
};

/* ---------- Icons ---------- */
const CAR_ICONS = {
  sedan: '<svg viewBox="0 0 64 28"><path d="M6 20c-2 0-4-1-4-3v-3c0-2 1.5-3 3.5-3.3L14 9.5 21 4c1.3-1 3-1.5 4.6-1.5H40c2 0 3.8.8 5.2 2.2L50.5 10l7 1.2C60 11.6 62 13.4 62 16v1.5c0 1.5-1 2.5-2.5 2.5H57a6 6 0 0 0-12 0H19a6 6 0 0 0-12 0H6Zm13-10.5h11V5h-5.4c-1 0-1.9.3-2.6.9L19 9.5Zm14 0h13l-3.6-3.6A3.5 3.5 0 0 0 40 5h-7v4.5ZM13 25a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm38 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>',
  suv:   '<svg viewBox="0 0 64 30"><path d="M5 22c-2 0-3-1-3-3v-5c0-2 1.2-3.4 3.2-3.8L12 9l5-6c.8-1 2-1.5 3.3-1.5H44c1.4 0 2.7.6 3.6 1.7L53 9.5l6 1.2c2 .4 3 1.8 3 3.8V19c0 1.8-1 3-3 3h-2a6 6 0 0 0-12 0H19a6 6 0 0 0-12 0H5Zm12-12.5h13V4h-9.2c-.8 0-1.5.4-2 1L17 9.5Zm16 0h16l-4-4.7A2.5 2.5 0 0 0 43 4H33v5.5ZM13 27a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm38 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>',
  van:   '<svg viewBox="0 0 64 30"><path d="M4 22c-1.5 0-2.5-1-2.5-2.5V6C1.5 3.5 3.5 1.5 6 1.5h36c1.6 0 3 .7 4 2L56 13l4.3 1.3c1.4.4 2.2 1.6 2.2 3V20c0 1.2-.8 2-2 2H57a6 6 0 0 0-12 0H19a6 6 0 0 0-12 0H4Zm2-17v7h10V5H6Zm13 0v7h10V5H19Zm13 0v7h10V5H32Zm13 0v7h8.5L46.4 5.6A1.5 1.5 0 0 0 45 5ZM13 27a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm38 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>',
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const WA_NUMBER = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
const HAS_NUMBER = WA_NUMBER.length >= 10 && WA_NUMBER.length <= 15;

// api.whatsapp.com is used instead of wa.me: some PH ISP/router DNS servers
// fail to resolve wa.me (DNS_PROBE_FINISHED_NXDOMAIN).
function waLink(text) {
  const phone = HAS_NUMBER ? `phone=${WA_NUMBER}&` : "";
  return `https://api.whatsapp.com/send?${phone}text=${encodeURIComponent(text)}`;
}

/* ---------- Direct-chat mode (only when a number is set) ---------- */
if (HAS_NUMBER) {
  const quickMsg = `Hi ${CONFIG.businessName}! I'd like to ask about renting a car.`;
  $$(".js-wa-quick").forEach((a) => { a.href = waLink(quickMsg); a.hidden = false; });
  $("#bookIntro").innerHTML = "Fill in the form and tap <strong>Review Request</strong>, then <strong>Send to Mayon Drive</strong>. WhatsApp opens a chat with us with your booking already typed in — just press send. Your ride is confirmed when we reply with availability and the rate.";
  $("#contactTitle").textContent = "Prefer to chat first?";
  $("#contactText").textContent = "Tap the green WhatsApp button anytime to message our team directly.";
  $("#sendLabel").textContent = "Send to Mayon Drive on WhatsApp";
  $("#sendNote").textContent = "WhatsApp opens a chat with Mayon Drive with your request typed in. Tap Send to submit it.";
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

/* ---------- Mobile menu ---------- */
const nav = $("#nav");
const toggle = $("#menuToggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
$$("#nav a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

/* ---------- Fleet ---------- */
const fleetGrid = $("#fleetGrid");
const vehicleSelect = $("#vehicleSelect");

CONFIG.fleet.forEach((car) => {
  const card = document.createElement("article");
  card.className = "car-card";
  card.innerHTML = `
    <div class="car-visual">${CAR_ICONS[car.icon] || CAR_ICONS.sedan}</div>
    <div class="car-body">
      <h3>${car.type}</h3>
      <p class="models">${car.models}</p>
      <ul class="specs"><li>${car.seats}</li><li>${car.trans}</li></ul>
      <a href="#book" class="btn btn-gold btn-sm" data-vehicle="${car.type}">Reserve</a>
    </div>`;
  fleetGrid.appendChild(card);

  const opt = document.createElement("option");
  opt.value = car.type;
  opt.textContent = `${car.type} (${car.seats})`;
  vehicleSelect.appendChild(opt);
});
const anyOpt = document.createElement("option");
anyOpt.value = "Any available / recommend for me";
anyOpt.textContent = "Not sure — recommend for me";
vehicleSelect.appendChild(anyOpt);

fleetGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-vehicle]");
  if (btn) vehicleSelect.value = btn.dataset.vehicle;
});

/* ---------- Pre-select service / tour from links ---------- */
const form = $("#bookingForm");
const serviceSelect = $("#serviceSelect");

$$(".js-pick-service").forEach((a) => a.addEventListener("click", () => {
  serviceSelect.value = a.dataset.service;
}));
$$(".js-pick-tour").forEach((a) => a.addEventListener("click", () => {
  serviceSelect.value = "Bicol Tour";
  form.dropoff.value = a.dataset.tour;
}));

/* ---------- Booking form → WhatsApp ---------- */
const errorBox = $("#formError");
form.pickupDate.min = todayISO();
form.returnDate.min = todayISO();
form.pickupDate.addEventListener("change", () => {
  form.returnDate.min = form.pickupDate.value || todayISO();
});
$("#year").textContent = new Date().getFullYear();

const preview = $("#requestPreview");
const message = $("#requestMessage");
const share = $("#sendBtn");
const copyStatus = $("#copyStatus");

function clearPreview() {
  preview.hidden = true;
  message.value = "";
  share.removeAttribute("href");
  copyStatus.textContent = "";
}
form.addEventListener("input", clearPreview);
$$("[data-vehicle], .js-pick-service, .js-pick-tour").forEach((link) => {
  link.addEventListener("click", clearPreview);
});

// Validate; returns the WhatsApp message text, or null if invalid.
function buildBooking() {
  errorBox.textContent = "";
  $$(".invalid", form).forEach((el) => el.classList.remove("invalid"));

  const required = ["name", "phone", "service", "vehicle", "pickup", "pickupDate", "pickupTime"];
  const missing = required.filter((n) => !form[n].value.trim());
  missing.forEach((n) => form[n].classList.add("invalid"));
  if (missing.length) {
    errorBox.textContent = "Please fill in all required fields marked with *.";
    form[missing[0]].focus();
    return;
  }

  const phoneDigits = form.phone.value.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    form.phone.classList.add("invalid");
    errorBox.textContent = "Please enter a valid mobile number.";
    form.phone.focus();
    return;
  }

  if (form.pickupDate.value < todayISO()) {
    form.pickupDate.classList.add("invalid");
    errorBox.textContent = "Pick-up date can't be in the past.";
    return;
  }

  if (form.returnDate.value && form.returnDate.value < form.pickupDate.value) {
    form.returnDate.classList.add("invalid");
    errorBox.textContent = "Return date must be on or after the pick-up date.";
    return;
  }

  const v = (n) => form[n].value.trim();
  const ref = bookingRef();
  const lines = [
    `🚗 *NEW BOOKING REQUEST*`,
    `*${CONFIG.businessName}*`,
    `Ref: *${ref}*`,
    ``,
    `👤 *Name:* ${v("name")}`,
    `📱 *Mobile:* ${v("phone")}`,
    ``,
    `🛎️ *Service:* ${v("service")}`,
    `🚙 *Vehicle:* ${v("vehicle")}`,
    `📍 *Pick-up:* ${v("pickup")}`,
    v("dropoff") ? `🏁 *Drop-off / Destination:* ${v("dropoff")}` : null,
    `📅 *Pick-up date:* ${formatDate(v("pickupDate"))} at ${formatTime(v("pickupTime"))}`,
    v("returnDate") ? `🔁 *Return date:* ${formatDate(v("returnDate"))}` : null,
    `👥 *Passengers:* ${v("passengers") || "1"}`,
    v("notes") ? `📝 *Notes:* ${v("notes")}` : null,
    ``,
    `Please confirm availability and rate. Thank you!`,
  ].filter((l) => l !== null);

  return lines.join("\n");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearPreview();
  const text = buildBooking();
  if (!text) return;
  message.value = text;
  share.href = waLink(text);
  preview.hidden = false;
  message.focus({ preventScroll: true });
  preview.scrollIntoView({ block: "nearest" });
});

$("#copyRequest").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    copyStatus.textContent = "Request copied.";
  } catch {
    message.focus();
    message.select();
    copyStatus.textContent = "Use your device’s Copy command to copy the selected request.";
  }
});
