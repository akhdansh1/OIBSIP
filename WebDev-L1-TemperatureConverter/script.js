// Temperature Converter — vanilla JavaScript
// Converts between Celsius, Fahrenheit and Kelvin with input validation
// and an absolute zero check.

const ABSOLUTE_ZERO = { C: -273.15, F: -459.67, K: 0 };
const SYMBOL = { C: "°C", F: "°F", K: "K" };
const SCALE_MIN_C = -50; // the visual scale runs from −50 °C …
const SCALE_MAX_C = 150; // … to 150 °C

const form = document.getElementById("converter-form");
const input = document.getElementById("temp-input");
const message = document.getElementById("input-message");
const results = document.getElementById("results");
const emptyState = document.getElementById("results-empty");
const resultList = document.getElementById("result-list");
const staleNote = document.getElementById("results-stale");
const scale = document.getElementById("scale");
const marker = document.getElementById("scale-marker");
const scaleCaption = document.getElementById("scale-caption");
const outputs = {
  C: document.getElementById("out-c"),
  F: document.getElementById("out-f"),
  K: document.getElementById("out-k"),
};

// ---------- Conversion ----------
function toCelsius(value, unit) {
  if (unit === "F") return (value - 32) * 5 / 9;
  if (unit === "K") return value - 273.15;
  return value;
}

function fromCelsius(celsius) {
  return {
    C: celsius,
    F: celsius * 9 / 5 + 32,
    K: celsius + 273.15,
  };
}

// ---------- Formatting ----------
// Round to 2 decimals, drop trailing zeros, use a real minus sign.
function format(number) {
  const rounded = Math.round(number * 100) / 100;
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return clean
    .toLocaleString("en-US", { maximumFractionDigits: 2 })
    .replace("-", "−");
}

// ---------- Validation ----------
// Accepts numbers like 36.6, -12, +4, .5 and 36,6 (comma as a decimal mark).
const NUMBER_PATTERN = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/;

function parseTemperature(raw) {
  const text = raw.trim().replace(/\u2212/g, "-"); // allow a typed "−"
  if (text === "") return { error: "Enter a temperature to convert." };
  if (!NUMBER_PATTERN.test(text)) {
    return { error: `"${raw.trim()}" isn't a number. Use digits only, for example 36.6 or -12.` };
  }
  return { value: parseFloat(text.replace(",", ".")) };
}

function checkAbsoluteZero(value, unit) {
  if (value < ABSOLUTE_ZERO[unit]) {
    return `${format(value)} ${SYMBOL[unit]} is below absolute zero (${format(ABSOLUTE_ZERO[unit])} ${SYMBOL[unit]}), the coldest temperature possible. Enter a value at or above it.`;
  }
  return "";
}

function showError(text) {
  message.textContent = text;
  input.setAttribute("aria-invalid", "true");
}

function clearError() {
  message.textContent = "";
  input.removeAttribute("aria-invalid");
}

function selectedUnit() {
  return form.querySelector('input[name="unit"]:checked').value;
}

// ---------- Rendering ----------
function renderResults(values, inputUnit) {
  Object.keys(outputs).forEach((unit) => {
    outputs[unit].textContent = format(values[unit]);
    outputs[unit].closest(".result").classList.toggle("is-input", unit === inputUnit);
  });

  emptyState.hidden = true;
  resultList.hidden = false;
  scale.hidden = false;
  staleNote.hidden = true;
  results.classList.remove("is-stale");

  renderScale(values.C);
}

function renderScale(celsius) {
  const percent = ((celsius - SCALE_MIN_C) / (SCALE_MAX_C - SCALE_MIN_C)) * 100;
  const clamped = Math.min(100, Math.max(0, percent));
  marker.style.setProperty("--marker", `${clamped}%`);

  if (celsius < SCALE_MIN_C) {
    scaleCaption.textContent = `${format(celsius)} °C is colder than this scale shows.`;
  } else if (celsius > SCALE_MAX_C) {
    scaleCaption.textContent = `${format(celsius)} °C is hotter than this scale shows.`;
  } else if (celsius <= 0) {
    scaleCaption.textContent = "At or below the freezing point of water.";
  } else if (celsius >= 100) {
    scaleCaption.textContent = "At or above the boiling point of water at sea level.";
  } else {
    scaleCaption.textContent = "Between freezing and boiling water.";
  }
}

function markStale() {
  if (resultList.hidden) return;
  results.classList.add("is-stale");
  staleNote.hidden = false;
}

// ---------- Events ----------
// Real-time validation while typing: flag non-numeric text straight away.
input.addEventListener("input", () => {
  const text = input.value.trim();
  if (text === "" || text === "-" || text === "+" || text === "−") {
    clearError();
  } else {
    const parsed = parseTemperature(input.value);
    if (parsed.error) showError(parsed.error);
    else clearError();
  }
  markStale();
});

form.querySelectorAll('input[name="unit"]').forEach((radio) => {
  radio.addEventListener("change", markStale);
});

// Convert on button click (or Enter, which submits the form).
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const unit = selectedUnit();
  const parsed = parseTemperature(input.value);
  if (parsed.error) {
    showError(parsed.error);
    input.focus();
    return;
  }

  const zeroError = checkAbsoluteZero(parsed.value, unit);
  if (zeroError) {
    showError(zeroError);
    input.focus();
    return;
  }

  clearError();
  renderResults(fromCelsius(toCelsius(parsed.value, unit)), unit);
});
