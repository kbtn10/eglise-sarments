import { ArrowRight, CalendarDays } from "lucide-react"
import Link from "next/link"
import { articlePath } from "@/lib/publications.mjs"

export default function Announcement({ post, className }) {
  if (!post) return null

  return (
    <div className={className}>
      <Link
        href={articlePath(post)}
        className="group flex items-center gap-3 rounded-2xl border border-church-100 bg-church-50 px-4 py-4 text-church-900 shadow-sm transition-colors hover:bg-church-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-church-700 sm:gap-4 sm:px-6"
      >
        <span className="shrink-0 rounded-xl bg-white p-2.5 text-church-700">
          <CalendarDays aria-hidden="true" className="size-5" />
        </span>
        <span className="min-w-0 flex-1 wrap-anywhere">
          <span className="block font-serif text-lg font-bold sm:text-xl">{post.title}</span>
          <span className="block text-sm text-church-700">{post.excerpt}</span>
        </span>
        <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
      </Link>
    </div>
  )
}
