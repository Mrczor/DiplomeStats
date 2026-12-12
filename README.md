# DiplomeStats

**Le master informatique garantit-il toujours un emploi en France ?**

**[Voir le site](https://masters.miraczor.dev)**

*[English version below](#english-version)*

Analyse de l'insertion professionnelle des diplômés de master informatique, à partir des données ouvertes InserSup du ministère de l'Enseignement supérieur.

![Taux d'emploi salarié en France des diplômés de master informatique](reports/figures/employment_rate.png)

## Résultats principaux
Emploi salarié en France, 12 mois après le diplôme :

| | Diplômés 2022 | Diplômés 2024 | Évolution |
|---|---|---|---|
| Master informatique | 73,7 % | 64,3 % | **-9,4 points** |
| Ensemble des masters | 69,1 % | 65,2 % | -3,9 points |

- L'informatique est passée au-dessous de la moyenne des masters.
- Ce n'est pas la seule filière touchée : 19 des 45 grands masters montrent une baisse nette.
- Les apprentis ont un taux plus élevé (73,5 % contre 59,7 % en 2024), mais ils ont aussi été touchés.

Ces chiffres ne comptent ni l'emploi à l'étranger ni le travail indépendant, et ils n'expliquent pas les causes de la baisse. La méthode, les choix et les limites sont détaillés dans le [journal de bord](JOURNAL.md).

## Reproduire l'analyse
Sous Windows (PowerShell) :

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python src/download.py
.venv\Scripts\python src/download_national.py
.venv\Scripts\python src/plot.py
.venv\Scripts\python src/compare.py
.venv\Scripts\python src/rank_changes.py
.venv\Scripts\python src/groups.py
```

## Source
[InserSup](https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-insersup/), ministère de l'Enseignement supérieur, Licence Ouverte v2.0. Données téléchargées le 12 décembre 2026.

---

# English version

**Is a master's in computer science still a job guarantee in France?**

**[Visit the website](https://masters.miraczor.dev)**

An analysis of employment outcomes for computer science master's graduates, based on InserSup open data from the French Ministry of Higher Education.

## Main findings
Salaried employment in France, 12 months after graduation:

| | 2022 graduates | 2024 graduates | Change |
|---|---|---|---|
| Computer science master's | 73.7% | 64.3% | **-9.4 points** |
| All master's degrees | 69.1% | 65.2% | -3.9 points |

- Computer science fell below the average for all master's degrees.
- It is not the only field affected: 19 of the 45 large master's degrees show a clear drop.
- Apprentices have a higher rate (73.5% against 59.7% in 2024), but they were affected too.

These figures do not count jobs abroad or self-employment, and they do not explain the causes of the drop. The method, decisions and limits are in the [journal](JOURNAL.md).

## Run the analysis
Use the commands in the French section above.

## Source
[InserSup](https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-insersup/), French Ministry of Higher Education, Licence Ouverte v2.0. Data downloaded on 12 December 2026.