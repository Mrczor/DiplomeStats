import pandas as pd

SIZE = "nb_sortants_12"
EMPLOYED = "nb_sortants_en_emploi_sal_fr_12"

df = pd.read_csv("data/raw/insersup_informatique.csv", sep=";", dtype=str, encoding="utf-8-sig")
for column in [SIZE, EMPLOYED]:
    df[column] = pd.to_numeric(df[column], errors="coerce")

base = df[
    (df["uo_lib"] == "National")
    & (df["nationalite"] == "ensemble")
    & (df["obtention_diplome"] == "diplômé")
]


def select(genre, regime):
    rows = base[(base["genre"] == genre) & (base["regime_inscription"] == regime)]
    return rows.set_index("promo")[[SIZE, EMPLOYED]]


everyone = select("ensemble", "ensemble")
apprentices = select("ensemble", "apprentissage")

groups = {
    "Women": select("femme", "ensemble"),
    "Men": select("homme", "ensemble"),
    "Apprentices": apprentices,
    "Others": everyone - apprentices,
}

results = []
for name, group in groups.items():
    n1, n2 = group.loc["2022", SIZE], group.loc["2024", SIZE]
    p1 = group.loc["2022", EMPLOYED] / n1
    p2 = group.loc["2024", EMPLOYED] / n2
    margin = 1.96 * (p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2) ** 0.5
    results.append({
        "group": name,
        "n_2022": n1,
        "n_2024": n2,
        "rate_2022": p1 * 100,
        "rate_2024": p2 * 100,
        "change": (p2 - p1) * 100,
        "margin": margin * 100,
    })

print(pd.DataFrame(results).round(2).to_string(index=False))