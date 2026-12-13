# Journal de bord

*[English version below](#english-version)*

## Question
Le master informatique garantit-il toujours un emploi en France ? Qu'est-ce qui a changé entre les diplômés de 2022 et ceux de 2024, et qui a été le moins touché ?

## Données
Données ouvertes InserSup (ministère de l'Enseignement supérieur), niveau national.
Indicateur principal : part des diplômés en emploi salarié en France 12 mois après le diplôme.
Date de téléchargement : 2026-12-12
Données MonMaster (candidatures en master, session 2024), téléchargées le 2026-12-13, pour mesurer la sélectivité.

## Choix
- Garder uniquement les diplômés (`diplômé`), car la question porte sur les personnes qui ont obtenu leur master.
- Comparer des taux et non des effectifs, car le nombre de diplômés change chaque année.
- Traiter les salaires non disponibles (`nd`) comme des valeurs manquantes, jamais comme des 0.
- Comparer uniquement les masters d'au moins 500 diplômés chacune des deux années, car les petits groupes varient beaucoup par hasard.
- Universités : utiliser la mention « Informatique » et la promotion 2024 seule. Les universités de moins de 20 diplômés, publiées en cumul « 2023,2024 », sont donc exclues.
- Universités : utiliser le nom actuel de l'établissement (`uo_lib_actuel`), car certaines universités ont fusionné.
- Universités : ne pas faire de classement, car les petits effectifs varient beaucoup par hasard. Utiliser un graphique en entonnoir (funnel plot) centré sur le taux national, avec deux limites : 95 % et 99,8 %. La limite à 99,8 % sert à éviter les faux signaux quand on compare beaucoup d'universités à la fois.
- Effet de composition : décomposer l'évolution en deux parts, l'évolution au sein de chaque groupe (apprentis, autres) et le changement de la part de chaque groupe. Utiliser la moyenne des deux années comme pondération (décomposition symétrique), pour que les deux parts s'additionnent exactement.
- Sélectivité : mesurer la sélectivité par le taux de proposition MonMaster (candidats ayant reçu une proposition / candidats, phase principale, session 2024), en sommant les parcours de chaque université avant de calculer le taux. Exclure les parcours en alternance, où la proposition dépend du contrat.
- Sélectivité : relier les deux sources par l'identifiant de l'établissement (`id_paysage_actuel`) et vérifier les universités non trouvées (3 sur 49 : EURECOM, Paris Dauphine - PSL, Polytechnique Hauts-de-France).
- Sélectivité : calculer Pearson et Spearman (Pearson sur les rangs, sans scipy), et un test de permutation (10 000 tirages) pour la p-value.
- Reproductibilité (14 décembre 2026) : fixer les versions des paquets (pandas 3.1.2, requests 2.34.2, matplotlib 3.11.2), lancer toutes les étapes avec `src/run_all.py`, et vérifier les chiffres clés avec `src/check.py` (taux 2022 = 73,7 %, taux 2024 = 64,3 %, les deux parts de la décomposition s'additionnent). Pipeline relancé de zéro : mêmes résultats.

## Hypothèse
- Mon intuition avant de regarder : l'informatique a plus baissé que la moyenne, mais sans écart énorme.
- Résultat : la direction était bonne, mais la baisse est environ 2,4 fois plus forte que la moyenne.
- Universités, avant de regarder : sur une soixantaine d'universités, 8 à 10 seront nettement au-dessus ou au-dessous du taux national (limite à 99,8 %).
- Résultat : seulement 3 universités sur 49 sont nettement différentes. Les écarts entre universités sont plus faibles que prévu.
- Effet de composition, avant de regarder : si la part d'apprentis était restée celle de 2022, la baisse aurait été d'environ 10 points (petit effet).
- Résultat : hypothèse confirmée. Sans la hausse de la part d'apprentis, la baisse aurait été de 10,2 points au lieu de 9,4.
- Sélectivité, avant de regarder : lien faible (les masters sélectifs font un peu mieux, sans grand écart).
- Résultat : hypothèse confirmée. Corrélation de -0,34 (Spearman -0,25).

## Résultats (de 2022 à 2024)
1. **L'informatique a perdu son avantage.** Son taux passe de 73,7 % à 64,3 % (-9,4 points), contre -3,9 points pour l'ensemble des masters. Il était 4,7 points au-dessus de la moyenne en 2022 et se trouve 0,9 point en dessous en 2024.
2. **Ce n'est pas la seule filière touchée.** 19 des 45 grands masters montrent une baisse nette et aucun ne montre une hausse nette. La MIAGE, une filière proche, recule de 8,9 points.
3. **Les apprentis ont un taux plus élevé, mais ils n'ont pas été épargnés.** En 2024 : 73,5 %, contre 59,7 % pour les autres. Leur taux a tout de même baissé de 7,6 points, et on ne peut pas affirmer qu'ils ont moins baissé que les autres.
4. **L'écart entre les hommes et les femmes s'est refermé.** Le taux des hommes baisse de 10,9 points. L'évolution pour les femmes (-4,1) reste dans la marge d'erreur. Les hommes avaient 6 points d'avance en 2022 ; les deux groupes sont à peu près au même niveau en 2024.
5. **La plupart des universités sont dans la norme (promotion 2024).** Sur 49 universités, 41 restent dans la limite à 95 %. 8 en sortent, alors qu'environ 2 ou 3 sortiraient par simple hasard. Seules 3 dépassent la limite à 99,8 % : l'Université de Rennes au-dessus (82,0 %, 100 diplômés), l'Université de Lorraine (40,4 %, 109 diplômés) et l'Université Côte d'Azur (37,0 %, 46 diplômés) en dessous.
6. **Les taux bas se concentrent près des frontières.** Lorraine (Luxembourg), Côte d'Azur et EURECOM (Monaco), Haute-Alsace (Suisse) et Savoie Mont Blanc (Genève) ont des taux bas. Hypothèse : beaucoup de diplômés travaillent de l'autre côté de la frontière, ce que l'indicateur « emploi salarié en France » ne compte pas. Strasbourg, proche de l'Allemagne, est pourtant dans la moyenne. Les données ouvertes ne permettent pas de le vérifier.
7. **La hausse de l'apprentissage a légèrement atténué la baisse.** La part d'apprentis passe de 26,7 % à 33,3 %. Au sein des groupes, le taux recule de 10,2 points ; le changement de composition le remonte de 0,8 point, d'où -9,4 au total. La situation de chaque groupe s'est donc un peu plus dégradée que ne le montre la moyenne. Calculée sur les effectifs, la baisse totale est de 9,43 points (9,44 avec les taux arrondis publiés).
8. **Les masters plus sélectifs font un peu mieux, sans plus.** Sur 46 universités, plus le taux de proposition MonMaster est bas, plus le taux d'emploi tend à être élevé (corrélation de -0,34, p = 0,025). Le lien est faible : la sélectivité explique environ 12 % des écarts entre universités. Il est encore plus faible sur les rangs (Spearman -0,25), donc en partie porté par quelques universités. Des universités très demandées comme Paris-Saclay (12 % de propositions, 56 % d'emploi) restent sous la moyenne.

## Limites
- Les personnes qui travaillent à l'étranger ou à leur compte ne sont pas comptées : « pas en emploi salarié en France » ne veut pas dire « au chômage ».
- Les données montrent ce qui a changé, pas pourquoi. L'IA, la conjoncture ou la baisse des postes juniors ne sont que des hypothèses.
- Les entreprises choisissent peut-être de meilleurs étudiants comme apprentis : l'écart ne prouve pas que l'apprentissage est la cause de l'emploi.
- La sélectivité est mesurée sur les candidats de 2024, alors que l'emploi est mesuré sur les diplômés de 2024, entrés en master en 2022. Ce ne sont pas les mêmes étudiants. Un taux de proposition bas peut aussi refléter la popularité d'une université (beaucoup de candidatures multiples) plutôt que son exigence.

## Questions ouvertes
- 2024 : hommes + femmes = 3203, mais le total est de 3202. Pourquoi ?
- 2019 : le taux de l'ensemble des masters est très bas (53,48 %). Les données ont-elles été collectées autrement ?
- Les taux bas des universités frontalières viennent-ils du travail à l'étranger ? Il faudrait une donnée sur l'emploi à l'étranger par université.

---

# English version

## Question
Is a master's in computer science still a job guarantee in France? What changed between the 2022 and 2024 graduates, and who was less affected?

## Data
InserSup open data (French Ministry of Higher Education), national level.
Main indicator: share of graduates in salaried employment in France 12 months after graduation.
Download date: 2026-12-12
MonMaster data (master's applications, 2024 session), downloaded on 2026-12-13, to measure selectivity.

## Decisions
- Keep only graduates (`diplômé`), because the question is about people who finished their master's.
- Compare rates, not counts, because the number of graduates changes every year.
- Keep missing salaries (`nd`) as missing, never as 0.
- Compare only masters with at least 500 graduates in both years, because small groups vary a lot by chance.
- Universities: use the "Informatique" master and the 2024 cohort only. Universities with fewer than 20 graduates, published as a combined "2023,2024" cohort, are therefore left out.
- Universities: use the current name of each university (`uo_lib_actuel`), because some universities merged.
- Universities: do not rank them, because small groups vary a lot by chance. Use a funnel plot centred on the national rate, with two limits: 95% and 99.8%. The 99.8% limit avoids false signals when many universities are compared at once.
- Composition effect: split the change into two parts, the change within each group (apprentices, others) and the change in each group's share. Use the average of both years as weights (symmetric decomposition), so that the two parts add up exactly.
- Selectivity: measure it with the MonMaster offer rate (candidates who received an offer / candidates, main phase, 2024 session), summing each university's tracks before computing the rate. Leave out apprenticeship tracks, where the offer depends on the work contract.
- Selectivity: join the two sources on the university identifier (`id_paysage_actuel`) and check the universities not found (3 of 49: EURECOM, Paris Dauphine - PSL, Polytechnique Hauts-de-France).
- Selectivity: compute Pearson and Spearman (Pearson on ranks, without scipy), and a permutation test (10,000 shuffles) for the p-value.
- Reproducibility (14 December 2026): pin package versions (pandas 3.1.2, requests 2.34.2, matplotlib 3.11.2), run every step with `src/run_all.py`, and check the key figures with `src/check.py` (2022 rate = 73.7%, 2024 rate = 64.3%, the two parts of the decomposition add up). Pipeline rerun from scratch: same results.

## Hypothesis
- My guess before looking: computer science dropped more than the average, but not by a huge amount.
- Result: the direction was right, but the drop was about 2.4 times the average.
- Universities, before looking: out of about sixty universities, 8 to 10 will be clearly above or below the national rate (99.8% limit).
- Result: only 3 of the 49 universities are clearly different. Universities differ less than expected.
- Composition effect, before looking: if the share of apprentices had stayed at its 2022 level, the drop would have been about 10 points (a small effect).
- Result: confirmed. Without the rise in the share of apprentices, the drop would have been 10.2 points instead of 9.4.
- Selectivity, before looking: a weak link (selective masters do a little better, but not by much).
- Result: confirmed. Correlation of -0.34 (Spearman -0.25).

## Findings (2022 to 2024)
1. **Computer science lost its advantage.** Its rate fell from 73.7% to 64.3% (-9.4 points), against -3.9 points for all masters. It was 4.7 points above the average in 2022 and 0.9 points below it in 2024.
2. **It is not the only field affected.** 19 of the 45 large masters show a clear drop and none shows a clear rise. MIAGE, a related field, fell by 8.9 points.
3. **Apprentices have a higher rate, but they were not protected.** In 2024: 73.5%, against 59.7% for the others. Their rate still fell by 7.6 points, and we cannot say that they dropped less than the others.
4. **The gap between men and women closed.** Men fell by 10.9 points. The change for women (-4.1) is within the margin of error. Men were 6 points ahead in 2022, and both groups were at about the same level in 2024.
5. **Most universities are within the normal range (2024 cohort).** Of 49 universities, 41 stay within the 95% limit. 8 fall outside it, when about 2 or 3 would by chance alone. Only 3 cross the 99.8% limit: Université de Rennes above (82.0%, 100 graduates), Université de Lorraine (40.4%, 109 graduates) and Université Côte d'Azur (37.0%, 46 graduates) below.
6. **Low rates cluster near the borders.** Lorraine (Luxembourg), Côte d'Azur and EURECOM (Monaco), Haute-Alsace (Switzerland) and Savoie Mont Blanc (Geneva) have low rates. Hypothesis: many graduates work across the border, which the "salaried employment in France" indicator does not count. Strasbourg, near Germany, is still close to the average. The open data cannot confirm this.
7. **The rise in apprenticeships slightly softened the drop.** The share of apprentices rose from 26.7% to 33.3%. Within the groups, the rate fell by 10.2 points; the change in the mix added back 0.8 points, giving -9.4 in total. Each group therefore did a little worse than the average shows. Computed from counts, the total drop is 9.43 points (9.44 with the rounded published rates).
8. **More selective masters do a little better, not much more.** Across 46 universities, the lower the MonMaster offer rate, the higher the employment rate tends to be (correlation of -0.34, p = 0.025). The link is weak: selectivity explains about 12% of the differences between universities. It is even weaker on ranks (Spearman -0.25), so a few universities drive part of it. Popular universities such as Paris-Saclay (12% offers, 56% employment) stay below the average.

## Limits
- People who work abroad or are self-employed are not counted, so "not in salaried employment in France" does not mean "unemployed".
- The data shows what changed, not why. AI, the economy or fewer junior jobs are only hypotheses.
- Companies may select stronger students as apprentices, so the gap does not prove that apprenticeship causes employment.
- Selectivity is measured on 2024 applicants, while employment is measured on 2024 graduates, who started their master's in 2022. They are not the same students. A low offer rate may also reflect how popular a university is (many multiple applications) rather than how demanding it is.

## Open questions
- 2024: men + women = 3203, but the total is 3202. Why?
- 2019: the rate for all masters is very low (53.48%). Was the data collected differently?
- Do border universities have low rates because graduates work abroad? This would need data on employment abroad by university.