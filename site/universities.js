import * as Plot from "https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6/+esm";
import { LANG, percent } from "./i18n.js";

const Z_95 = 1.96;
const Z_998 = 3.09;
const ACCENT = "#123b36";
const COLORS = {
  within: "#cbd0d9",
  above: "#8d96a7",
  below: "#8d96a7",
  clearly_above: ACCENT,
  clearly_below: ACCENT,
};
const TEXT = {
  fr: {
    labels: {
      within: "dans la norme",
      above: "au-dessus du taux national, mais l'écart peut encore venir du hasard",
      below: "en dessous du taux national, mais l'écart peut encore venir du hasard",
      clearly_above: "nettement au-dessus du taux national",
      clearly_below: "nettement en dessous du taux national",
    },
    short: {
      within: "Dans la norme",
      above: "Au-dessus (incertain)",
      below: "En dessous (incertain)",
      clearly_above: "Nettement au-dessus",
      clearly_below: "Nettement en dessous",
    },
    aria: "Graphique en entonnoir : taux d'emploi des universités selon leur nombre de diplômés",
    xLabel: "Nombre de diplômés en 2024",
    yLabel: "Taux d'emploi (%)",
    national: (rate) => `Taux national : ${rate}`,
    tip: (rate, graduates) => `${rate} · ${graduates} diplômés`,
    describe: (name, rate, graduates, label) =>
      `${name} : ${rate} des ${graduates} diplômés de 2024 en emploi salarié en France à 12 mois, soit ${label}.`,
    choose: "Choisissez une université",
    error: "Impossible de charger les données des universités.",
  },
  en: {
    labels: {
      within: "within the expected range",
      above: "above the national rate, but the gap could still be chance",
      below: "below the national rate, but the gap could still be chance",
      clearly_above: "clearly above the national rate",
      clearly_below: "clearly below the national rate",
    },
    short: {
      within: "Within range",
      above: "Above (uncertain)",
      below: "Below (uncertain)",
      clearly_above: "Clearly above",
      clearly_below: "Clearly below",
    },
    aria: "Funnel plot: employment rate of each university by number of graduates",
    xLabel: "Number of graduates in 2024",
    yLabel: "Employment rate (%)",
    national: (rate) => `National rate: ${rate}`,
    tip: (rate, graduates) => `${rate} · ${graduates} graduates`,
    describe: (name, rate, graduates, label) =>
      `${name}: ${rate} of the ${graduates} graduates of 2024 in salaried employment in France after 12 months, which is ${label}.`,
    choose: "Choose a university",
    error: "The university data could not be loaded.",
  },
}[LANG];

const chart = document.querySelector("#funnel");
const select = document.querySelector("#university");
const result = document.querySelector("#university-result");
const tableBody = document.querySelector("#university-rows");
let study = null;

function funnelBand(nationalRate, maxGraduates) {
  const p = nationalRate / 100;
  const band = [];
  for (let n = 15; n <= maxGraduates; n += 1) {
    const spread = Math.sqrt((p * (1 - p)) / n) * 100;
    band.push({
      n,
      low95: nationalRate - Z_95 * spread,
      high95: nationalRate + Z_95 * spread,
      low998: nationalRate - Z_998 * spread,
      high998: nationalRate + Z_998 * spread,
    });
  }
  return band;
}

function drawFunnel(selectedName) {
  const universities = study.universities;
  const maxGraduates = Math.ceil(Math.max(...universities.map((item) => item.graduates)) * 1.1);
  const band = funnelBand(study.national_rate, maxGraduates);
  const clear = universities.filter((item) => item.status.startsWith("clearly"));
  const selected = universities.filter((item) => item.name === selectedName);

  chart.replaceChildren(
    Plot.plot({
      width: chart.clientWidth,
      height: 420,
      marginLeft: 48,
      marginTop: 36,
      marginBottom: 48,
      clip: true,
      style: { fontSize: "13px" },
      ariaLabel: TEXT.aria,
      x: {
        domain: [0, maxGraduates],
        label: TEXT.xLabel,
        labelAnchor: "center",
        labelArrow: "none",
        labelOffset: 40,
      },
      y: { domain: [0, 100], grid: true, label: TEXT.yLabel },
      marks: [
        Plot.areaY(band, { x: "n", y1: "low95", y2: "high95", fill: ACCENT, fillOpacity: 0.08 }),
        Plot.line(band, { x: "n", y: "low998", stroke: "#6b7280", strokeDasharray: "4 4" }),
        Plot.line(band, { x: "n", y: "high998", stroke: "#6b7280", strokeDasharray: "4 4" }),
        Plot.ruleY([study.national_rate], { stroke: "#1d2433", strokeWidth: 1.5 }),
        Plot.text([study.national_rate], {
          x: maxGraduates,
          y: (value) => value,
          text: () => TEXT.national(percent(study.national_rate)),
          textAnchor: "end",
          dy: -8,
          fill: "#1d2433",
        }),
        Plot.dot(universities, {
          x: "graduates",
          y: "rate",
          r: 5,
          fill: (item) => COLORS[item.status],
          stroke: "white",
          strokeWidth: 1.5,
        }),
        Plot.text(clear, {
          x: "graduates",
          y: "rate",
          text: "name",
          textAnchor: "start",
          dx: 9,
          fill: "#1d2433",
        }),
        Plot.dot(selected, { x: "graduates", y: "rate", r: 10, stroke: "#1d2433", strokeWidth: 2 }),
        Plot.tip(
          universities,
          Plot.pointer({
            x: "graduates",
            y: "rate",
            title: (item) => `${item.name}\n${TEXT.tip(percent(item.rate), item.graduates)}`,
          })
        ),
      ],
    })
  );
}

function describe(name) {
  const item = study.universities.find((university) => university.name === name);
  if (!item) {
    result.textContent = "";
    return;
  }
  result.textContent = TEXT.describe(item.name, percent(item.rate), item.graduates, TEXT.labels[item.status]);
}

function fillTable() {
  const sorted = [...study.universities].sort((a, b) => b.rate - a.rate);
  for (const item of sorted) {
    const line = document.createElement("tr");
    for (const text of [item.name, item.graduates, percent(item.rate), TEXT.short[item.status]]) {
      const cell = document.createElement("td");
      cell.textContent = text;
      line.append(cell);
    }
    tableBody.append(line);
  }
}

function update() {
  drawFunnel(select.value);
  describe(select.value);
}

async function start() {
  const response = await fetch("data/universities.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  study = await response.json();

  const names = study.universities.map((item) => item.name).sort((a, b) => a.localeCompare(b, "fr"));
  select.append(new Option(TEXT.choose, ""));
  for (const name of names) {
    select.append(new Option(name, name));
  }

  fillTable();
  update();
}

select.addEventListener("change", update);

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (study) drawFunnel(select.value);
  }, 200);
});

start().catch((error) => {
  console.error(error);
  result.textContent = TEXT.error;
});
