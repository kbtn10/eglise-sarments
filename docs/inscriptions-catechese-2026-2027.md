# Inscriptions catéchèse 2026-2027

## État au 3 octobre 2026

Implémentation locale sur `feat/inscriptions-catechese-2026-2027`.
Pas déployée et pas activée sur le projet Supabase de production. Les clés
publiques existantes permettent de lire le contenu public et de se connecter,
mais ne permettent pas de créer les tables ni de configurer le serveur.
Contrôle en lecture seule le 3 octobre, limité à zéro ligne : l’API Supabase
renvoie 404 / `PGRST205` pour `inscriptions_catechese` et `catechese_admins`
(objets absents de son schéma exposé/cache). Aucun dossier réel n’a été lu.

## Parcours livré

- Formation > Catéchèse des enfants : bouton « Inscrire mon enfant » et formulaire
  continu, adapté au mobile, avec les rubriques, leur ordre et les astérisques du
  document fourni. Les réponses « J’inscris mon enfant à » et l’engagement restent
  libres ; aucune nouvelle liste de parcours ni étape intermédiaire n’est imposée.
- Validation identique côté navigateur et serveur ; confirmation avec référence
  uniquement après un enregistrement confirmé dans la base. Une demande reçue
  n’est pas présentée comme une admission déjà validée.
- En cas d’échec, les réponses restent dans le formulaire. Une nouvelle tentative
  avec les mêmes réponses conserve le même identifiant et ne crée pas de doublon.
  Modifier les réponses constitue une nouvelle demande. Pas de stockage des
  réponses dans localStorage ni d’envoi des renseignements dans les logs.
- Administration : nouvel onglet, compteur des demandes non lues (actualisé à
  l’ouverture puis toutes les 60 secondes tant que l’administration est ouverte),
  recherche par nom, filtre de statut, liste paginée, fiche complète et quatre
  statuts : Nouvelle, En cours, À compléter, Validée. Ouvrir une fiche la marque lue.
- PDF téléchargeable par un administrateur autorisé : mise en page des deux pages
  originales, cases cochées, réponses, date française et référence. Les réponses
  trop longues continuent dans une annexe, sans troncature. Le PDF est généré à la
  demande depuis les données enregistrées ; une panne de génération ne perd donc
  pas l’inscription. Pas de bucket public ou de pièce jointe envoyée par e-mail.
- La notification demandée est **dans l’administration**, pas par e-mail ou SMS.

## Activation par Kevin (avant ouverture des inscriptions)

1. Dans le SQL Editor du **bon projet Supabase**, exécuter une seule fois
   `supabase/inscriptions-catechese.sql`. Le script crée uniquement de nouveaux
   objets, dans une transaction. Il ne modifie ni ne supprime les demandes de
   certificat, messages ou autres données existantes. Ne pas le relancer en
   ajoutant des suppressions si les objets existent déjà : inspecter leur état.
2. Vérifier que le compte secrétariat existant est bien présent dans
   `catechese_admins`. Le script l’ajoute d’après son adresse de connexion actuelle.
   Un compte connecté quelconque n’a **pas** accès aux dossiers des enfants.
   Vérification réservée au SQL Editor :

   ```sql
   select u.email, a.created_at
   from public.catechese_admins a
   join auth.users u on u.id = a.user_id;
   ```

3. Ajouter `SUPABASE_SERVICE_ROLE_KEY` dans les secrets du serveur Vercel
   (Production, et Preview seulement si nécessaire), puis dans `.env.local` pour
   le test local. Utiliser la clé serveur `service_role` du **même projet** ; les
   paramètres `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` restent
   ceux existants. Ne jamais préfixer cette clé serveur par `NEXT_PUBLIC_`, la
   committer ou l’envoyer dans la conversation. La transmettre/configurer via un
   canal sécurisé. `SUPABASE_URL` est un remplacement serveur facultatif, pas un
   nouveau paramètre nécessaire.
4. Intégrer la branche dans la version réellement déployée, puis redéployer Vercel
   pour prendre en compte les secrets. Le routage, les trois endpoints et les
   assets PDF doivent être inclus. `next.config.mjs` trace explicitement le modèle,
   ses fonds rendus et la police, pour qu’ils soient disponibles sur Vercel.
5. Remplacer le mot de passe administrateur actuel, trop simple, par un mot de
   passe fort avant de recevoir les renseignements des enfants. Ne pas publier
   les identifiants de connexion dans GitHub.
6. Exécuter la recette réelle ci-dessous, de préférence sur un projet de test
   distinct. À défaut, une seule inscription clairement identifiée TEST, convenue
   avec le secrétariat ; ne supprimer aucune donnée réelle.

