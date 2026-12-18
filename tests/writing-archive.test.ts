import { expect, spyOn, test } from "bun:test"
import { fetchBuilderCenterPosts } from "../src/lib/builder-center"
import { mergeMediumArchive } from "../src/lib/medium"

test("Medium archive preserves older posts and covers across feed updates", () => {
  const partTwo = {
    title: "Getting Started with Rust on AWS Lambda (Part 2)",
    url: "https://medium.com/towards-aws/rust-lambda-part-2-8b60dc0edac1?source=rss",
    publishedAt: "2025-11-21T03:09:27Z",
    excerpt: "Build a Rust HTTP microservice on AWS.",
    imageUrl: null,
  }
  const posts = mergeMediumArchive([partTwo])
  const partTwoPosts = posts.filter((post) => post.url.includes("8b60dc0edac1"))

  expect(partTwoPosts).toHaveLength(1)
  expect(partTwoPosts[0]).toMatchObject({
    ...partTwo,
    imageUrl: expect.stringContaining("DHJ41llg-7mp8a2fSsBVag.png"),
  })
  expect(posts.at(-2)).toMatchObject({
    url: expect.stringContaining("0ced74a9d4fd"),
    imageUrl: expect.stringContaining("IzPmakQ229ruvUSAA-YJVg.png"),
  })
  expect(posts.at(-1)).toMatchObject({
    url: expect.stringContaining("b42e3d62fff1"),
    imageUrl: expect.stringContaining("SUhmvj1Qisk__Hpv6rqlMA.png"),
  })
})

test("Builder Center keeps public articles past the ten-post limit", async () => {
  const articles = Array.from({ length: 12 }, (_, index) => ({
    title: `Post ${index + 1}`,
    uri: `/content/post-${index + 1}`,
    status: "LIVE",
    createdAt: Date.UTC(2026, 0, index + 1),
  }))
  const fetchMock = spyOn(globalThis, "fetch").mockResolvedValueOnce(
    Response.json({ articles })
  )
  try {
    const posts = await fetchBuilderCenterPosts()
    expect(posts).toHaveLength(12)
    expect(posts[0].title).toBe("Post 12")
    expect(posts.at(-1)?.title).toBe("Post 1")
  } finally {
    fetchMock.mockRestore()
  }
})
