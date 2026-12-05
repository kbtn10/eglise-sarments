# Notifications secrétariat et lecture des messages

## Mise à jour du 23 novembre 2026 : webhook public testé

Daniel a confirmé la fusion et le redéploiement par Kevin, puis a créé le
webhook. Deux soumissions réalisées depuis `https://www.sarmentsforestois.be`,
sans appel manuel au worker ni RPC de traitement :

- Contact `89757c9a-6dcc-4fa7-b20f-67642a12f6b7` et certificat
  `22a294ee-4b8d-48b6-a17f-984e7d4d416a`, nom « TEST TECHNIQUE - NE PAS TRAITER »,
  identifiant commun `4fa2f210-aaa0-43a0-9f87-a2e90859f35c`. Aucun demandeur réel.
- Deux INSERT HTTP 201 et confirmations persistantes sur le domaine public.
- Deux notifications automatiquement passées à `sent`, chacune en une tentative,
  sans erreur. Identifiants Resend : contact
  `01a2093d-570f-7c1f-92de-6d4e98edf51f`, certificat
  `01a2093d-5a33-72ad-bc2f-2360e5f05014`.
- Destinataire et Reply-To réellement enregistrés : `danymortada@gmail.com`.
  Réception Gmail de cette paire automatique confirmée par Daniel.
- Aucun dossier réel consulté ou supprimé. Les deux TEST restent en administration,
  à ne pas traiter. Preuves locales dans le dossier parent :
  `work/notifications-public-state.json`, `output/playwright/notifications-public/`.
  Le script `work/notifications-public-test.cjs` ne déclenche jamais le worker.
- Cron créé par Daniel, job ID 1. Ses captures confirment trois exécutions
  `succeeded` à une minute d'intervalle, puis trois réponses HTTP 200 sans timeout,
  `{"ok":true,"accepted":0,"failed":0}` (23 novembre, 21:10 à 21:12 UTC).
  Le serveur est appelé et accepte les requêtes ; aucune notification n'attendait
  d'envoi. Cela ne prouve pas une reprise réelle après panne fournisseur : seule
  la simulation locale de cette panne a été effectuée.
- Statut lu en production : Daniel confirme avoir ouvert un message TEST avec
  point bleu, constaté sa disparition et vérifié qu'il reste absent au rechargement.
- Restent : expéditeur vérifié, accord explicite de Daniel avant changement de
  destinataire, examen des notifications réelles éventuellement en attente et
  confirmation finale de réception par Nadine. Ne pas modifier les destinations
  déjà figées sans contrôle (voir procédure ci-dessous). Le site reste en mode TEST.

## Historique : état au 21 novembre 2026

Branche `feat/notifications-secretariat`. Implémentation locale, pas déployée.
Migration exécutée par Daniel dans Supabase réel et vérifiée : table de file et
colonne de lecture accessibles ; lecture anonyme de la file refusée (401/42501).
Deux e-mails fictifs envoyés
directement via Resend vers `danymortada@gmail.com` le 21 novembre ; réception
des deux confirmée par Daniel. Ce test utilise le même générateur de contenu,
mais ne passe pas par les formulaires ni la file Supabase.
Identifiants fournisseur : contact `01a1ff14-3b8b-7d14-98c4-e8da6c9f59ef`,
certificat `01a1ff14-3d2e-78bc-9481-98ea076c2ca3`.
Le Reply-To envoyé était l'adresse personnelle de Daniel, utilisée comme
demandeur fictif. Daniel a ensuite confirmé aussi la réception et le bouton
Répondre pour la recette complète décrite ci-dessous.
Le destinataire local est configuré sur `danymortada@gmail.com`, envois désactivés
par précaution. La nouvelle clé Resend est présente localement, sans affichage
de sa valeur ; le secret de déclenchement reste à configurer.
Le dépôt distant n'a pas pu être synchronisé : authentification GitHub locale
inutilisable. Comparer avec `main` actuel avant intégration.

### Recette réelle depuis les formulaires locaux

Le 21 novembre, navigateur sur `http://127.0.0.1:3460` vers Supabase réel :

- Contact fictif `71c4e1dc-fc15-468f-9ccd-17a7cc3d3b42` et certificat fictif
  `9565e96e-e546-4f2d-8f1f-b38a29cac5e2`, nom exact « TEST TECHNIQUE - NE PAS
  TRAITER », adresse de Daniel comme demandeur fictif, identifiant de test commun
  conservé dans `work/notifications-real-state.json` dans le dossier parent.
