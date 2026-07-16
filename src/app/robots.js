import { baseUrl } from "./sitemap"

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // L'espace secrétariat n'a rien à faire dans un index de recherche.
      disallow: ["/admin/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
