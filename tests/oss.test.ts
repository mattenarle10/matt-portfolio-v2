import { expect, test } from "bun:test"
import sitemap from "../src/app/sitemap"
import { getPortfolioContext } from "../src/constants/chat-context"
import { entries, featured, summary, totals, verified } from "../src/lib/oss"

test("public history has one entry per thread and links to the contributor's evidence", () => {
  const seen = new Set<string>()
  for (const row of entries) {
    const [url, fragment] = row.url.split("#")
    expect(url).toBe(
      `https://github.com/${row.repo}/${row.kind === "Issue" || (row.kind === "Comment" && url.includes("/issues/")) ? "issues" : "pull"}/${row.number}`
    )
    expect(row.repo).not.toMatch(/^(mattenarle10|cict-ccs221|Yebione)\//i)
    expect(seen.has(url)).toBe(false)
    seen.add(url)
    if (row.kind === "Review")
      expect(fragment).toMatch(/^pullrequestreview-\d+$/)
    else if (row.kind === "Comment")
      expect(fragment).toMatch(/^issuecomment-\d+$/)
    else expect(fragment).toBeUndefined()
    expect(Boolean(row.merged)).toBe(row.status === "merged")
    expect(row.date <= verified).toBe(true)
    expect(row.title).not.toMatch(/\b\d{12}\b|@\w+\.|\/Users\/|arn:aws:|ghp_/i)
  }
})

test("drafts count as open and comments on merged PRs do not count as merges", () => {
  const item = entries[0]
  const rows = ["merged", "open", "draft", "closed"].map((status) => ({
    ...item,
    kind: "PR",
    status,
  }))
  expect(
    totals([...rows, { ...item, kind: "Comment", status: "merged" }])
  ).toMatchObject({ merged: 1, open: 2, discussions: 1 })
})

test("the page, navigation metadata and chat share a verified summary", () => {
  expect(sitemap().some((row) => row.url.endsWith("/oss"))).toBe(true)
  expect(JSON.parse(getPortfolioContext()).openSource).toMatchObject({
    ...summary,
    verified,
  })
  expect(featured).toHaveLength(3)
  expect(
    featured.every((row) => row.kind === "PR" && row.status === "merged")
  ).toBe(true)
})
