# Journal de bord

*[English version below](#english-version)*

## Question
Le master informatique garantit-il toujours un emploi en France ? Qu'est-ce qui a changé entre les diplômés de 2022 et ceux de 2024, et qui a été le moins touché ?

## Données
Données ouvertes InserSup (ministère de l'Enseignement supérieur), niveau national.
Indicateur principal : part des diplômés en emploi salarié en France 12 mois après le diplôme.
Date de téléchargement : 2026-12-12

## Choix
- Garder uniquement les diplômés (`diplômé`), car la question porte sur les personnes qui ont obtenu leur master.
- Comparer des taux et non des effectifs, car le nombre de diplômés change chaque année.
- Traiter les salaires non disponibles (`nd`) comme des valeurs manquantes, jamais comme des 0.
- Comparer uniquement les masters d'au moins 500 diplômés chacune des deux années, car les petits groupes varient beaucoup par hasard.

## Hypothèse
- Mon intuition avant de regarder : l'informatique a plus baissé que la moyenne, mais sans écart énorme.
- Résultat : la direction était bonne, mais la baisse est environ 2,4 fois plus forte que la moyenne.

## Résultats (de 2022 à 2024)
1. **L'informatique a perdu son avantage.** Son taux passe de 73,7 % à 64,3 % (-9,4 points), contre -3,9 points pour l'ensemble des masters. Il était 4,7 points au-dessus de la moyenne en 2022 et se trouve 0,9 point en dessous en 2024.
2. **Ce n'est pas la seule filière touchée.** 19 des 45 grands masters montrent une baisse nette et aucun ne montre une hausse nette. La MIAGE, une filière proche, recule de 8,9 points.
3. **Les apprentis ont un taux plus élevé, mais ils n'ont pas été épargnés.** En 2024 : 73,5 %, contre 59,7 % pour les autres. Leur taux a tout de même baissé de 7,6 points, et on ne peut pas affirmer qu'ils ont moins baissé que les autres.
4. **L'écart entre les hommes et les femmes s'est refermé.** Le taux des hommes baisse de 10,9 points. L'évolution pour les femmes (-4,1) reste dans la marge d'erreur. Les hommes avaient 6 points d'avance en 2022 ; les deux groupes sont à peu près au même niveau en 2024.

## Limites
- Les personnes qui travaillent à l'étranger ou à leur compte ne sont pas comptées : « pas en emploi salarié en France » ne veut pas dire « au chômage ».
- Les données montrent ce qui a changé, pas pourquoi. L'IA, la conjoncture ou la baisse des postes juniors ne sont que des hypothèses.
- Les entreprises choisissent peut-être de meilleurs étudiants comme apprentis : l'écart ne prouve pas que l'apprentissage est la cause de l'emploi.

## Questions ouvertes
- 2024 : hommes + femmes = 3203, mais le total est de 3202. Pourquoi ?
- 2019 : le taux de l'ensemble des masters est très bas (53,48 %). Les données ont-elles été collectées autrement ?

---

# English version

## Question
Is a master's in computer science still a job guarantee in France? What changed between the 2022 and 2024 graduates, and who was less affected?

## Data
InserSup open data (French Ministry of Higher Education), national level.
Main indicator: share of graduates in salaried employment in France 12 months after graduation.
Download date: 2026-12-12

## Decisions
- Keep only graduates (`diplômé`), because the question is about people who finished their master's.
- Compare rates, not counts, because the number of graduates changes every year.
- Keep missing salaries (`nd`) as missing, never as 0.
- Compare only masters with at least 500 graduates in both years, because small groups vary a lot by chance.

## Hypothesis
- My guess before looking: computer science dropped more than the average, but not by a huge amount.
- Result: the direction was right, but the drop was about 2.4 times the average.

## Findings (2022 to 2024)
1. **Computer science lost its advantage.** Its rate fell from 73.7% to 64.3% (-9.4 points), against -3.9 points for all masters. It was 4.7 points above the average in 2022 and 0.9 points below it in 2024.
2. **It is not the only field affected.** 19 of the 45 large masters show a clear drop and none shows a clear rise. MIAGE, a related field, fell by 8.9 points.
3. **Apprentices have a higher rate, but they were not protected.** In 2024: 73.5%, against 59.7% for the others. Their rate still fell by 7.6 points, and we cannot say that they dropped less than the others.
4. **The gap between men and women closed.** Men fell by 10.9 points. The change for women (-4.1) is within the margin of error. Men were 6 points ahead in 2022, and both groups were at about the same level in 2024.

## Limits
- People who work abroad or are self-employed are not counted, so "not in salaried employment in France" does not mean "unemployed".
- The data shows what changed, not why. AI, the economy or fewer junior jobs are only hypotheses.
- Companies may select stronger students as apprentices, so the gap does not prove that apprenticeship causes employment.

## Open questions
- 2024: men + women = 3203, but the total is 3202. Why?
- 2019: the rate for all masters is very low (53.48%). Was the data collected differently?