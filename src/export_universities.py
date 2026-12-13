from pathlib import Path
import json
import pandas as pd

YEAR = "2024"
SIZE = "nb_sortants_12"
EMPLOYED = "nb_sortants_en_emploi_sal_fr_12"
Z_95 = 1.96
Z_998 = 3.09

df = pd.read_csv("data/raw/insersup_informatique.csv", sep=";", dtype=str, encoding="utf-8-sig")
for column in [SIZE, EMPLOYED]:
    df[column] = pd.to_numeric(df[column], errors="coerce")

base = df[
    (df["promo"] == YEAR)
    & (df["genre"] == "ensemble")
    & (df["nationalite"] == "ensemble")
    & (df["regime_inscription"] == "ensemble")
    & (df["obtention_diplome"] == "diplômé")
]

national = base[base["uo_lib"] == "National"]
assert len(national) == 1, "expected exactly one national row"
p0 = national[EMPLOYED].iloc[0] / national[SIZE].iloc[0]

universities = base[base["uo_lib"] != "National"].dropna(subset=[SIZE, EMPLOYED]).copy()
duplicates = universities["id_paysage_actuel"].duplicated().sum()
print("Universities:", len(universities), "| duplicates:", duplicates)
assert duplicates == 0, "one university appears twice"

n = universities[SIZE]
universities["rate"] = universities[EMPLOYED] / n
spread = (p0 * (1 - p0) / n) ** 0.5
gap = universities["rate"] - p0

universities["status"] = "within"
universities.loc[gap > Z_95 * spread, "status"] = "above"
universities.loc[gap < -Z_95 * spread, "status"] = "below"
universities.loc[gap > Z_998 * spread, "status"] = "clearly_above"
universities.loc[gap < -Z_998 * spread, "status"] = "clearly_below"

print(f"National rate: {p0:.1%}")
print(universities["status"].value_counts())
print(universities.sort_values("rate")[["uo_lib_actuel", SIZE, "rate", "status"]].to_string(index=False))

records = [
    {
        "name": row["uo_lib_actuel"],
        "region": row["reg_nom"],
        "graduates": int(row[SIZE]),
        "employed": int(row[EMPLOYED]),
        "rate": round(row["rate"] * 100, 2),
        "status": row["status"],
    }
    for _, row in universities.iterrows()
]

output = Path("site/data/universities.json")
output.write_text(
    json.dumps({"year": int(YEAR), "national_rate": round(p0 * 100, 2), "universities": records}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)
print("Saved:", output)