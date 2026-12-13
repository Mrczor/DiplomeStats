import * as Plot from "https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6/+esm";

const Z_95 = 1.96;
const Z_998 = 3.09;
const ACCENT = "#2a78d6";
const COLORS = {
  within: "#b8bfcc",
  above: "#596275",
  below: "#596275",
  clearly_above: ACCENT,
  clearly_below: ACCENT,
};
const LABELS = {
  within: "dans la norme",
  above: "au-dessus du taux national, mais l'écart peut encore venir du hasard",
  below: "en dessous du taux national, mais l'écart peut encore venir du hasard",
  clearly_above: "nettement au-dessus du taux national",
  clearly_below: "nettement en dessous du taux national",
};

const SHORT_LABELS = {
  within: "Dans la norme",
  above: "Au-dessus (incertain)",
  below: "En dessous (incertain)",
  clearly_above: "Nettement au-dessus",
  clearly_below: "Nettement en dessous",
};

const chart = document.querySelector("#funnel");
const select = document.querySelector("#university");
const result = document.querySelector("#university-result");
const tableBody = document.querySelector("#university-rows");
let study = null;

function percent(value) {
  return `${value.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
}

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
      ariaLabel: "Graphique en entonnoir : taux d'emploi des universités selon leur nombre de diplômés",
      x: {
        domain: [0, maxGraduates],
        label: "Nombre de diplômés en 2024",
        labelAnchor: "center",
        labelArrow: "none",
        labelOffset: 40,
      },
      y: { domain: [0, 100], grid: true, label: "Taux d'emploi (%)" },
      marks: [
        Plot.areaY(band, { x: "n", y1: "low95", y2: "high95", fill: ACCENT, fillOpacity: 0.08 }),
        Plot.line(band, { x: "n", y: "low998", stroke: "#6b7280", strokeDasharray: "4 4" }),
        Plot.line(band, { x: "n", y: "high998", stroke: "#6b7280", strokeDasharray: "4 4" }),
        Plot.ruleY([study.national_rate], { stroke: "#1d2433", strokeWidth: 1.5 }),
        Plot.text([study.national_rate], {
          x: maxGraduates,
          y: (value) => value,
          text: () => `Taux national : ${percent(study.national_rate)}`,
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
            title: (item) => `${item.name}\n${percent(item.rate)} · ${item.graduates} diplômés`,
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
  result.textContent =
    `${item.name} : ${percent(item.rate)} des ${item.graduates} diplômés de 2024 ` +
    `en emploi salarié en France à 12 mois, soit ${LABELS[item.status]}.`;
}

function fillTable() {
  const sorted = [...study.universities].sort((a, b) => b.rate - a.rate);
  for (const item of sorted) {
    const line = document.createElement("tr");
    for (const text of [item.name, item.graduates, percent(item.rate), SHORT_LABELS[item.status]]) {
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
  select.append(new Option("Choisissez une université", ""));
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
  result.textContent = "Impossible de charger les données des universités.";
});