- Les deux vrais INSERT renvoient 201, confirmations persistantes affichées.
  Une seule ligne par formulaire, une notification par ligne via les triggers.
- Lancement **manuel** du worker en mode test, borné aux deux nouveaux dossiers,
  via le même module que la route : 2 envois acceptés par Resend et états `sent`
  réellement sauvegardés. Contact : `01a1ff1f-6118-7512-98e3-9625ba62d44d` ;
  certificat : `01a1ff1f-62f7-766f-8f29-7df3b6053187`.
- Aucune lecture de dossier réel, aucune suppression ; les deux TEST restent
  dans l'administration, à ne pas traiter. Captures :
  `output/playwright/notifications-real/` dans le dossier parent.
- Réception Gmail de **cette seconde paire** et destination du bouton Répondre
  confirmées par Daniel. Ne pas confondre avec les deux premiers e-mails directs
  de configuration. Une nouvelle exécution n'a envoyé aucun mail supplémentaire
  (0 accepté, 0 échec) : les deux notifications déjà envoyées restent `sent`.
- La lecture réelle sous session administrateur et l'automatisation HTTP
  webhook/cron restent à vérifier. Notifications locales toujours désactivées
  dans `.env.local` ; aucun basculement vers le secrétariat.

## Architecture

Les formulaires contact et certificat continuent d'insérer dans leurs tables
existantes. Deux triggers INSERT ajoutent une notification à une file privée dans
la même transaction. Aucun rattrapage des anciennes demandes, aucune modification
de leurs réponses. Les onglets Messages et Certificats sont conservés.

Le worker serveur `/api/secretariat/notifications`, protégé par un secret distinct,
traite un élément par appel. Un webhook Supabase INSERT sur la file le réveille
rapidement ; un job Supabase Cron chaque minute assure les reprises et traite
le reliquat. Pas besoin de cron Vercel à haute fréquence ni de nouvelle dépendance
npm. Le corps du webhook n'est pas utilisé : seules les lignes déjà enregistrées
dans la file sont envoyées.

Appliquer aussi `supabase/notifications-reference.sql` après la migration initiale.
Chaque demande reçoit un numéro unique dans la file : par exemple
« [Sarments] Message de contact — n° 42 ». Une relance conserve l’objet
déjà préparé ; la migration ne renvoie pas les anciens mails. Si le code arrive
avant la migration, il utilise temporairement la référence complète de la notification.

Le mail, en texte simple, indique qui écrit et quand (heure de Bruxelles). Pour
Contact, le message suit tel qu'il a été rédigé. Pour un certificat, les champs
renseignés sont regroupés par thème. Les indicateurs et identifiants internes
ne sont pas affichés. L'expéditeur Resend reste fixe ; « Répondre » utilise
l'adresse du demandeur (`reply_to`). Le reste du formulaire est affiché en texte
brut, sans interprétation HTML ni reprise dans l'objet ou les en-têtes.

La lecture utilise la nouvelle colonne `messages.lu_at`. La pastille disparaît
immédiatement à l'ouverture, puis une RPC confirme la sauvegarde. Si celle-ci
échoue, l'état est rétabli et une erreur est affichée. La RPC est réservée aux
membres explicites de `catechese_admins` (compte secrétariat existant) et ne peut
modifier que la date de lecture. Une seconde ouverture conserve la première date.
Les anciens messages seront initialement non lus, faute d'historique fiable.

## Configuration de test (ne pas mettre de secrets dans Git ou le chat)

Créer un compte Resend, idéalement avec `danymortada@gmail.com` pour les premiers
tests. Avec le domaine d'essai Resend, seuls les envois vers l'adresse propriétaire
du compte sont autorisés. Pour l'exploitation, Kevin devra vérifier un domaine
ou sous-domaine possédé par l'Unité pastorale et configurer les entrées DNS demandées
par Resend, sans supprimer les réglages mail existants. Ne pas utiliser une adresse
Gmail comme expéditeur Resend. Désactiver le suivi d'ouverture/de clic si inutile.

Variables serveur, d'abord dans `.env.local`, puis Vercel Production après recette :

```dotenv
SECRETARIAT_EMAIL_ENABLED=true
SECRETARIAT_EMAIL_TO=danymortada@gmail.com
SECRETARIAT_EMAIL_FROM=onboarding@resend.dev
SECRETARIAT_EMAIL_ALLOW_PRODUCTION=false
RESEND_API_KEY=<clé privée Resend>
SECRETARIAT_WEBHOOK_SECRET=<secret aléatoire distinct, au moins 32 caractères>
```

