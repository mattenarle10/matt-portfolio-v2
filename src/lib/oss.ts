import snapshot from "@/constants/oss.json"

export type Entry = (typeof snapshot.entries)[number]
export const { entries, verified, marka } = snapshot

export function totals(rows: Entry[]) {
  const authored = rows.filter((row) => row.kind === "PR")
  const issues = rows.filter((row) => row.kind === "Issue").length
  return {
    merged: authored.filter((row) => row.status === "merged").length,
    open: authored.filter(
      (row) => row.status === "open" || row.status === "draft"
    ).length,
    repos: new Set(rows.map((row) => row.repo)).size,
    issues,
    discussions: rows.length - authored.length - issues,
  }
}

export const summary = totals(entries)
export const highlights = [
  [
    "aws/aws-cdk-cli",
    2248,
    "Fixed drift detection for stacks in another AWS account.",
  ],
  [
    "aws/cdk-blocks",
    1992,
    "Made FileBucket report failed deletes in a partially successful batch.",
  ],
  [
    "aws/aws-lambda-web-adapter",
    875,
    "Added a Hono example that runs on Lambda from a ZIP file.",
  ],
] as const

export const featured = highlights.map(([repo, number, description]) => {
  const row = entries.find(
    (item) =>
      item.repo === repo &&
      item.number === number &&
      item.kind === "PR" &&
      item.status === "merged"
  )
  if (!row) throw new Error(`Missing merged PR ${repo} #${number}`)
  return { ...row, description }
})
