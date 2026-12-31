"use client"

import { ArrowUpRight, Search } from "lucide-react"
import { useState } from "react"
import type { Entry } from "@/lib/oss"

const limit = 20
const fieldClass =
  "h-11 min-w-0 w-full rounded-lg border border-[var(--control-border)] bg-[var(--background)] px-2 text-sm focus-visible:outline-[var(--accent)]"

export default function History({ entries }: { entries: Entry[] }) {
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [shown, setShown] = useState(limit)
  function update(key: string, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setShown(limit)
  }
  const options = [
    ["group", "All areas", ["AWS", "Independent", "Civic"]],
    [
      "repo",
      "All repositories",
      [...new Set(entries.map((r) => r.repo))].sort(),
    ],
    ["kind", "All types", ["PR", "Issue", "Review", "Comment"]],
    ["status", "All statuses", ["merged", "open", "draft", "closed"]],
    [
      "year",
      "All years",
      [...new Set(entries.map((r) => r.date.slice(0, 4)))].sort().reverse(),
    ],
  ] as const
  const needle = filters.search?.trim().toLowerCase()
  const matches = entries.filter(
    (r) =>
      (!needle ||
        `${r.repo} #${r.number} ${r.title}`.toLowerCase().includes(needle)) &&
      options.every(
        ([key]) =>
          !filters[key] ||
          filters[key] === (key === "year" ? r.date.slice(0, 4) : r[key])
      )
  )
  return (
    <section aria-labelledby="history-title">
      <h2 className="text-lg font-medium" id="history-title">
        Contribution history
      </h2>
      <p className="mt-1 mb-4 text-sm text-[var(--muted)]">
        One entry per public thread outside my account. Open PR totals include
        drafts. For comments and reviews, the status belongs to the original
        thread.
      </p>
      <label className="relative block">
        <Search
          className="absolute top-3 left-3 text-[var(--muted)]"
          size={18}
          aria-hidden="true"
        />
        <input
          type="search"
          className={`${fieldClass} pl-10`}
          placeholder="Search by title, repository or #number"
          aria-label="Search contributions"
          value={filters.search ?? ""}
          onChange={(e) => update("search", e.target.value)}
        />
      </label>
      <div className="mt-2 grid grid-cols-2 sm:grid-cols-[1fr_1.5fr_1fr_1fr_1fr] gap-2">
        {options.map(([key, label, values]) => (
          <select
            key={key}
            aria-label={label}
            value={filters[key] ?? ""}
            onChange={(e) => update(key, e.target.value)}
            className={`${fieldClass} ${key === "repo" ? "col-span-2 sm:col-span-1 row-start-1 sm:row-auto" : ""}`}
          >
            <option value="">{label}</option>
            {values.map((value) => (
              <option key={value} value={value}>
                {key === "status"
                  ? value[0].toUpperCase() + value.slice(1)
                  : value}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className="flex justify-between items-center min-h-12 text-xs">
        <p role="status">
          {matches.length} of {entries.length} threads
        </p>
        {Object.values(filters).some(Boolean) && (
          <button
            className="quiet-link min-h-11"
            onClick={() => {
              setFilters({})
              setShown(limit)
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      <ul className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
        {matches.slice(0, shown).map((row) => (
          <li key={row.url}>
            <a
              href={row.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-3 hover:text-[var(--accent)] [overflow-wrap:anywhere]"
            >
              <span className="flex flex-wrap gap-x-2 gap-y-1 items-baseline text-xs text-[var(--muted)]">
                <span className="font-mono">
                  {row.repo} #{row.number}
                </span>
                <time className="sm:ml-auto">{row.date}</time>
              </span>
              <span className="flex items-start gap-3 my-1.5 text-sm">
                <span className="flex-1">{row.title}</span>
                <ArrowUpRight
                  className="shrink-0"
                  size={15}
                  aria-hidden="true"
                />
              </span>
              <span className="text-xs">
                {row.kind === "PR"
                  ? "My PR"
                  : row.kind === "Issue"
                    ? "My issue"
                    : row.kind}{" "}
                ·{" "}
                <span
                  className={
                    row.status === "merged" ? "text-[var(--accent)]" : ""
                  }
                >
                  {row.status} {row.merged}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {!matches.length && (
        <p className="py-8 text-center text-sm">
          No contributions match these filters.
        </p>
      )}
      {matches.length > shown && (
        <button
          className="quiet-link min-h-12 text-sm"
          onClick={() => setShown(shown + limit)}
        >
          Show {Math.min(limit, matches.length - shown)} more
        </button>
      )}
    </section>
  )
}
