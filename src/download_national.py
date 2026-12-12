from pathlib import Path
import requests

URL = "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-insersup/exports/csv"
conditions = [
    'type_diplome_long="Master LMD"',
    'uo_lib="National"',
    'genre="ensemble"',
    'nationalite="ensemble"',
    'regime_inscription="ensemble"',
    'obtention_diplome="diplômé"',
]
output = Path("data/raw/insersup_national_masters.csv")

response = requests.get(URL, params={"where": " and ".join(conditions)}, timeout=120)
response.raise_for_status()

output.parent.mkdir(parents=True, exist_ok=True)
output.write_bytes(response.content)
print("Saved:", output)