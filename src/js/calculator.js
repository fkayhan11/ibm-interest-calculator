export const SUPPORTED_CURRENCIES = {
  USD: { code: "USD", locale: "en-US", symbol: "$" },
  EUR: { code: "EUR", locale: "de-DE", symbol: "€" },
  TRY: { code: "TRY", locale: "tr-TR", symbol: "₺" },
  GBP: { code: "GBP", locale: "en-GB", symbol: "£" },
};

/**
 * Validates user-supplied calculator inputs.
 * @param {{ principal: number, rate: number, years: number }} params
 * @returns {{ valid: true } | { valid: false, field: string, message: string }}
 */
export function validateInputs({ principal, rate, years }) {
  if (!Number.isFinite(principal) || principal <= 0) {
    return {
      valid: false,
      field: "principal",
      message: "Enter a positive principal amount greater than zero.",
    };
  }

  if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
    return {
      valid: false,
      field: "rate",
      message: "Enter an annual interest rate between 0% and 100%.",
    };
  }

  if (!Number.isFinite(years) || !Number.isInteger(years) || years < 1 || years > 100) {
    return {
      valid: false,
      field: "years",
      message: "Enter a whole number of years between 1 and 100.",
    };
  }

  return { valid: true };
}

/**
 * Computes simple interest and a year-by-year breakdown.
 * @param {{ principal: number, rate: number, years: number, baseYear?: number }} params
 */
export function calculateSimpleInterest({
  principal,
  rate,
  years,
  baseYear = new Date().getFullYear(),
}) {
  const annualInterest = (principal * rate) / 100;
  const totalInterest = annualInterest * years;
  const totalAmount = principal + totalInterest;
  const maturityYear = baseYear + years;

  const schedule = [];
  for (let i = 1; i <= years; i += 1) {
    const startingBalance = principal + annualInterest * (i - 1);
    const endingBalance = principal + annualInterest * i;
    schedule.push({
      yearIndex: i,
      calendarYear: baseYear + i,
      startingBalance,
      interestEarned: annualInterest,
      endingBalance,
    });
  }

  return {
    mode: "simple",
    principal,
    rate,
    years,
    interest: totalInterest,
    totalAmount,
    maturityYear,
    schedule,
  };
}

/**
 * Computes annually compounded interest and a year-by-year breakdown.
 * @param {{ principal: number, rate: number, years: number, baseYear?: number }} params
 */
export function calculateCompoundInterest({
  principal,
  rate,
  years,
  baseYear = new Date().getFullYear(),
}) {
  const multiplier = 1 + rate / 100;
  const schedule = [];
  let previousBalance = principal;

  for (let i = 1; i <= years; i += 1) {
    const endingBalance = principal * Math.pow(multiplier, i);
    const interestEarned = endingBalance - previousBalance;
    schedule.push({
      yearIndex: i,
      calendarYear: baseYear + i,
      startingBalance: previousBalance,
      interestEarned,
      endingBalance,
    });
    previousBalance = endingBalance;
  }

  const totalAmount = previousBalance;
  const totalInterest = totalAmount - principal;

  return {
    mode: "compound",
    principal,
    rate,
    years,
    interest: totalInterest,
    totalAmount,
    maturityYear: baseYear + years,
    schedule,
  };
}

/**
 * Formats a numeric amount according to the selected currency.
 * @param {number} amount
 * @param {string} currencyCode
 * @returns {string}
 */
export function formatCurrency(amount, currencyCode = "USD") {
  const config = SUPPORTED_CURRENCIES[currencyCode] ?? SUPPORTED_CURRENCIES.USD;
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.code,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
