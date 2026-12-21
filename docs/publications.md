# Actualités et agenda

## Mise en route (une seule fois)

Prérequis : règles de sécurité par ligne (RLS) actives sur `news` et `events`. Le script s'arrête si ce n'est pas le cas. Il ajoute un filtre pour les visiteurs non connectés sans accorder de droits. La règle existante « Admin full access » vise tous les comptes authentifiés : vérifier que les comptes et les inscriptions sont réservés aux personnes habilitées avant d'utiliser les brouillons.

1. Déployer la branche fusionnée sur le site public. Attendre la fin du déploiement.
2. Exécuter tout `supabase/publications.sql` dans le SQL Editor du projet Supabase. Résultat attendu : `pages_speciales = 4`. Pas de tâche planifiée à créer.
3. Recharger le dashboard et vérifier un brouillon non confidentiel dans Actualités. En navigation privée, ni sa fiche ni son titre ne doivent apparaître. Vérifier également l'Agenda.

Les anciennes données ne sont pas supprimées. Les annonces existantes n'ont pas de fin imposée, sauf le bandeau de Noël (1er janvier 2027 inclus). Relire les anciennes annonces ponctuelles et les archiver au besoin. Les quatre pages spéciales gardent leurs liens et leurs documents. Leur titre, résumé, vignette, introduction et visibilité sont gérés ici ; leurs blocs PDF et vidéo restent dans le code.

## Depuis le dashboard

Dans Actualités ou Agenda, ouvrir la fiche, remplir les champs et cliquer sur **Prévisualiser** pour vérifier le texte sans l'enregistrer. L'aperçu ne reproduit pas les intégrations spéciales. Pour garder la fiche hors ligne, cocher **Garder en brouillon** puis enregistrer. Décocher et enregistrer pour la publier ou la programmer.

- Dates à l'heure de Bruxelles, fin incluse. Le site recalcule à chaque chargement. Sans date de début, la fiche est visible immédiatement, sauf brouillon.
- Actualités : pas d'expiration par défaut. « À la une » donne la priorité à la carte principale. Le bandeau exceptionnel nécessite une fin. En cas de chevauchement, le plus récemment publié passe en premier. Le bandeau affiché n'est pas répété dans les trois cartes.
- Agenda : la première date est obligatoire. Sans autre date, l'événement dure une journée. Le lendemain du dernier jour, il passe dans les événements passés.
- **Archiver** retire de la sélection courante sans effacer. Les archives restent publiques, liens compris. Pour rendre une fiche non publique, utiliser le brouillon. **Republier** une actualité la remet en ligne aujourd'hui, sans échéance, en visibilité normale. Pour un événement passé, changer ses dates, puis lever l'archivage manuel si nécessaire.
- Les images du stockage public ne sont pas confidentielles, même en brouillon. Les règles de lecture des visiteurs anonymes masquent les fiches non publiées ; les accès des comptes connectés dépendent des politiques d'administration existantes.

## Depuis Codex

Utiliser la même fiche Supabase que le dashboard. Vérifier les doublons avant toute création ; pour modifier une fiche, reprendre son `id`. Préparer un fichier JSON **hors du dépôt**, par exemple :

```json
{
  "kind": "news", "title": "Rencontre de printemps", "category": "Vie de l’Unité",
  "excerpt": "Une soirée ouverte à tous.", "content": "Bienvenue à toutes et tous !",
  "prominence": "normal", "publish_on": "2027-03-01", "expires_on": "2027-03-15",
  "is_draft": true
}
```

```json
{
  "kind": "event", "title": "Rencontre", "category": "Communauté",
  "location": "Salle paroissiale, 18 h", "event_date": "2027-03-15",
  "event_end": "2027-03-16", "description": "Entrée libre.", "is_draft": true
}
```

Depuis la racine du projet, commencer par la simulation. Une modification nécessite aussi l'accès serveur en lecture. Garder la clé serveur uniquement dans l'environnement local privé (`SUPABASE_SERVICE_ROLE_KEY`, avec `SUPABASE_URL` ou `NEXT_PUBLIC_SUPABASE_URL`). Ne jamais la publier ni la transmettre dans un message.

```powershell
node --env-file=.env.local scripts/publish.mjs ../publication.json
node --env-file=.env.local scripts/publish.mjs ../publication.json --apply
```

La création est en brouillon par défaut. Pour rendre une fiche publiable : `{"kind":"news","id":"IDENTIFIANT","is_draft":false}`. Options : `prominence` vaut `normal`, `featured` ou `banner` ; `image_url` accepte HTTPS ou un chemin du site. Passer une date facultative à `null` pour la retirer. Pour archiver ou republier : `{"kind":"news","id":"IDENTIFIANT","action":"archive"}` ou `"action":"republish"`.

Après un enregistrement, conserver l'identifiant et contrôler le résultat dans le dashboard et sur le site. Relancer une création sans identifiant créerait une seconde fiche. Aucun déploiement n'est nécessaire pour les changements de contenu ordinaires.
