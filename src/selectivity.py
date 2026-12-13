from pathlib import Path
import json
import numpy as np
import pandas as pd

SESSION = "2024"
SIZE = "nb_sortants_12"
EMPLOYED = "nb_sortants_en_emploi_sal_fr_12"

# Selectivity: MonMaster, main phase, without apprenticeship tracks
mm = pd.read_csv("data/raw/monmaster_informatique.csv", sep=";", dtype=str, encoding="utf-8-sig")
for column in ["n_can_pp", "n_prop_pp"]:
    mm[column] = pd.to_numeric(mm[column], errors="coerce")

mm = mm[(mm["session"] == SESSION) & (mm["alternance"] == "0") & (mm["pp"] == "1")]
selectivity = mm.groupby("id_paysage_actuel", as_index=False)[["n_can_pp", "n_prop_pp"]].sum()
selectivity["offer_rate"] = selectivity["n_prop_pp"] / selectivity["n_can_pp"]

# Employment: InserSup, 2024 graduates, one row per university
ins = pd.read_csv("data/raw/insersup_informatique.csv", sep=";", dtype=str, encoding="utf-8-sig")
for column in [SIZE, EMPLOYED]:
    ins[column] = pd.to_numeric(ins[column], errors="coerce")

ins = ins[
    (ins["promo"] == "2024")
    & (ins["uo_lib"] != "National")
    & (ins["genre"] == "ensemble")
    & (ins["nationalite"] == "ensemble")
    & (ins["regime_inscription"] == "ensemble")
    & (ins["obtention_diplome"] == "diplômé")
].dropna(subset=[SIZE, EMPLOYED])
ins["employment_rate"] = ins[EMPLOYED] / ins[SIZE]

# Join the two sources
merged = ins.merge(selectivity, on="id_paysage_actuel", how="left", indicator=True)
print(merged["_merge"].value_counts())
print("Not found in MonMaster:", merged.loc[merged["_merge"] == "left_only", "uo_lib_actuel"].tolist())
data = merged[merged["_merge"] == "both"].copy()

# Correlation
pearson = data["offer_rate"].corr(data["employment_rate"])
spearman = data["offer_rate"].rank().corr(data["employment_rate"].rank())

# Permutation test: how often does chance alone give a correlation this strong?
rng = np.random.default_rng(42)
shuffled = [
    np.corrcoef(rng.permutation(data["offer_rate"]), data["employment_rate"])[0, 1]
    for _ in range(10_000)
]
p_value = np.mean(np.abs(shuffled) >= abs(pearson))

print(f"Universities: {len(data)}")
print(f"Pearson r:   {pearson:+.2f}")
print(f"Spearman r:  {spearman:+.2f}")
print(f"p-value:     {p_value:.3f}")

columns = ["uo_lib_actuel", "n_can_pp", "offer_rate", "employment_rate"]
print(data.sort_values("offer_rate")[columns].round(3).to_string(index=False))

records = [
    {
        "name": row["uo_lib_actuel"],
        "candidates": int(row["n_can_pp"]),
        "graduates": int(row[SIZE]),
        "offer_rate": round(row["offer_rate"] * 100, 1),
        "employment_rate": round(row["employment_rate"] * 100, 1),
    }
    for _, row in data.iterrows()
]
Path("site/data/selectivity.json").write_text(
    json.dumps({
        "session": int(SESSION),
        "n": len(data),
        "pearson": round(pearson, 2),
        "spearman": round(spearman, 2),
        "p_value": round(float(p_value), 3),
        "universities": records,
    }, ensure_ascii=False, indent=2),
    encoding="utf-8",
)
print("Saved: site/data/selectivity.json")