from pathlib import Path
import json
import pandas as pd

SIZE = "nb_sortants_12"
EMPLOYED = "nb_sortants_en_emploi_sal_fr_12"

df = pd.read_csv("data/raw/insersup_informatique.csv", sep=";", dtype=str, encoding="utf-8-sig")
for column in [SIZE, EMPLOYED]:
    df[column] = pd.to_numeric(df[column], errors="coerce")

base = df[
    (df["uo_lib"] == "National")
    & (df["genre"] == "ensemble")
    & (df["nationalite"] == "ensemble")
    & (df["obtention_diplome"] == "diplômé")
]


def counts(regime):
    rows = base[base["regime_inscription"] == regime].set_index("promo")
    return rows.loc[["2022", "2024"], [SIZE, EMPLOYED]]


everyone = counts("ensemble")
groups = {"apprentices": counts("apprentissage")}
groups["others"] = everyone - groups["apprentices"]

table = pd.DataFrame({
    name: {
        "share_2022": g.loc["2022", SIZE] / everyone.loc["2022", SIZE],
        "share_2024": g.loc["2024", SIZE] / everyone.loc["2024", SIZE],
        "rate_2022": g.loc["2022", EMPLOYED] / g.loc["2022", SIZE],
        "rate_2024": g.loc["2024", EMPLOYED] / g.loc["2024", SIZE],
    }
    for name, g in groups.items()
}).T

print((table * 100).round(1))

total_change = (table["share_2024"] * table["rate_2024"]).sum() - (table["share_2022"] * table["rate_2022"]).sum()

average_share = (table["share_2022"] + table["share_2024"]) / 2
average_rate = (table["rate_2022"] + table["rate_2024"]) / 2
within = (average_share * (table["rate_2024"] - table["rate_2022"])).sum()
mix = ((table["share_2024"] - table["share_2022"]) * average_rate).sum()

print()
print(f"Total change:        {total_change * 100:+.2f} points")
print(f"Within groups:       {within * 100:+.2f} points")
print(f"Change in the mix:   {mix * 100:+.2f} points")
print(f"Check (sum - total): {(within + mix - total_change) * 100:.6f}")

output = Path("site/data/composition.json")
output.write_text(json.dumps({
    "total": round(total_change * 100, 2),
    "within": round(within * 100, 2),
    "mix": round(mix * 100, 2),
    "groups": (table * 100).round(2).reset_index(names="group").to_dict(orient="records"),
}, indent=2), encoding="utf-8")
print("Saved:", output)