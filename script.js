// Get the elements from the page
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const periodEl = document.getElementById("period");
const dayEl = document.getElementById("day");
const dateEl = document.getElementById("fullDate");
const btn12 = document.getElementById("btn12");
const btn24 = document.getElementById("btn24");

let is24Hour = false;

// Turns 7 into "07"
function pad(number) {
  return String(number).padStart(2, "0");
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();

  periodEl.textContent = hours >= 12 ? "PM" : "AM";
  periodEl.hidden = is24Hour; // AM/PM is only needed in 12-hour mode

  if (!is24Hour) {
    hours = hours % 12 || 12; // 0 becomes 12
  }

  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(now.getMinutes());
  secondsEl.textContent = pad(now.getSeconds());

  dayEl.textContent = now.toLocaleDateString("en-US", { weekday: "long" });
  dateEl.textContent = now.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function setFormat(use24Hour) {
  is24Hour = use24Hour;
  btn12.setAttribute("aria-pressed", !use24Hour);
  btn24.setAttribute("aria-pressed", use24Hour);
  updateClock();
}

btn12.addEventListener("click", () => setFormat(false));
btn24.addEventListener("click", () => setFormat(true));

// Update at the start of every new second, so the clock stays accurate
function tick() {
  updateClock();
  setTimeout(tick, 1000 - (Date.now() % 1000));
}

tick();
