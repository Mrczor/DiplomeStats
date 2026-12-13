import { LANG, percent, points } from "./i18n.js";

const TEXT = {
  fr: { apprentices: "Apprentis", others: "Autres diplômés", error: "Impossible de charger les données." },
  en: { apprentices: "Apprentices", others: "Other graduates", error: "The data could not be loaded." },
}[LANG];

async function start() {
  const response = await fetch("data/composition.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const composition = await response.json();

  for (const element of document.querySelectorAll("#composition-equation [data-value]")) {
    element.textContent = points(composition[element.dataset.value]);
  }

  const rows = document.querySelector("#composition-rows");
  for (const group of composition.groups) {
    const line = document.createElement("tr");
    const cells = [
      TEXT[group.group] ?? group.group,
      percent(group.share_2022),
      percent(group.share_2024),
      percent(group.rate_2022),
      percent(group.rate_2024),
    ];
    for (const text of cells) {
      const cell = document.createElement("td");
      cell.textContent = text;
      line.append(cell);
    }
    rows.append(line);
  }
}

start().catch((error) => {
  console.error(error);
  document.querySelector("#composition-rows").innerHTML =
    `<tr><td colspan="5">${TEXT.error}</td></tr>`;
});
