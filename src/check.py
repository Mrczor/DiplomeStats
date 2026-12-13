import json
import pandas as pd

with open("site/data/composition.json", encoding="utf-8") as f:
    composition = json.load(f)
gap = composition["within"] + composition["mix"] - composition["total"]
assert abs(gap) < 0.02, f"Composition parts do not add up: gap {gap}"

masters = pd.read_json("site/data/masters.json")
informatique = masters[masters["name"] == "INFORMATIQUE"].set_index("year")["rate_12"]
assert round(informatique[2022], 1) == 73.7, f"2022 rate is {informatique[2022]}"
assert round(informatique[2024], 1) == 64.3, f"2024 rate is {informatique[2024]}"

print("All checks passed.")
