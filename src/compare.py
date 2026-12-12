import pandas as pd

RATE = "tx_sortants_en_emploi_sal_fr_12"

df = pd.read_csv("data/raw/insersup_national_masters.csv", sep=";", dtype=str, encoding="utf-8-sig")
df[RATE] = pd.to_numeric(df[RATE], errors="coerce")

selected = df[df["libelle_diplome"].isin(["Tout master LMD", "INFORMATIQUE"])]

table = selected.pivot(index="promo", columns="libelle_diplome", values=RATE)
table["gap"] = table["INFORMATIQUE"] - table["Tout master LMD"]

print(table)
print()
print("Change 2022 -> 2024 (points):")
print((table.loc["2024"] - table.loc["2022"]).round(2))