`onboarding@resend.dev` est uniquement l'expéditeur d'essai. Le remplacer par une
adresse du domaine vérifié pour l'exploitation. Conserver aussi la configuration
serveur Supabase existante : `SUPABASE_SERVICE_ROLE_KEY` et `SUPABASE_URL` ou
`NEXT_PUBLIC_SUPABASE_URL`. Aucun nouveau secret ne doit avoir `NEXT_PUBLIC_`.
Ne pas ajouter ces exemples littéralement avec les valeurs entre chevrons.

Ordre d'activation avec Kevin :

1. Vérifier le schéma réel et les migrations déjà appliquées ; sauvegarde selon
   la procédure du projet. Exécuter **une seule fois**
   `supabase/notifications-secretariat.sql`. Ce script ajoute une colonne, une
   table privée, deux triggers et des fonctions ; il ne supprime aucune ligne,
   ne marque pas les anciens messages lus et ne leur envoie pas de mail.
   Il dépend de `catechese_admins` et de `auth.uid()` déjà présents.
2. Déployer le code avec les variables de **test** ci-dessus. Redéployer après
   toute modification des variables Vercel.
3. Dans Database Webhooks, créer un webhook sur INSERT de
   `public.secretariat_email_outbox`, méthode POST, URL du worker HTTPS du bon
   déploiement, en-tête `Authorization: Bearer <SECRETARIAT_WEBHOOK_SECRET>`.
   Ne pas transmettre la clé Supabase dans ce webhook. Le payload contient des
   données privées : pas de service public de capture HTTP, pas de logs de corps.
4. Activer pg_cron/pg_net si nécessaire. Dans Supabase Vault, créer les secrets
   `secretariat_notifications_url` et `secretariat_notifications_token` décrits
   dans `supabase/notifications-dispatch.sql`, puis exécuter ce script de
   planification. Il ne contient aucune valeur secrète ; ne pas intégrer de
   token directement dans le SQL du cron. Le nom de job est dédié : ne pas
   écraser un autre job. Sans webhook ni cron configuré, les éléments restent
   enregistrés mais aucun e-mail n'est automatiquement envoyé.
5. Faire **un contact TEST et un certificat TEST**, avec des demandeurs fictifs
   identifiés NE PAS TRAITER et une adresse de réponse de test contrôlée.
   Pour ces essais, saisir exactement `TEST TECHNIQUE - NE PAS TRAITER` comme
   nom et `danymortada@gmail.com` comme e-mail du demandeur. Tant que
   `SECRETARIAT_EMAIL_ALLOW_PRODUCTION=false`, seules ces demandes marquées sont
   traitées : les demandes réelles restent en attente et ne sont pas envoyées à la
   boîte personnelle. Vérifier leur présence en admin, puis deux mails à `danymortada@gmail.com`,
   contenu complet, accents et dates, et destination du bouton Répondre. Ne pas
   envoyer de renseignements de vrais paroissiens à l'adresse personnelle.
6. Ouvrir le contact non lu, vérifier disparition immédiate du point bleu, puis
   recharger/reconnecter : il reste lu. Tester les pannes uniquement en environnement
   de test, pas en désactivant une configuration publique utilisée par les familles.

## Exploitation, erreurs et doublons

- Une notification unique par `(source_table, source_id)`, créée seulement à
  l'INSERT. Lecture, édition ou changement de statut ne renvoient pas d'e-mail.
- Un verrou de traitement de 2 minutes évite deux workers simultanés sur un même
  élément. Une clé d'idempotence stable Resend protège aussi les relances après
  perte de réponse. Destinataire/contenu/Reply-To sont figés avant le premier envoi.
- Erreur de fournisseur ou délai dépassé : demande d'origine conservée, mail en
  attente, nouvelle tentative au plus tôt après 5 minutes. Échec de sauvegarde de
  l'accusé : récupération du verrou expiré et même clé Resend, pas un nouvel envoi.
- Resend conserve les clés 24 heures : au-delà de 23 heures depuis la première
  tentative, le dossier passe en **review**, sans renvoi automatique. Vérifier les
  journaux Resend et l'identifiant avant toute reprise manuelle ; il est impossible
  de promettre un exactement-une-fois illimité entre deux services indépendants.
