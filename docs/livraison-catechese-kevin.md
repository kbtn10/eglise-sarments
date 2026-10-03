# Livraison : inscriptions catéchèse 2026-2027

Branche : `feat/inscriptions-catechese-2026-2027`, cible : `main`.
État au 3 octobre 2026 : fonctionnalité testée de bout en bout depuis la
compilation locale de production vers le vrai Supabase. Domaine public pas encore
validé après déploiement. Le correctif des certificats sans date de baptême est
également présent dans cette branche.

## Déjà fait

- Formulaire sous Formation > Catéchèse des enfants, conforme aux rubriques du PDF.
- Enregistrement réel avec référence, confirmation persistante, erreurs sans
  fausse réussite et réponses conservées.
- Administration : notification par compteur de non-lues, recherche, fiche,
  statut et PDF privé généré depuis les réponses enregistrées.
- Script `supabase/inscriptions-catechese.sql` exécuté par Daniel dans le projet
  partagé ; compte secrétariat autorisé. **Ne pas réexécuter aveuglément le script
  de création ni supprimer les objets existants.**
- Clé serveur configurée localement uniquement ; `.env.local` exclu de Git.
- 21 tests automatisés réussis, compilation réussie et essais navigateur de
  non-régression. Essai réel Supabase : `KT-2627-000001`, reçu dans l'administration,
  statut et lecture persistants, PDF de deux pages contrôlé visuellement, accès
  anonyme au PDF refusé.

## À faire par Kevin avant clôture

1. Ouvrir ou reprendre la PR de cette branche vers `main`. Comparer avec le vrai
   `main` actuel et intégrer sans écraser les changements intervenus depuis la
   base locale. Vérifier que les anciens changements de contenu déjà intégrés
   ne sont pas réintroduits par erreur. Résoudre les conflits si nécessaire.
2. Dans Vercel, ajouter **`SUPABASE_SERVICE_ROLE_KEY`** pour Production, avec une
   clé serveur du même projet Supabase (la clé moderne `sb_secret_...` a été
   testée localement). Jamais `NEXT_PUBLIC_`, jamais dans Git ni dans la PR.
   Conserver les variables publiques existantes du même projet. Preview seulement
   si souhaité, de préférence avec un projet de test distinct.
3. Renforcer le mot de passe du compte administrateur avant d'ouvrir les
   inscriptions aux familles ; communiquer le nouveau mot de passe par un canal
   privé. Vérifier que ce compte reste autorisé dans `catechese_admins`.
4. Exécuter `npm ci`, `npm test`, `npm run build` après synchronisation, puis
   intégrer et contrôler le déploiement Vercel. Redéployer si la variable serveur
   a été ajoutée après le lancement du déploiement. Conserver le traçage des assets
   PDF et de la police dans `next.config.mjs`.
5. Avec Daniel/le secrétariat, faire une inscription clairement TEST depuis
   `https://www.sarmentsforestois.be/catechese/catechese-enfants` : confirmation et
   référence côté parent, même référence et réponses dans l'administration,
   compteur non lu, ouverture de fiche, statut persistant après rechargement,
   PDF complet téléchargeable et refusé hors connexion. Ne pas utiliser un enfant
   réel pour la recette.
6. Vérifier aussi depuis le domaine public les certificats avec/sans date de
   baptême, contact et intentions, avec des TEST coordonnés au secrétariat. Le
   correctif certificat n'est pas réputé livré tant que sa réception en admin
   n'est pas vérifiée. Ne supprimer aucune demande réelle.

## Périmètre et vigilance

- La notification KT est **dans l'espace admin**, pas un e-mail envoyé au
  secrétariat ou aux parents. Aucun service e-mail supplémentaire n'est requis
  pour ce périmètre. Si un e-mail est souhaité, le prévoir séparément et tester
  sa livraison réelle.
- Le dossier `TEST-KT-20261003-7972BC4C` / `KT-2627-000001` reste présent, marqué
  lu et « Validée » pour le test ; **NE PAS TRAITER**. Aucun dossier réel modifié.
- Une limite anti-spam de 10 nouvelles inscriptions par heure et empreinte réseau
  peut concerner plusieurs parents partageant une même connexion.
- Le formulaire initial signalé le 30 septembre n'a pas été identifié : le
  nouveau parcours ne constitue pas une reproduction de cet ancien incident.
- Ne clôturer cette livraison qu'après la recette sur le domaine public et
  confirmation par le secrétariat de la réception et du PDF.

Documentation détaillée :
[Inscriptions et tests](inscriptions-catechese-2026-2027.md),
[Incident formulaires](incident-formulaires-2026-10-02.md).
