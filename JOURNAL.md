# Journal

## Question
Is a master's in computer science still a job guarantee in France? What changed between the 2022 and 2024 graduates, and who was less affected?

## Data
InserSup open data (French Ministry of Higher Education), national level. 12/12/2026
Main indicator: share of graduates in salaried employment in France 12 months after graduation.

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
