import { mediumArchive } from "@/constants/medium-archive"

const MEDIUM_FEED_URL = "https://medium.com/feed/@mattenarle"

export type MediumPost = {
  title: string
  url: string
  publishedAt: string
  excerpt: string | null
  imageUrl: string | null
}

function extractTag(content: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "i")
  const match = content.match(regex)
  if (!match || match.length < 2) return null
  return match[1].trim()
}

function stripCdata(value: string | null): string {
  if (!value) return ""
  return value.replace("<![CDATA[", "").replace("]]>", "").trim()
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function extractImageUrl(itemXml: string, htmlSource: string): string | null {
  const mediaMatch = itemXml.match(
    /<media:(?:thumbnail|content)[^>]*url="([^"]+)"[^>]*>/i
  )
  if (mediaMatch?.[1]) {
    return mediaMatch[1]
  }

  const imgMatch = htmlSource.match(/<img[^>]*src="([^"]+)"[^>]*>/i)
  if (imgMatch?.[1]) {
    return imgMatch[1]
  }

  const dataSrcMatch = htmlSource.match(/<img[^>]*data-src="([^"]+)"[^>]*>/i)
  if (dataSrcMatch?.[1]) {
    return dataSrcMatch[1]
  }

  return null
}

function parseMediumFeed(xml: string): MediumPost[] {
  const segments = xml.split("<item>").slice(1)
  const posts: MediumPost[] = segments.map((segment) => {
    const item = segment.split("</item>")[0]

    const rawTitle = extractTag(item, "title")
    const rawLink = extractTag(item, "link")
    const rawPubDate = extractTag(item, "pubDate")
    const rawDescription = extractTag(item, "description")
    const rawContent = extractTag(item, "content:encoded")

    const title = stripCdata(rawTitle)
    const url = stripCdata(rawLink)
    const publishedAt = stripCdata(rawPubDate)

    const contentForExcerptSource = stripCdata(
      rawDescription || rawContent || ""
    )
    const cleanedDescription = stripHtml(contentForExcerptSource)
    const excerpt = cleanedDescription ? cleanedDescription.slice(0, 200) : null

    const htmlForImage = stripCdata(rawContent || rawDescription || "")
    const imageUrl = extractImageUrl(item, htmlForImage)

    return {
      title,
      url,
      publishedAt,
      excerpt,
      imageUrl,
    }
  })

  const validPosts = posts.filter((post) => post.title && post.url)

  validPosts.sort((a, b) => {
    const aTime = new Date(a.publishedAt).getTime()
    const bTime = new Date(b.publishedAt).getTime()
    return bTime - aTime
  })

  return validPosts.slice(0, 10)
}

export async function fetchMediumPosts(signal?: AbortSignal) {
  const response = await fetch(MEDIUM_FEED_URL, {
    next: { revalidate: 1800 },
    signal,
  })
  if (!response.ok) throw new Error("Medium feed unavailable")
  return parseMediumFeed(await response.text())
}

function storyKey(url: string) {
  const canonical = url.split(/[?#]/, 1)[0]
  return canonical.match(/[-/]([a-f\d]{12})$/i)?.[1] ?? canonical
}

export function mergeMediumArchive(recentPosts: MediumPost[]): MediumPost[] {
  const posts = new Map<string, MediumPost>()
  for (const post of mediumArchive) {
    posts.set(storyKey(post.url), { ...post, excerpt: null })
  }
  for (const post of recentPosts) {
    const key = storyKey(post.url)
    posts.set(key, {
      ...post,
      imageUrl: post.imageUrl ?? posts.get(key)?.imageUrl ?? null,
    })
  }
  return Array.from(posts.values()).sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  )
}
