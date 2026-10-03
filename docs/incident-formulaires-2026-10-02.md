# Incident formulaires — 2 octobre 2026

État : correctif certificats testé, non déployé. Diagnostic KT en attente du lien utilisé par la famille. La réception par le secrétariat reste à valider ; l'incident n'est pas considéré comme clos.

Mise à jour du 3 octobre : à la demande de Daniel, un **nouveau parcours KT** basé
sur le formulaire PDF 2026-2027 a été implémenté et testé en local. Voir
[livraison et activation des inscriptions catéchèse](inscriptions-catechese-2026-2027.md).
Cela ne constitue ni une reproduction du formulaire non identifié utilisé le
30 septembre, ni une validation de la réception en production après déploiement.

Complément du 3 octobre, après activation SQL par Daniel : le nouveau parcours KT
a été testé depuis la compilation locale de production contre **Supabase réel**.
Le dossier fictif `TEST-KT-20261003-7972BC4C` / `KT-2627-000001` est reçu dans le
compte secrétariat, lecture et statut persistent, et son PDF de deux pages est
téléchargeable et contrôlé visuellement. Il reste marqué lu et « Validée » pour
ce test, à ne pas traiter. L’accès anonyme au PDF est refusé. Cette preuve lève le
blocage de réception du **nouveau** parcours KT, pas les réserves de déploiement ni
le diagnostic du formulaire initial non identifié. Aucun dossier réel modifié.

## Preuves avant modification

- Production : `https://www.sarmentsforestois.be`, déploiement observé `dpl_HCJYocdVDu55TuMoHAycdgRwYP5i`.
- Le JavaScript effectivement servi sur `/divers/demande-certificat` convertit directement `FormData` en objet et l'insère dans `demandes_certificat` depuis le navigateur, sans endpoint applicatif ni envoi d'e-mail dans ce parcours.
- Reproduction dans Chromium : formulaire rempli avec des données `TEST-INCIDENT-20261002`, date de baptême facultative laissée vide. Le navigateur soumet bien la requête ; Supabase renvoie HTTP 400, code PostgreSQL `22007`, message `invalid input syntax for type date: ""`. Le problème survient donc à la conversion du champ date par la base, pas lors de la validation HTML, ni dans CORS, ni dans un captcha.
- Même formulaire avec une date de baptême renseignée : HTTP 201 et notification de réussite. L'écriture anonyme est donc autorisée pour cette soumission. Cela ne prouve pas la livraison d'un e-mail.
- Lecture publique de contrôle limitée au nom TEST : HTTP 200 et liste vide. Cela ne permet pas de confirmer la visibilité de la ligne pour un utilisateur authentifié ; aucune permission de lecture n'a été élargie.
- KT : `/catechese/catechese-enfants` en production contient **zéro formulaire**. Les seuls liens de son contenu sont `mailto:kt.upsf@gmail.com` et `tel:023444117`. Aucun formulaire KT ni endpoint d'inscription n'est présent dans la copie disponible du code. Daniel doit demander au secrétariat l'URL exacte utilisée le 30 septembre. Ne pas attribuer à cette page la cause d'un échec sur un formulaire non identifié.
- Le formulaire de certificat observé porte sur le baptême uniquement ; aucun autre parcours d'extrait de sacrement n'a été identifié.

## Correction

- `src/lib/certificate-request.mjs` : une date de baptême vide devient `null`, valeur acceptée pour une date inconnue. Une date renseignée et les autres champs sont conservés.
- Ce module n'acquitte la soumission que si l'insertion renvoie HTTP 201 sans erreur. Délai maximum de 20 secondes, nettoyage du minuteur, propagation des exceptions réseau et des refus du serveur.
- `src/app/divers/demande-certificat/page.js` : confirmation ou erreur persistante et accessible, conservation des champs en cas d'échec, fin de l'état « Envoi en cours » dans tous les cas, protection contre deux soumissions simultanées, indication explicite que la date est facultative.
- En cas de réponse perdue, le message dit que l'enregistrement n'est **pas confirmé**, pas que rien n'a été enregistré. Il propose de vérifier auprès du secrétariat avant une nouvelle tentative. Aucune relance automatique pouvant créer un doublon.
- Les journaux du navigateur n'incluent que le code et le statut de l'erreur, jamais le formulaire ou les détails contenant des données personnelles.
- Aucun changement de schéma SQL, de politique RLS, de permission, de secret, de service e-mail ou des autres formulaires.
- L'écran d'administration gère déjà `date_bapteme: null` en affichant « Inconnue » (vérification du code).

