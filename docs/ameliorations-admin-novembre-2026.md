# Améliorations admin — 24 novembre 2026

Demandes traitées séparément, du plus simple au plus complexe.

## 1. Date unique dans l'Agenda — implémenté localement

Branche `fix/agenda-date-unique`. Dans l'admin, remplacer les trois saisies
Jour / Mois / Date par un champ obligatoire « Date de l’événement ».

`src/lib/event-date.mjs` valide une vraie date de calendrier et en déduit les
libellés français sans conversion de fuseau horaire. Les colonnes historiques
`day` et `month` restent renseignées automatiquement à la création/modification,
pour préserver la compatibilité avec le schéma existant. Aucune migration SQL.

Affichage dans l'admin, la page Agenda et l'accueil : la date complète fait
autorité ; anciennes valeurs conservées en secours si la date complète manque
ou est invalide. Aucune réécriture des événements existants. À la prochaine
sauvegarde, les anciennes colonnes sont synchronisées avec la date choisie.
Le formulaire de modification ne tente pas de deviner une date depuis les
anciens libellés : une date complète doit être fournie.

L'enregistrement d'un événement vérifie désormais le résultat Supabase et l'ID
retourné : un refus ou une modification sans ligne confirmée ne doit pas fermer
le formulaire ni afficher une réussite. Les autres sections ne sont pas modifiées.

Vérifications :

- 31 tests automatisés réussis (27 existants et 4 nouveaux), dates invalides,
  années bissextiles, fuseaux horaires, compatibilité, création/modification,
  erreurs et accusés manquants.
- Navigateur sur faux serveur Supabase local : date unique, suppression des deux
  saisies redondantes, ancienne incohérence visuelle résolue à partir de la date,
  création et modification des trois colonnes cohérentes, persistance après
  rechargement, refus avec conservation du formulaire, affichage public et mobile.
  Scripts dans le dossier parent : `work/agenda-fixture-server.cjs`,
  `work/agenda-ui-tests.cjs`. Captures sous `output/playwright/agenda-date-unique*`.
- Aucun accès à Supabase réel ni événement de production modifié pour ces tests.
- Compilation Next réussie ; build complet bloqué par `EPERM` Windows sur la
  création d'un dossier `.next/server/app/sacrements/funerailles.segments/...`.
  Build et recette réels après intégration restent à faire ; rien n'est déployé
  par cette modification locale.

## 2. Actualité invitant à découvrir le site — à traiter

Préparer un texte court fondé sur les fonctionnalités effectivement disponibles,
puis valider le contenu avant publication. Ne pas annoncer les notifications
définitives du secrétariat tant que le basculement n'est pas validé.

## 3. Soumission des intentions — à diagnostiquer

Reproduire le problème, identifier la réponse réelle et sa cause avant toute
correction. Utiliser des intentions explicitement TEST, sans donnée personnelle.