- `sent` signifie **accepté par Resend**, pas arrivé en boîte Gmail. Vérifier la
  livraison dans Resend et la boîte de Daniel (y compris indésirables). Les rebonds
  ne sont pas renvoyés automatiquement. La réception Gmail via la file reste à
  vérifier ; les deux e-mails directs de configuration ont été reçus par Daniel.
- Si le destinataire configuré change alors qu'un ancien mail figé est en attente,
  cet ancien mail est bloqué (`RECIPIENT_CHANGED`) : examiner la file plutôt que
  modifier silencieusement le destinataire d'une relance.
- Les erreurs stockées sont des codes techniques sans corps fournisseur ni clé.
  Les payloads dans la file sont privés et contiennent les renseignements des
  demandeurs : prévoir une durée de conservation avec le secrétariat. Aucun
  nettoyage destructif automatique n'est ajouté.
- La file n'est pas consultable depuis le navigateur, même authentifié. Contrôle
  opérateur via SQL Editor réservé ou accès service :

```sql
select id, source_table, source_id, status, attempts, next_attempt_at,
       first_attempt_at, sent_at, provider_id, last_error
from public.secretariat_email_outbox
order by created_at desc limit 30;
```

Surveiller les états `review`, les erreurs répétées, l'ancienneté des `pending`,
les exécutions Cron et réponses HTTP pg_net (un cron SQL réussi ne signifie pas
que sa requête HTTP a abouti). Une notification par minute sans webhook suffit
au faible trafic courant mais nécessite une surveillance du reliquat.

## Basculement, uniquement après accord explicite de Daniel

Ne pas basculer pendant la recette. Après réception vérifiée des deux mails et
accord de Daniel : arrêter temporairement les déclencheurs d'envoi, vérifier que
la file de TEST est terminée (ou examiner les éléments en attente), changer
`SECRETARIAT_EMAIL_TO=secr.upsf@gmail.com` et
`SECRETARIAT_EMAIL_ALLOW_PRODUCTION=true`, configurer l'expéditeur vérifié,
redéployer puis réactiver les appels. Vérifier avec Nadine la réception d'un TEST
convenu. Une clé/API côté navigateur ne doit jamais remplacer ces variables.

Rollback non destructif : `SECRETARIAT_EMAIL_ENABLED=false`, redéployer et
désactiver le webhook/cron. Les demandes et la file restent conservées ; les
formulaires et les onglets admin continuent de fonctionner. Ne pas supprimer de
tables ni de demandes. Si on réactive après 23 h, examiner les états `review`.

## Vérifications locales

- `npm test` : 27 tests réussis, 0 échec (dont les tests existants).
- Navigateur sur serveur Supabase **fictif local**, sans accès à la vraie base :
  disparition du point bleu, persistance après rechargement, erreur avec retour
  arrière, protection de l'endpoint anonyme ; contact et certificat contrôlés
  séparément : **8 contrôles réussis**. Script de recette : `work/secretariat-ui-tests.cjs` dans le dossier
  parent, captures sous `output/playwright/`. Le test du statut lu en vraie base
  PostgreSQL est couvert par PGlite, pas par ce serveur HTTP fictif.
- Compilation JavaScript réussie ; `npm run build` reste bloqué pendant le rendu
  statique par un `EPERM` Windows sur un dossier `.next/server/app/...segments`,
  comme lors des essais précédents. Build complet à vérifier côté CI/Vercel.
- Tests Node + PostgreSQL isolé (PGlite) : contenu contact/certificat, Reply-To,
  configuration bloquée par défaut, garde destinataire définitif, statut lu,
  retour arrière sur erreur, triggers sans reprise historique, RLS, rôle interdit,
  verrou, accusé perdu, relance avec même clé/contenu, fin de fenêtre et conservation
  des données. Le fournisseur est simulé : ces tests n'envoient aucun mail réel.
- Les tests des certificats et de la catéchèse restent dans `npm test`.
- Webhook et recette publique : voir la mise à jour du 23 novembre ci-dessus.
  Le cron et la lecture sous session admin réelle restent à vérifier.

Références : [Resend API](https://resend.com/docs/api-reference/emails/send-email),
[idempotence 24 h](https://resend.com/docs/dashboard/emails/idempotency-keys),
[domaine d'essai](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain),
[webhooks Supabase](https://supabase.com/docs/guides/database/webhooks),
[Supabase Cron](https://supabase.com/docs/guides/cron/quickstart).
