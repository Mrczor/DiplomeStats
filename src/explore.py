import pandas as pd

df = pd.read_csv("data/raw/insersup_informatique.csv", sep=";", dtype=str, encoding="utf-8-sig")
print("All lines:", len(df))

mask = (
    (df["uo_lib"] == "National")
  #  & (df["genre"] == "ensemble")
    & (df["nationalite"] == "ensemble")
    & (df["regime_inscription"] == "ensemble")
    & (df["obtention_diplome"] == "diplômé")
)

columns = ["promo", "nb_sortants_12", "tx_sortants_en_emploi_sal_fr_12", "salaire_q2_12"]
result = df.loc[mask, columns].sort_values("promo")

print("Lines left:", len(result))
print(result.to_string(index=False))