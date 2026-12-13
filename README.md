# DiplomeStats

**Le master informatique garantit-il toujours un emploi en France ?**

**[Voir le site](https://masters.miraczor.dev)**

*[English version below](#english-version)*

Analyse de l'insertion professionnelle des diplômés de master informatique, à partir des données ouvertes InserSup et MonMaster du ministère de l'Enseignement supérieur : évolution entre 2022 et 2024, apprentissage, universités et sélectivité.

[![Aperçu du site](reports/figures/site.png)](https://masters.miraczor.dev)

## Méthodes et ce que j'ai appris
- **Effet de composition (shift-share)** : séparer la baisse due aux taux d'emploi de celle due au changement de la part d'apprentis.
- **Graphique en entonnoir (funnel plot)** : comparer 49 universités sans sur-interpréter les petits effectifs, grâce à des limites de confiance.
- **Pipeline reproductible** : du téléchargement des données ouvertes (API) au site statique, en une commande, avec des vérifications automatiques.

## Résultats principaux
Emploi salarié en France, 12 mois après le diplôme :

| | Diplômés 2022 | Diplômés 2024 | Évolution |
|---|---|---|---|
| Master informatique | 73,7 % | 64,3 % | **-9,4 points** |
| Ensemble des masters | 69,1 % | 65,2 % | -3,9 points |

- L'informatique est passée au-dessous de la moyenne des masters.
- Ce n'est pas la seule filière touchée : 19 des 45 grands masters montrent une baisse nette.
- Les apprentis ont un taux plus élevé (73,5 % contre 59,7 % en 2024), mais ils ont aussi été touchés.
- La hausse de la part d'apprentis a légèrement atténué la baisse : sans elle, le recul aurait été de 10,2 points.
- Seules 3 universités sur 49 se distinguent nettement du taux national (graphique en entonnoir). Plusieurs taux bas concernent des universités frontalières, où l'emploi à l'étranger n'est pas compté.
- Les masters les plus sélectifs (MonMaster) ont un taux d'emploi un peu plus élevé, mais le lien est faible (corrélation de -0,34).

Ces chiffres ne comptent ni l'emploi à l'étranger ni le travail indépendant, et ils n'expliquent pas les causes de la baisse. La méthode, les choix et les limites sont détaillés dans le [journal de bord](JOURNAL.md).

## Reproduire l'analyse
Sous Windows (PowerShell) :

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python src/run_all.py
```

`run_all.py` lance les 11 étapes dans l'ordre, puis `check.py` vérifie que les chiffres clés sont bien retrouvés (taux 2022 et 2024, décomposition de l'effet de composition).

## Source
[InserSup](https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-insersup/) et [MonMaster](https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-mon_master/), ministère de l'Enseignement supérieur, Licence Ouverte v2.0. Données InserSup téléchargées le 12 décembre 2026, données MonMaster le 13 décembre 2026.

---

# English version

**Is a master's in computer science still a job guarantee in France?**

**[Visit the website](https://masters.miraczor.dev/en)**

An analysis of employment outcomes for computer science master's graduates, based on InserSup and MonMaster open data from the French Ministry of Higher Education: the change between 2022 and 2024, apprenticeships, universities and selectivity.

## Methods and what I learned
- **Composition effect (shift-share)**: separating the drop caused by employment rates from the one caused by the changing share of apprentices.
- **Funnel plot**: comparing 49 universities without over-reading small numbers, using confidence limits.
- **Reproducible pipeline**: from downloading open data (API) to a static website in one command, with automatic checks.

## Main findings
Salaried employment in France, 12 months after graduation:

| | 2022 graduates | 2024 graduates | Change |
|---|---|---|---|
| Computer science master's | 73.7% | 64.3% | **-9.4 points** |
| All master's degrees | 69.1% | 65.2% | -3.9 points |

- Computer science fell below the average for all master's degrees.
- It is not the only field affected: 19 of the 45 large master's degrees show a clear drop.
- Apprentices have a higher rate (73.5% against 59.7% in 2024), but they were affected too.
- The rising share of apprentices slightly softened the drop: without it, the fall would have been 10.2 points.
- Only 3 of 49 universities differ clearly from the national rate (funnel plot). Several low rates are at universities near a border, where jobs abroad are not counted.
- More selective master's degrees (MonMaster) have a slightly higher employment rate, but the link is weak (correlation of -0.34).

These figures do not count jobs abroad or self-employment, and they do not explain the causes of the drop. The method, decisions and limits are in the [journal](JOURNAL.md).

## Run the analysis
Use the commands in the French section above. `run_all.py` runs the 11 steps in order, then `check.py` confirms the key figures are found again (2022 and 2024 rates, composition decomposition).

## Source
[InserSup](https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-insersup/) and [MonMaster](https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-mon_master/), French Ministry of Higher Education, Licence Ouverte v2.0. InserSup data downloaded on 12 December 2026, MonMaster data on 13 December 2026.