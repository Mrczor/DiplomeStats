import * as Plot from "https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6/+esm";
import { LANG, number, percent, integer } from "./i18n.js";

const TEXT = {
  fr: {
    aria: "Nuage de points : taux d'emploi des universités selon leur taux de proposition MonMaster",
    xShort: "Taux de proposition (%)",
    xLong: "Taux de proposition MonMaster (%) · plus il est bas, plus le master est sélectif",
    yLabel: "Taux d'emploi (%)",
    tip: (item) =>
      `${item.name}\nPropositions : ${percent(item.offer_rate)} de ${integer(item.candidates)} candidats\n` +
      `Emploi : ${percent(item.employment_rate)} de ${item.graduates} diplômés`,
    summary: (study) =>
      `${study.n} universités · corrélation ${number(study.pearson, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ` +
      `(sur les rangs : ${number(study.spearman, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}) · ` +
      `probabilité d'obtenir un lien aussi fort par hasard : ${percent(study.p_value * 100)}`,
    error: "Impossible de charger les données de sélectivité.",
  },
  en: {
    aria: "Scatter plot: employment rate of each university by its MonMaster offer rate",
    xShort: "Offer rate (%)",
    xLong: "MonMaster offer rate (%) · the lower it is, the more selective the master's",
    yLabel: "Employment rate (%)",
    tip: (item) =>
      `${item.name}\nOffers: ${percent(item.offer_rate)} of ${integer(item.candidates)} applicants\n` +
      `Employment: ${percent(item.employment_rate)} of ${item.graduates} graduates`,
    summary: (study) =>
      `${study.n} universities · correlation ${number(study.pearson, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ` +
      `(on ranks: ${number(study.spearman, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}) · ` +
      `probability of a link this strong by chance: ${percent(study.p_value * 100)}`,
    error: "The selectivity data could not be loaded.",
  },
}[LANG];

const ACCENT = "#123b36";
const chart = document.querySelector("#selectivity");
const summary = document.querySelector("#selectivity-summary");
let study = null;

function trendLine(points) {
  const n = points.length;
  const meanX = points.reduce((sum, item) => sum + item.offer_rate, 0) / n;
  const meanY = points.reduce((sum, item) => sum + item.employment_rate, 0) / n;
  let covariance = 0;
  let variance = 0;
  for (const item of points) {
    covariance += (item.offer_rate - meanX) * (item.employment_rate - meanY);
    variance += (item.offer_rate - meanX) ** 2;
  }
  const slope = covariance / variance;
  const xs = points.map((item) => item.offer_rate);
  return [Math.min(...xs), Math.max(...xs)].map((x) => ({ x, y: meanY + slope * (x - meanX) }));
}

function draw() {
  const points = study.universities;
  const maxX = Math.ceil(Math.max(...points.map((item) => item.offer_rate)) / 10) * 10;

  chart.replaceChildren(
    Plot.plot({
      width: chart.clientWidth,
      height: 400,
      marginLeft: 48,
      marginTop: 36,
      marginBottom: 48,
      style: { fontSize: "13px" },
      ariaLabel: TEXT.aria,
      x: {
        domain: [0, maxX],
        label: chart.clientWidth < 500 ? TEXT.xShort : TEXT.xLong,
        labelAnchor: "center",
        labelArrow: "none",
        labelOffset: 40,
      },
      y: { domain: [0, 100], grid: true, label: TEXT.yLabel },
      marks: [
        Plot.line(trendLine(points), { x: "x", y: "y", stroke: "#6b7280", strokeWidth: 2, strokeDasharray: "6 4" }),
        Plot.dot(points, {
          x: "offer_rate",
          y: "employment_rate",
          r: 5,
          fill: ACCENT,
          fillOpacity: 0.8,
          stroke: "white",
          strokeWidth: 1.5,
        }),
        Plot.tip(points, Plot.pointer({ x: "offer_rate", y: "employment_rate", title: TEXT.tip })),
      ],
    })
  );
}

async function start() {
  const response = await fetch("data/selectivity.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  study = await response.json();

  summary.textContent = TEXT.summary(study);
  draw();
}

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (study) draw();
  }, 200);
});

start().catch((error) => {
  console.error(error);
  summary.textContent = TEXT.error;
});
