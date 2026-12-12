const AVERAGE = "Tout master LMD";
const select = document.querySelector("#master");
const rows = document.querySelector("#rows");
let data = [];

function formatNumber(value, options = {}) {
  return value.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
    ...options,
  });
}

function showMaster(name) {
  rows.innerHTML = "";

  for (const row of data.filter((item) => item.name === name)) {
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
start().catch((error) => {
  console.error(error);
  rows.innerHTML = '<tr><td colspan="4">Impossible de charger les données.</td></tr>';
});