## Tests après correction

- `node --test tests/certificate-request.test.mjs` : **10 tests réussis**. Dates vide/renseignée, succès réel attendu, refus 400/403/500, statut 0 ou 200 sans confirmation d'insertion, exception réseau, expiration du délai.
- `npm run build` : **réussi**, 27 pages statiques générées. Exécution de cette compilation avec `next start` sur `127.0.0.1:3100`, et non uniquement en mode développement.
- **16 vérifications navigateur réussies** : validation des champs requis, succès avec/sans date, erreurs HTTP, panne réseau, conservation des valeurs, double clic, mobile, absence de débordement horizontal, contact et intentions en succès/erreur, accès admin anonyme bloqué et connexion refusée.
- Pour ces tests de non-régression, les écritures Supabase et la connexion sont interceptées et simulées : aucune donnée n'a été envoyée par cette suite. Ils vérifient l'interface, les destinations et les charges utiles, **pas** la réception réelle des formulaires contact/intentions ou l'administration authentifiée.
- **Essai réel séparé** depuis le navigateur, compilation corrigée locale → Supabase de production : `TEST-CORRECTIF-20261002`, date laissée vide. Charge utile `date_bapteme: null`, HTTP **201**, confirmation persistante affichée et formulaire vidé.
- La version publique de `sarmentsforestois.be` n'a pas été modifiée pendant ces essais. Un test public après déploiement reste nécessaire.

## Données TEST à identifier au secrétariat

Deux insertions ont reçu une réponse HTTP 201, toutes deux marquées « TEST TECHNIQUE — NE PAS TRAITER » avec une adresse e-mail de test `.invalid` :

1. `TEST-INCIDENT-20261002` — comparaison avant correction, date renseignée.
2. `TEST-CORRECTIF-20261002` — correction validée, date inconnue.

Aucune ligne n'a été supprimée, y compris ces données TEST. Aucune donnée réelle de paroissien n'a été consultée ou modifiée.

## Conditions de clôture / accès manquants

1. **Déploiement** : accès GitHub au dépôt privé `kbtn10/eglise-sarments` et au projet Vercel associé, ou intégration du correctif par Kevin. La connexion GitHub CLI disponible n'est pas utilisable, le connecteur renvoie 404 et aucune authentification Vercel n'est disponible. Le dernier état distant n'a pas pu être récupéré. Le correctif est basé sur le commit local `2c41362`, dont le formulaire correspond au JavaScript observé en production ; synchroniser avec le vrai `main` avant intégration.
2. **Réception** : un compte autorisé doit vérifier dans `/admin/dashboard`, onglet **Certificats**, la présence et le contenu des deux demandes TEST (notamment la date inconnue). Les droits publics ne permettent pas cette vérification.
3. **Notifications e-mail** : aucun service d'envoi de demandes n'est implémenté dans le dépôt. Vérifier dans le projet Supabase `bgibhzrzuwbjuziftyph` si un Database Webhook, une Edge Function ou un déclencheur externe est censé notifier `secr.upsf@gmail.com` ; inspecter alors ses logs et la réception effective. Aucun nom de secret e-mail manquant ne peut être affirmé tant que ce service n'a pas été identifié. S'il n'existe pas et si le secrétariat attend un e-mail, il reste à configurer une vraie chaîne de notification, puis à tester la livraison. Ne pas confondre un HTTP 201 d'insertion avec un e-mail reçu.
4. **KT** : obtenir l'URL précise du formulaire et son hébergeur, puis reproduire la deuxième année de catéchisme avec des données TEST. Aucune correction KT n'a été improvisée sur un parcours non identifié.
5. **Après déploiement** : répéter la soumission sans date depuis le domaine public, vérifier la ligne via un accès autorisé, puis confirmer toute notification attendue avec le secrétariat. Ne fermer l'incident qu'après ces vérifications et le traitement du formulaire KT identifié.

Les pièces locales sont sous `output/playwright/incident-forms-2026-10-02/` dans l'espace de travail parent (résultats JSON et captures desktop/mobile). Le script navigateur est `work/incident-form-ui-tests.cjs` ; il utilise le Playwright installé dans cet espace de travail.
