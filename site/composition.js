const GROUP_NAMES = {
  apprentices: "Apprentis",
  others: "Autres diplômés",
};

function number(value, options = {}) {
  return value.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1, ...options });
}

function points(value) {
  const unit = Math.abs(value) < 2 ? "pt" : "pts";
  return `${number(value, { signDisplay: "exceptZero" })} ${unit}`;
}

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
      GROUP_NAMES[group.group] ?? group.group,
      `${number(group.share_2022)} %`,
      `${number(group.share_2024)} %`,
      `${number(group.rate_2022)} %`,
      `${number(group.rate_2024)} %`,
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
    '<tr><td colspan="5">Impossible de charger les données.</td></tr>';
});
