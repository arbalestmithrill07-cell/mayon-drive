"use strict";

const $ = selector => document.querySelector(selector);
const form = $("#trip");
const { pickup, dropoff, start, end, time, passengers, customer, notes, service } = form.elements;
const toggle = $(".extra-toggle");
const more = $("#more");
const errorMessage = $("#error");
const handoff = $("#handoff");
const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
});
const philippineClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Manila", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

function manilaNow() {
  const parts = Object.fromEntries(philippineClock.formatToParts(new Date()).map(part => [part.type, part.value]));
  return { date: parts.year + "-" + parts.month + "-" + parts.day, time: parts.hour + ":" + parts.minute };
}

function showDate(field) {
  return dateLabel.format(field.valueAsDate);
}

function showTime() {
  const [hour, minute] = time.value.split(":");
  return (Number(hour) % 12 || 12) + ":" + minute + (hour >= 12 ? " PM" : " AM");
}

function refreshDates() {
  const now = manilaNow();
  start.min = now.date;
  end.min = start.value > now.date ? start.value : now.date;
  time.min = start.value === now.date ? now.time : "";
  for (const field of [start, end, time]) {
    const picker = field.parentElement;
    picker.classList.toggle("filled", Boolean(field.value));
    picker.querySelector("span").textContent = field === time
      ? (time.value ? showTime() : "Select time")
      : (field.value ? showDate(field) : "Select date");
  }
}

function clearFeedback() {
  errorMessage.textContent = "";
  const invalidField = form.querySelector("[aria-invalid]");
  invalidField?.removeAttribute("aria-invalid");
  invalidField?.removeAttribute("aria-describedby");
  handoff.hidden = true;
  handoff.querySelector("a").removeAttribute("href");
}

function updateService() {
  const transfer = $("#service-plane").checked || $("#service-route").checked;
  $(".destination").hidden = dropoff.disabled = !transfer;
  $(".return").hidden = end.disabled = transfer;
  $(".fields").classList.toggle("transfer", transfer);
  clearFeedback();
  refreshDates();
}

function showExtras(open) {
  more.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector("span").textContent = open ? "Hide trip details" :
    ([customer, passengers, notes].some(field => field.value) ? "Edit trip details" : "Add trip details");
}

toggle.addEventListener("click", () => showExtras(more.hidden));
form.addEventListener("input", event => {
  clearFeedback();
  if (event.target.name === "service") updateService();
  if ([start, end, time].includes(event.target)) refreshDates();
});
form.addEventListener("focusin", refreshDates);
// Use the whole control as the tap target on browsers with a native picker.
for (const field of [start, end, time]) {
  field.addEventListener("click", event => {
    if (!field.showPicker) return;
    try {
      field.showPicker();
      event.preventDefault();
    } catch {
      // Keep the browser's default interaction if it cannot launch a picker here.
    }
  });
}
window.addEventListener("pageshow", updateService);
document.querySelectorAll(".service").forEach(card => {
  card.addEventListener("click", () => {
    $("#service-" + card.dataset.service).checked = true;
    updateService();
    pickup.focus({ preventScroll: true });
  });
});

function invalid(field, message) {
  if (more.contains(field)) showExtras(true);
  errorMessage.textContent = message;
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", "error");
  field.focus();
}

function bookingMessage() {
  const lines = [
    customer.value.trim() && "Name: " + customer.value.trim(),
    "Service: " + service.value,
    "Pick-up: " + pickup.value.trim(),
    !dropoff.disabled && "Drop-off: " + dropoff.value.trim(),
    "Pick-up date: " + showDate(start),
    "Pick-up time: " + showTime() + " (Philippine time)",
    !end.disabled && "Return date: " + showDate(end),
    passengers.value && "Passengers: " + passengers.value,
    notes.value.trim() && "Notes: " + notes.value.trim()
  ].filter(Boolean);
  return [
    "Hi Mayon Drive! I'd like to request a booking.",
    lines.join("\n"),
    "Could you please confirm availability and the rate? Thank you!"
  ].join("\n\n");
}

form.addEventListener("submit", event => {
  event.preventDefault();
  clearFeedback();
  refreshDates();
  const now = manilaNow();
  if (!pickup.value.trim()) return invalid(pickup, "Enter your pick-up location.");
  if (!dropoff.disabled && !dropoff.value.trim()) return invalid(dropoff, "Enter your drop-off location.");
  if (!start.value || start.value < now.date) return invalid(start, "Choose today or a future pick-up date.");
  if (!end.disabled && (!end.value || end.value < start.value)) {
    return invalid(end, "Choose a return date on or after your pick-up date.");
  }
  if (!time.value || (start.value === now.date && time.value <= now.time)) {
    return invalid(time, "Choose a future pick-up time in Philippine time.");
  }
  if (!passengers.validity.valid) return invalid(passengers, "Enter a passenger count between 1 and 999.");

  const url = new URL("https://wa.me/639XXXXXXXXX");
  url.searchParams.set("text", bookingMessage());
  const link = handoff.querySelector("a");
  link.href = url.href;
  handoff.hidden = false;
  link.click();
});

const menu = $("#menu-button");
const navigation = $("#navigation");
function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navigation.classList.toggle("open", open);
}
menu.addEventListener("click", () => showMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".header")) showMenu(false);
});
const links = [...navigation.querySelectorAll("a")];
function updateNavigation() {
  const position = window.scrollY + document.querySelector(".header").offsetHeight + 50;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const selected = atEnd ? links[links.length - 1] : links.filter(link => $(link.hash).offsetTop <= position).pop();
  for (const link of links) {
    if (link === selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
form.hidden = false;
updateService();
updateNavigation();
