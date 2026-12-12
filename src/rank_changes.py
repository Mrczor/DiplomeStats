import pandas as pd

RATE = "tx_sortants_en_emploi_sal_fr_12"
SIZE = "nb_sortants_12"
MIN_GRADUATES = 500

df = pd.read_csv("data/raw/insersup_national_masters.csv", sep=";", dtype=str, encoding="utf-8-sig")
for column in [RATE, SIZE]:
    df[column] = pd.to_numeric(df[column], errors="coerce")

columns = ["diplome", "libelle_diplome", SIZE, RATE]
y2022 = df.loc[df["promo"] == "2022", columns]
y2024 = df.loc[df["promo"] == "2024", columns]

merged = y2022.merge(y2024, on=["diplome", "libelle_diplome"], suffixes=("_2022", "_2024"))
big = merged[
    (merged[f"{SIZE}_2022"] >= MIN_GRADUATES) & (merged[f"{SIZE}_2024"] >= MIN_GRADUATES)
].copy()

big["change"] = big[f"{RATE}_2024"] - big[f"{RATE}_2022"]
p1 = big[f"{RATE}_2022"] / 100
p2 = big[f"{RATE}_2024"] / 100
n1 = big[f"{SIZE}_2022"]
n2 = big[f"{SIZE}_2024"]

big["margin"] = 1.96 * (p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2) ** 0.5 * 100
big["clear_change"] = big["change"].abs() > big["margin"]
big = big.sort_values("change")

print("Masters compared:", len(big))
print(big[["libelle_diplome", f"{SIZE}_2024", "change", "margin", "clear_change"]].round(2).to_string(index=False))