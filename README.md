# WAR Multi-Dimension Framework

Infrastructure indépendante de WarLike Engine pour partager des identités d'assets, des données portables et des passerelles entre jeux et dimensions 2D, 2.5D et 3D. Ce n'est pas un moteur de rendu, ni un jeu préfabriqué.

## MDF.01 — Noyau / WAR Multiverse

Module ESM sans dépendance. `createFramework(config)` enregistre des mondes, leurs scènes, portails et points d'arrivée, les représentations par dimension d'assets logiques et les routes explicites. `resolveAsset(id, dimension)` refuse une représentation absente plutôt que d'inventer une conversion. `planTransition(routeId, state)` vérifie la source et construit un plan de transition sans modifier la sauvegarde source. Les champs portables scalaires ne traversent une route que s'ils sont explicitement autorisés.

`npm test` (Node 22+). Voir examples/fixture.json et tests/core.test.mjs pour l'API. Les fixtures sont synthétiques, aucun asset ni scénario réel n'est dupliqué.

## Architecture cible

- Core : identités stables et contrats versionnés; portails facultatifs entre mondes, ou entre deux dimensions d'un même monde.
- Asset adapters : même ID logique, GLB 3D maître, sprites 2D et isométriques produits séparément; références de catalogue, sans binaires dans ce dépôt.
- Engine adapters : chargement de scène, coordonnées, entrées/sorties, rendu, physique, input. Les règles de gameplay restent définies par le créateur du jeu.
- Multiverse : liens de canon facultatifs, événements, profils et progression partagés sur autorisation explicite. Aucun transfert automatique d'inventaire, monnaie ou droits.
- Persistence : sauvegardes par jeu/dimension; transitions atomiques, validation de version, reprise et rollback; aucun service de sauvegarde déployé à ce stade.

Les univers (Iron Defiance, Slime Adventure, Horror, Racing, gestion, Les Huit Fragments) restent indépendants. Les crossovers sont des propositions éditoriales, pas des événements canoniques imposés.

## Roadmap

| Lot | Chantier |
| --- | --- |
| MDF.01 | Registre d'univers, représentations et contrats de transition |
| MDF.02 | Données d'entités et composants portables, versionnage |
| MDF.03 | Adaptateurs Engine 2D, ISO, 3D |
| MDF.04 | Résolution d'assets Library/Store et provenance |
| MDF.05 | Adaptateurs scripts, événements et contrôles |
| MDF.06 | Sauvegardes isolées, transfert transactionnel et reprise |
| MDF.07 | Éditeur de passerelles et règles de crossover |
| MDF.08 | Canon, quêtes, événements interunivers et droits |
| MDF.09 | Certification interdimension et export Web |
| MDF.10 | Intégration WarLike Gaming et démonstrateurs optionnels |

## Répartition

Claude 2D/2.5D produit sprites et atlas; Claude 3D produit les modèles maîtres; ChatGPT prend en charge les contrats, outils, intégrations, tests et distribution. Pas de modification des dépôts de production d'assets dans MDF.01.

## Limites

Le noyau ne charge aucune scène, ne connecte aucun compte, ne valide aucune autorisation serveur et ne convertit pas un jeu automatiquement. Un plan de transition n'est pas une transaction ni une preuve d'autorisation. Les adaptateurs doivent valider la position réelle, les permissions et la sauvegarde avant exécution. Aucun crossover réel n'est activé.

Les règles du dépôt sont dans `AGENTS.md`.
