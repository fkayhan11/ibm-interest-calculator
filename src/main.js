import "./style.css";
import {
  validateInputs,
  calculateSimpleInterest,
  calculateCompoundInterest,
  formatCurrency,
} from "./calculator.js";

const DEFAULTS = {
  mode: "simple",
  currency: "USD",
  principal: "1000",
  rate: "10.25",
  years: "5",
};

const state = {
  mode: DEFAULTS.mode,
  currency: DEFAULTS.currency,
};

const form = document.getElementById("calculator-form");
const principalInput = document.getElementById("principal");
const rateInput = document.getElementById("rate");
const rateValOutput = document.getElementById("rate_val");
const yearsInput = document.getElementById("years");
const currencySelect = document.getElementById("currency");
const resetBtn = document.getElementById("reset-btn");
const errorBanner = document.getElementById("error-message");

const modeButtons = document.querySelectorAll(".mode-tab[data-mode]");
const presetButtons = document.querySelectorAll(".preset-btn[data-years]");

const metricPrincipal = document.getElementById("metric-principal");
const metricInterest = document.getElementById("metric-interest");
const metricTotal = document.getElementById("metric-total");
const metricYear = document.getElementById("metric-year");

const summaryEl = document.getElementById("result");
const comparisonEl = document.getElementById("comparison-note");
const scheduleBody = document.getElementById("schedule-body");

function showError(message, field) {
  errorBanner.textContent = message;
  errorBanner.hidden = false;
  if (field === "principal") principalInput.focus();
  if (field === "years") yearsInput.focus();
}

function clearError() {
  errorBanner.textContent = "";
  errorBanner.hidden = true;
}

function updateRateDisplay() {
  const rateNum = parseFloat(rateInput.value);
  rateValOutput.textContent = `${rateNum}%`;
}

function renderSchedule(schedule, currency) {
  scheduleBody.innerHTML = "";
  const fragment = document.createDocumentFragment();

  for (const row of schedule) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.yearIndex}</td>
      <td>${row.calendarYear}</td>
      <td class="num">${formatCurrency(row.startingBalance, currency)}</td>
      <td class="num">${formatCurrency(row.interestEarned, currency)}</td>
      <td class="num">${formatCurrency(row.endingBalance, currency)}</td>
    `;
    fragment.appendChild(tr);
  }

  scheduleBody.appendChild(fragment);
}

function computeAndRender({ focusOnError = false } = {}) {
  const principal = parseFloat(principalInput.value);
  const rate = parseFloat(rateInput.value);
  const years = Number(yearsInput.value);

  const validation = validateInputs({ principal, rate, years });
  if (!validation.valid) {
    if (focusOnError) {
      showError(validation.message, validation.field);
    } else {
      errorBanner.textContent = validation.message;
      errorBanner.hidden = false;
    }
    return;
  }

  clearError();

  const calcFn =
    state.mode === "compound" ? calculateCompoundInterest : calculateSimpleInterest;
  const altFn =
    state.mode === "compound" ? calculateSimpleInterest : calculateCompoundInterest;

  const result = calcFn({ principal, rate, years });
  const altResult = altFn({ principal, rate, years });
  const fmt = (val) => formatCurrency(val, state.currency);

  metricPrincipal.textContent = fmt(result.principal);
  metricInterest.textContent = fmt(result.interest);
  metricTotal.textContent = fmt(result.totalAmount);
  metricYear.textContent = String(result.maturityYear);

  const modeLabel = state.mode === "compound" ? "an annually compounded" : "an";
  summaryEl.innerHTML =
    `If you deposit <mark>${fmt(result.principal)}</mark>, at ${modeLabel} interest rate of ` +
    `<mark>${result.rate}%</mark>, you will receive an amount of <mark>${fmt(result.totalAmount)}</mark>, ` +
    `in the year <mark>${result.maturityYear}</mark>.`;

  const diff = Math.abs(altResult.interest - result.interest);
  if (years > 1 && diff > 0.005) {
    comparisonEl.textContent =
      state.mode === "simple"
        ? `With annual compounding over ${years} years, the interest would be ${fmt(diff)} higher.`
        : `That is ${fmt(diff)} more than simple interest over ${years} years.`;
  } else {
    comparisonEl.textContent = "Simple and annual compound interest match for a 1-year term.";
  }

  renderSchedule(result.schedule, state.currency);
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    modeButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    computeAndRender();
  });
});

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    yearsInput.value = btn.dataset.years;
    computeAndRender();
  });
});

currencySelect.addEventListener("change", () => {
  state.currency = currencySelect.value;
  computeAndRender();
});

rateInput.addEventListener("input", () => {
  updateRateDisplay();
  computeAndRender();
});

principalInput.addEventListener("input", () => computeAndRender());
yearsInput.addEventListener("input", () => computeAndRender());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  computeAndRender({ focusOnError: true });
});

resetBtn.addEventListener("click", () => {
  state.mode = DEFAULTS.mode;
  state.currency = DEFAULTS.currency;
  currencySelect.value = DEFAULTS.currency;
  principalInput.value = DEFAULTS.principal;
  rateInput.value = DEFAULTS.rate;
  yearsInput.value = DEFAULTS.years;

  modeButtons.forEach((b) => {
    const isActive = b.dataset.mode === DEFAULTS.mode;
    b.classList.toggle("active", isActive);
    b.setAttribute("aria-pressed", String(isActive));
  });

  updateRateDisplay();
  computeAndRender();
});

updateRateDisplay();
computeAndRender();
