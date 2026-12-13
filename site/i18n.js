// The page language decides the texts and the number format of every chart.
export const LANG = document.documentElement.lang === "en" ? "en" : "fr";
export const LOCALE = LANG === "en" ? "en-GB" : "fr-FR";

export function number(value, options = {}) {
  return value.toLocaleString(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1, ...options });
}

// French puts a (non-breaking) space before %, English does not.
export function percent(value) {
  return LANG === "en" ? `${number(value)}%` : `${number(value)} %`;
}

export function points(value) {
  const unit = Math.abs(value) < 2 ? "pt" : "pts";
  return `${number(value, { signDisplay: "exceptZero" })} ${unit}`;
}

export function integer(value) {
  return value.toLocaleString(LOCALE);
}
