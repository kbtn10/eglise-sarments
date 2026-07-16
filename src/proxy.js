import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

// Garde serveur de l'espace admin.
// (Next.js 16 a renommé la convention "middleware" en "proxy".)
//
// Avant, /admin/dashboard n'était protégé que par un useEffect côté client :
// la page était servie à tout le monde, puis redirigeait dans le navigateur.
// Ici la redirection a lieu AVANT que la page ne parte, et ne dépend pas du JS.
//
// Ceci reste une 2e couche : la vraie protection des données est assurée par
// les policies RLS côté Supabase.
export async function proxy(request) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // getUser() revalide le jeton auprès de Supabase : contrairement à
  // getSession(), un cookie forgé ne peut pas le tromper.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  if (!user && pathname !== '/admin/login') {
    const url = request.nextUrl.clone()
    url.pathname = '/admin/login'
    return NextResponse.redirect(url)
  }

  return response
}

export const config = {
  matcher: ['/admin/:path*'],
}