Sans la clé serveur, POST renvoie 503 avec « inscriptions pas encore activées ».
Sans le schéma, l’écriture échoue explicitement ; sans l’autorisation admin,
l’administration renvoie 403. Aucun de ces cas n’affiche une réussite au parent.

## Sécurité et exploitation

- Seul le serveur peut appeler la fonction de création. Les utilisateurs anonymes
  n’ont aucun accès en lecture/écriture directe à la nouvelle table.
- Les administrateurs explicitement autorisés lisent les dossiers ; ils ne peuvent
  modifier que le statut et la date de lecture, ni supprimer ou altérer les réponses.
- Chaque endpoint admin revalide le jeton et l’autorisation. La lecture utilise le
  jeton utilisateur et les politiques RLS, pas la clé privilégiée du serveur.
- Limite atomique de 10 nouvelles demandes par heure et empreinte d’adresse réseau,
  champ anti-robot invisible, origine contrôlée et requêtes de taille limitée.
  Les empreintes sont HMAC, pas des adresses IP en clair. Seuls ces compteurs
  techniques expirent après 48 h ; les inscriptions ne sont jamais supprimées.
- L’origine tient compte de Host et du protocole transmis par l’hébergeur, et pas
  seulement du nom interne de Next. En dehors de Vercel, le reverse proxy doit
  écraser correctement les en-têtes transmis (ne pas exposer directement le serveur).
- Les réponses admin/PDF ne sont pas mises en cache. Aucun lien PDF public.
- Aucun abonnement e-mail externe, captcha payant ou service de stockage supplémentaire
  n’est nécessaire. Surveiller le taux de rejets, le délai de lecture des dossiers et
  la limite anti-spam ; un gros réseau partagé peut atteindre cette limite.
- Les libellés fixes du PDF sont un fond rendu à 200 dpi depuis l’original ; les
  réponses sont du vrai texte Unicode sélectionnable. Cela évite le mélange des
  anciennes indications de saisie avec les réponses lors d’un copier/coller.

## Recette après activation

1. Parent : remplir le formulaire, notamment un parcours de deuxième année,
   choisir les sacrements et soumettre. Vérifier HTTP 201 et référence affichée.
2. Admin : vérifier cette même référence, les réponses complètes et le compteur
   non lu. Ouvrir la fiche ; vérifier que le compteur baisse et reste correct
   après rechargement. Changer le statut et vérifier sa persistance.
3. Télécharger le PDF ; comparer les cases, les dates, les coordonnées et les
   longues remarques avec les réponses enregistrées.
4. Rejouer exactement la même requête avec le même `submission_id` : même référence,
   une seule ligne en base. Rejouer avec des réponses différentes : erreur 409.
5. Sans connexion, refuser liste et PDF. Avec un compte non autorisé, refuser 403.
6. Simuler une panne de configuration dans **le test seulement** : pas de confirmation
   de réussite et réponses conservées. Ne pas casser la production pour ce test.
7. Refaire demandes de certificat (avec/sans date de baptême), contact et intentions.

## Vérifications locales effectuées

- `npm test` : 21 tests réussis, incluant validation, erreurs/non-accusés de réception,
  origine derrière proxy, génération PDF et vraie base PostgreSQL isolée (PGlite).
  Les tests de base exécutent le script SQL, les rôles, les restrictions de colonnes,
  les politiques RLS, la persistance, les doublons et la limitation atomique.
- `npm run build` réussi ; assets du PDF présents dans le manifeste de déploiement.
- Test intégré sur la compilation de production : navigateur > vrai endpoint Next >
  vraie transaction PostgreSQL > API admin > PDF. Le transport Supabase est un
  adaptateur HTTP **local**, pas le service de production. Six contrôles réussis.
- Régression navigateur : 16 contrôles des certificats, contact, intentions et accès
  admin réussis ; écritures Supabase interceptées, aucune demande réelle créée.
- Nouvelle interface : 12 contrôles navigateur réussis (validation, erreurs réseau,
  fausse confirmation, conservation des réponses, même identifiant lors d’une relance,
  soumission unique, mobile, blocage des lectures anonymes et interface admin).
  La connexion du compte admin existant est réelle ; listes, modifications de statut
  et téléchargements de cette suite sont des fixtures locales, pas des dossiers réels.
  L’endpoint local sans clé serveur renvoie effectivement 503 sans fausse réussite.
- PDF court (2 pages) et long (annexe) rendus et inspectés visuellement ; accents,
  date française et fin des longues remarques vérifiés par extraction de texte.

La recette sur Supabase/Vercel réels reste indispensable après activation. Aucun
test local ne prouve à lui seul que les secrets et permissions de production sont
correctement configurés.

Références techniques :
[Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security),
[en-têtes Vercel](https://vercel.com/docs/headers/request-headers).
