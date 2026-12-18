"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import Image from "next/image"
import { FadeIn } from "@/components/ui"
import { TiltCard } from "@/components/ui/tilt-card"
import { type MediumPost, useMediumPosts } from "@/hooks"

const RECENT_POST_COUNT = 10

const formatDate = (value: string) => {
  try {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ""
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: value.length === 10 ? "UTC" : undefined,
    }).format(date)
  } catch {
    return ""
  }
}

function PostList({ posts }: { posts: MediumPost[] }) {
  return (
    <ul className="space-y-1">
      {posts.map((post, index) => (
        <motion.li
          key={post.url}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.25) }}
        >
          <TiltCard strength={1}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read ${post.title}`}
              className="icon-feedback interactive-row group flex items-start gap-3 rounded-md px-2 py-3 -mx-2"
            >
              {post.imageUrl && (
                <div className="size-12 md:size-14 shrink-0 overflow-hidden rounded-sm border border-black/[0.08] dark:border-white/[0.10] bg-black/5">
                  <Image
                    src={post.imageUrl}
                    alt=""
                    width={56}
                    height={56}
                    className="size-full object-cover"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-base font-light text-[var(--foreground)] group-hover:underline">
                  {post.title}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {formatDate(post.publishedAt)}
                  {post.source === "builder-center" && " · AWS Builder Center"}
                </p>
                {post.excerpt && (
                  <p className="mt-1 text-base font-light text-black/70 dark:text-white/70 line-clamp-1">
                    {post.excerpt}
                  </p>
                )}
              </div>
              <ArrowUpRight
                size={14}
                className="action-icon-outbound mt-1 text-[var(--muted)]"
                aria-hidden="true"
              />
            </a>
          </TiltCard>
        </motion.li>
      ))}
    </ul>
  )
}

export default function WritingPage() {
  const { posts, isLoading, error } = useMediumPosts()
  const hasPosts = posts.length > 0
  const olderPosts = posts.slice(RECENT_POST_COUNT)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 transition-theme">
      <FadeIn delay={0} y={16} duration={0.5}>
        <header>
          <h1 className="page-title">Writing</h1>
          <p className="page-subtitle mb-6">notes, ideas, and learnings</p>
        </header>
      </FadeIn>

      <FadeIn delay={0.1} y={16} duration={0.5}>
        <section className="surface-card overflow-hidden">
          <div className="p-3 md:p-4">
            {isLoading && (
              <ul className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="h-12 w-12 md:h-14 md:w-14 flex-shrink-0 rounded-sm bg-gray-100 dark:bg-black/80 animate-pulse" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-4 bg-gray-100 dark:bg-black/80 rounded-sm w-5/6 animate-pulse" />
                      <div className="h-3 bg-gray-100 dark:bg-black/80 rounded-sm w-2/6 animate-pulse" />
                      <div className="h-3 bg-gray-100 dark:bg-black/80 rounded-sm w-4/6 animate-pulse" />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {error && !isLoading && (
              <p className="text-sm text-[var(--muted)] font-light">
                Couldn&apos;t load posts right now.
              </p>
            )}

            {!isLoading && !error && hasPosts && (
              <>
                <PostList posts={posts.slice(0, RECENT_POST_COUNT)} />
                {olderPosts.length > 0 && (
                  <details className="group/older mt-2 border-t border-[var(--surface-border)]">
                    <summary className="quiet-link flex w-full cursor-pointer list-none justify-center px-2 text-sm [&::-webkit-details-marker]:hidden">
                      <span className="group-open/older:hidden">
                        Show older posts ({olderPosts.length})
                      </span>
                      <span className="hidden group-open/older:inline">
                        Hide older posts
                      </span>
                      <ChevronDown
                        size={14}
                        className="group-open/older:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <PostList posts={olderPosts} />
                  </details>
                )}
              </>
            )}

            {!isLoading && !error && !hasPosts && (
              <p className="text-sm text-[var(--muted)] font-light">
                No posts found.
              </p>
            )}
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={0.2} y={16} duration={0.5}>
        <div className="writing-links mt-4 md:mt-6 flex flex-wrap justify-end gap-4">
          <a
            href="https://builder.aws.com/community/@mattenarle"
            target="_blank"
            rel="noopener noreferrer"
            className="quiet-link text-xs"
          >
            More on Builder Center
            <ArrowUpRight
              size={12}
              className="action-icon-outbound"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://medium.com/@mattenarle"
            target="_blank"
            rel="noopener noreferrer"
            className="quiet-link text-xs"
          >
            More on Medium
            <ArrowUpRight
              size={12}
              className="action-icon-outbound"
              aria-hidden="true"
            />
          </a>
        </div>
      </FadeIn>
    </div>
  )
}
