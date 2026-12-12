from pathlib import Path
import pandas as pd

YEARS = ["2020", "2021", "2022", "2023", "2024"]
COLUMNS = {
    "libelle_diplome": "name",
    "promo": "year",
    "nb_sortants_12": "graduates",
    "tx_sortants_en_emploi_sal_fr_6": "rate_6",
    "tx_sortants_en_emploi_sal_fr_12": "rate_12",
    "tx_sortants_en_emploi_sal_fr_18": "rate_18",
}

df = pd.read_csv("data/raw/insersup_national_masters.csv", sep=";", dtype=str, encoding="utf-8-sig")

site = df.loc[df["promo"].isin(YEARS), list(COLUMNS)].rename(columns=COLUMNS)
for column in ["year", "graduates", "rate_6", "rate_12", "rate_18"]:
    site[column] = pd.to_numeric(site[column], errors="coerce")

site = site.dropna(subset=["rate_12"]).sort_values(["name", "year"])

output = Path("site/data/masters.json")
output.parent.mkdir(parents=True, exist_ok=True)
site.to_json(output, orient="records", force_ascii=False, indent=2)

print("Rows:", len(site))
print("Masters:", site["name"].nunique())
print(site[site["name"] == "INFORMATIQUE"].to_string(index=False))
print("Saved:", output)