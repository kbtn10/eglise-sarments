import { createBrowserClient } from '@supabase/ssr'

// Client réservé à l'espace admin.
//
// Différence avec `@/lib/supabase` : celui-ci stocke la session dans des
// COOKIES et non dans localStorage. C'est ce qui permet au middleware
// (qui s'exécute côté serveur) de voir la session et de bloquer /admin
// avant même que la page ne soit servie.
//
// Les pages publiques continuent d'utiliser `@/lib/supabase` : elles lisent
// du contenu public en anonyme et n'ont pas besoin de session.
export const supabaseBrowser = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)
