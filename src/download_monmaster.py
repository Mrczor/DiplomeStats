from pathlib import Path
import requests

URL = "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-mon_master/exports/csv"
params = {"where": 'mention="INFORMATIQUE"'}
output = Path("data/raw/monmaster_informatique.csv")

response = requests.get(URL, params=params, timeout=120)
response.raise_for_status()

output.parent.mkdir(parents=True, exist_ok=True)
output.write_bytes(response.content)
print("Saved:", output)