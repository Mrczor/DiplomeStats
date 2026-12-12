import pandas as pd

df = pd.read_csv("data/raw/insersup_national_masters.csv", sep=";", dtype=str, encoding="utf-8-sig")
df["nb_sortants_12"] = pd.to_numeric(df["nb_sortants_12"], errors="coerce")

print("Rows:", len(df))
print(df["promo"].value_counts())
print(df["source"].value_counts())

columns = ["dom_lib", "discipli_lib", "libelle_diplome", "nb_sortants_12", "tx_sortants_en_emploi_sal_fr_12"]
largest = df[df["promo"] == "2024"].sort_values("nb_sortants_12", ascending=False)
print(largest[columns].head(20).to_string(index=False))