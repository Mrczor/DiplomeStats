import * as Plot from "https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6/+esm";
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
      ariaLabel: `Taux d'emploi par promotion : ${name} et moyenne des masters`,
      x: { type: "point", domain: YEARS, label: null, tickFormat: String },
      y: { domain: [0, 100], grid: true, label: "Taux d'emploi (%)" },
      marks: [
        Plot.lineY(averages, { x: "year", y: "rate_12", stroke: "#6b7280", strokeWidth: 2, strokeDasharray: "6 4" }),
        Plot.lineY(selected, { x: "year", y: "rate_12", stroke: "#2a78d6", strokeWidth: 2 }),
        Plot.dot(selected, { x: "year", y: "rate_12", fill: "#2a78d6", r: 4.5 }),
        Plot.tip(
          selected,
          Plot.pointerX({
            x: "year",
            y: "rate_12",
            title: (item) => `${item.year} : ${formatNumber(item.rate_12)} %`,
          })
        ),
      ],
    })
  );
}

function formatNumber(value, options = {}) {
  return value.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
    ...options,
  });
}

function showMaster(name) {
  rows.innerHTML = "";
  
  const selected = data.filter((item) => item.name === name);
  drawChart(name, selected);
  for (const row of selected) {
    const average = data.find((item) => item.name === AVERAGE && item.year === row.year);
    const gap = row.rate_12 - average.rate_12;
    const cells = [
      row.year,
      row.graduates.toLocaleString("fr-FR"),
      `${formatNumber(row.rate_12)} %`,
      `${formatNumber(gap, { signDisplay: "exceptZero" })} pts`,
    ];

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
  rows.innerHTML = '<tr><td colspan="4">Impossible de charger les données.</td></tr>';
});