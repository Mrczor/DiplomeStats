import * as Plot from "https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6/+esm";
import { LANG, number, percent, points, integer } from "./i18n.js";

const TEXT = {
  fr: {
    yLabel: "Taux d'emploi (%)",
    aria: (name) => `Taux d'emploi par promotion : ${name} et moyenne des masters`,
    error: "Impossible de charger les données.",
  },
  en: {
    yLabel: "Employment rate (%)",
    aria: (name) => `Employment rate by graduating year: ${name} and the average of all master's degrees`,
    error: "The data could not be loaded.",
  },
}[LANG];

const AVERAGE = "Tout master LMD";
const select = document.querySelector("#master");
const rows = document.querySelector("#rows");
let data = [];

const YEARS = [2020, 2021, 2022, 2023, 2024];
const chart = document.querySelector("#chart");
const legendName = document.querySelector("#legend-name");

function drawChart(name, selected) {
  const averages = data.filter((item) => item.name === AVERAGE);
  legendName.textContent = name;

  chart.replaceChildren(
    Plot.plot({
      width: chart.clientWidth,
      height: 320,
      marginLeft: 48,
      marginTop: 36,
      style: { fontSize: "13px" },
      ariaLabel: TEXT.aria(name),
      x: { type: "point", domain: YEARS, label: null, tickFormat: String },
      y: { domain: [0, 100], grid: true, label: TEXT.yLabel },
      marks: [
        Plot.lineY(averages, { x: "year", y: "rate_12", stroke: "#6b7280", strokeWidth: 2, strokeDasharray: "6 4" }),
        Plot.lineY(selected, { x: "year", y: "rate_12", stroke: "#123b36", strokeWidth: 2 }),
        Plot.dot(selected, { x: "year", y: "rate_12", fill: "#123b36", r: 4.5 }),
        Plot.tip(
          selected,
          Plot.pointerX({
            x: "year",
            y: "rate_12",
            title: (item) => `${item.year}: ${percent(item.rate_12)}`,
          })
        ),
      ],
    })
  );
}

function showMaster(name) {
  rows.innerHTML = "";

  const selected = data.filter((item) => item.name === name);
  drawChart(name, selected);
  for (const row of selected) {
    const average = data.find((item) => item.name === AVERAGE && item.year === row.year);
    const gap = row.rate_12 - average.rate_12;
    const cells = [row.year, integer(row.graduates), percent(row.rate_12), points(gap)];

    const line = document.createElement("tr");
    for (const text of cells) {
      const cell = document.createElement("td");
      cell.textContent = text;
      line.append(cell);
    }
    rows.append(line);
  }
}

async function start() {
  const response = await fetch("data/masters.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  data = await response.json();

  // Master names come from the data and stay in French on both pages
  const names = [...new Set(data.map((item) => item.name))];
  for (const name of names.filter((item) => item !== AVERAGE)) {
    select.append(new Option(name, name));
  }

  select.value = "INFORMATIQUE";
  showMaster(select.value);
}

select.addEventListener("change", () => showMaster(select.value));

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (data.length) showMaster(select.value);
  }, 200);
});

start().catch((error) => {
  console.error(error);
  rows.innerHTML = `<tr><td colspan="4">${TEXT.error}</td></tr>`;
});
