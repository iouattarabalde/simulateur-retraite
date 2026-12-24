# Simulateur de Retraite

Simulateur d'intérêts composés pour la retraite, contexte québécois. Compare plusieurs
niveaux de contribution mensuelle et projette la valeur du portefeuille en dollars
d'aujourd'hui.

**En ligne : https://iouattarabalde.github.io/simulateur-retraite/**

## Fonctionnement

Paramètres : portefeuille actuel, contributions mensuelles, âge actuel, âge de la retraite.
On ajoute jusqu'à 4 scénarios de contribution à comparer, chacun avec son taux.

Pour chaque scénario, le graphique et le tableau donnent l'année du premier million, la
valeur finale et le revenu mensuel net estimé.

## Hypothèses de calcul

Les projections sont indicatives. Elles reposent sur :

| Hypothèse | Valeur |
|---|---|
| Taux de rendement | 6 % conservateur · **7 % base** · 8 % optimiste |
| Inflation | 2 % / an |
| Capitalisation | mensuelle, contributions versées en fin de mois |
| Retrait à la retraite | règle des 4 % |
| Impôt sur le retrait | ~25 % |
| RRQ + PSV | ~1 500 $ / mois, ajoutés au revenu net **à partir de 65 ans** |

Le calcul utilise le **taux réel** (rendement − inflation), donc tous les montants affichés
sont déjà en dollars d'aujourd'hui — aucune correction supplémentaire à faire.

## Notes techniques

`node --test` vérifie les calculs. Un seul fichier HTML/JS, aucune étape de build, tout s'exécute côté client — aucune donnée
n'est envoyée nulle part. Ouvrir `index.html` dans un navigateur suffit.

Chart.js 4.4.1 est inclus dans `vendor/` (licence MIT, bannière d'origine conservée) plutôt
que chargé depuis un CDN, pour que l'outil fonctionne hors ligne et ne dépende pas de la
disponibilité future de cdnjs. Seule dépendance externe restante : Google Fonts, qui retombe
sur les polices système si absente.

## Historique

v1 déployé à l'origine sur Netlify Drop. Migré vers GitHub Pages le 2026-08-25 pour avoir un
code source versionné et une URL stable.
