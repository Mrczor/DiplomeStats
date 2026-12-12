from pathlib import Path
import matplotlib.pyplot as plt
import pandas as pd

df = pd.read_csv("data/raw/insersup_informatique.csv", sep=";", dtype=str, encoding="utf-8-sig")

mask = (
    (df["uo_lib"] == "National")
    & (df["genre"] == "ensemble")
    & (df["nationalite"] == "ensemble")
    & (df["regime_inscription"] == "ensemble")
    & (df["obtention_diplome"] == "diplômé")
)
national = df.loc[mask].sort_values("promo").copy()

rate_columns = {
    "tx_sortants_en_emploi_sal_fr_6": "6 months",
    "tx_sortants_en_emploi_sal_fr_12": "12 months",
    "tx_sortants_en_emploi_sal_fr_18": "18 months",
}

for column in [*rate_columns, "salaire_q2_12"]:
    national[column] = pd.to_numeric(national[column], errors="coerce")

print(national[["promo", *rate_columns, "salaire_q2_12"]].to_string(index=False))
print("Missing salaries:", national["salaire_q2_12"].isna().sum())

fig, ax = plt.subplots(figsize=(8, 5))
for column, label in rate_columns.items():
    ax.plot(national["promo"], national[column], marker="o", label=label)

ax.set_title("Salaried employment in France after a master's in computer science")
ax.set_xlabel("Graduation year")
ax.set_ylabel("Employment rate (%)")
ax.legend(title="Time since graduation")
ax.set_ylim(0, 100)

output = Path("reports/figures/employment_rate.png")
output.parent.mkdir(parents=True, exist_ok=True)
fig.savefig(output, dpi=150, bbox_inches="tight")
print("Saved:", output)