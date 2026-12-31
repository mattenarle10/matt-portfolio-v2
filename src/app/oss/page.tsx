import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import { FeaturedMerges } from "@/components/home/oss-summary"
import { entries, marka, summary, verified } from "@/lib/oss"
import History from "./history"

const description =
  "My merged fixes, pull requests and community reviews across AWS CDK, serverless projects and civic software."
export const metadata: Metadata = {
  title: "Open source",
  description,
  alternates: { canonical: "https://mattenarle.com/oss" },
  openGraph: {
    title: "Open source | Matt Enarle",
    description,
    url: "https://mattenarle.com/oss",
  },
}

export default function OpenSource() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-9 space-y-8">
      <header>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="page-title">Open source</h1>
          <time dateTime={verified} className="text-xs text-[var(--muted)]">
            Verified {verified}
          </time>
        </div>
        <p className="my-4 max-w-xl text-sm leading-relaxed">
          I work on AWS CDK and serverless tools, maintain marka.md and
          contribute to civic software in the Philippines. Here’s what I’ve
          shipped and what’s still in review.
        </p>
        <dl className="grid grid-cols-3 border-y border-[var(--surface-border)] py-4">
          {[
            [summary.merged, "Merged PRs"],
            [summary.open, "Open PRs"],
            [summary.repos, "Repositories"],
          ].map(([count, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1">
              <dt className="text-xs text-[var(--muted)]">{label}</dt>
              <dd className="text-2xl font-medium tabular-nums">{count}</dd>
            </div>
          ))}
        </dl>
      </header>
      <section>
        <h2 className="text-lg font-medium mb-1">Selected AWS merges</h2>
        <FeaturedMerges />
      </section>
      <section className="surface-card p-4">
        <h2 className="font-medium">
          <a
            className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
            href="https://github.com/mattenarle10/markamd"
          >
            I maintain marka.md <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </h2>
        <p className="mt-1 text-sm">
          I triage bugs, review patches and publish builds of my local-first
          Markdown editor.
        </p>
        <a
          className="quiet-link mt-3 inline-block text-sm"
          href="https://github.com/mattenarle10/markamd/releases"
        >
          {marka.releases} releases · {marka.downloads.toLocaleString("en-US")}{" "}
          downloads
        </a>
        {" · "}
        <a
          className="quiet-link text-sm"
          href="https://github.com/mattenarle10/markamd/graphs/contributors"
        >
          Contributors
        </a>
      </section>
      <History entries={entries} />
    </div>
  )
}
