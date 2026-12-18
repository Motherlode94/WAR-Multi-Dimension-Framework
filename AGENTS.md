# Règles du dépôt — WAR Multi-Dimension Framework

## Ce dépôt

Une infrastructure indépendante de WarLike Engine pour partager des identités d'assets, des données portables et des passerelles entre jeux et dimensions 2D, 2.5D et 3D. Module ESM sans dépendance (`src/index.mjs`). Ce n'est ni un moteur de rendu ni un jeu.

## Avant de proposer un changement

```sh
npm test
```

## Interdit ici

- Inventer une conversion : `resolveAsset` refuse une représentation absente, il ne la fabrique pas. Une route entre mondes est toujours explicite.
- Transférer automatiquement un inventaire, une monnaie, une progression ou des droits entre jeux : tout partage demande une autorisation explicite.
- Imposer un canon ou un crossover : les univers restent indépendants, les crossovers sont des propositions éditoriales.
- Mettre dans ce dépôt un binaire d'asset, un scénario réel ou une règle de gameplay : les exemples sont synthétiques, les règles appartiennent au créateur du jeu.
- Annoncer un adaptateur, un service de sauvegarde ou un lot de la feuille de route comme livré avant qu'il le soit (WL-HONEST-001).
- Changer un contrat versionné ou un identifiant stable sans nouvelle version (WL-COMPAT-001). Ajouter une dépendance d'exécution.

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
