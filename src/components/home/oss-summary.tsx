import { ArrowUpRight, GitMerge } from "lucide-react"
import Link from "next/link"
import { featured, summary, verified } from "@/lib/oss"

export function FeaturedMerges() {
  return (
    <ul className="divide-y divide-[var(--surface-border)]">
      {featured.map((row) => (
        <li key={row.url}>
          <a
            href={row.url}
            className="group flex gap-3 py-3 items-start hover:text-[var(--accent)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitMerge
              className="mt-0.5 shrink-0 text-[var(--accent)]"
              size={16}
              aria-hidden="true"
            />
            <div className="flex-1">
              <div className="font-mono text-xs">
                {row.repo} #{row.number}
              </div>
              <p className="mt-1 text-sm leading-snug">{row.description}</p>
            </div>
            <ArrowUpRight
              size={15}
              className="shrink-0 text-[var(--muted)] group-hover:text-[var(--accent)]"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function OssSummary() {
  return (
    <section aria-labelledby="oss-title">
      <div className="home-section-header">
        <h2 id="oss-title" className="text-base md:text-lg font-light">
          Open source
        </h2>
        <Link href="/oss" className="quiet-link text-xs">
          View all contributions →
        </Link>
      </div>
      <div className="surface-card px-4 py-1">
        <p className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--surface-border)] py-3 text-xs">
          <span>
            <strong>{summary.merged}</strong> merged PRs ·{" "}
            <strong>{summary.open}</strong> open ·{" "}
            <strong>{summary.repos}</strong> repos
          </span>
          <time className="text-[var(--muted)]" dateTime={verified}>
            As of {verified}
          </time>
        </p>
        <FeaturedMerges />
      </div>
    </section>
  )
}
