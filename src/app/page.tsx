import GitHubActivity from "@/components/home/github-activity"
import Hello from "@/components/home/hello"
import RecentMediumPosts from "@/components/home/medium"
import OssSummary from "@/components/home/oss-summary"
import { QuickActions } from "@/components/home/quick-actions"
import Socials from "@/components/home/socials"
import { FadeIn } from "@/components/ui"

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8 transition-theme">
      {/* Hero Section */}
      <Hello />
      <QuickActions />

      <div className="mt-6 flex flex-col gap-6 md:mt-7 md:gap-7">
        <FadeIn delay={0.1} y={12} duration={0.4}>
          <GitHubActivity />
        </FadeIn>

        <FadeIn delay={0.15} y={12} duration={0.4}>
          <OssSummary />
        </FadeIn>
        <FadeIn delay={0.18}>
          <RecentMediumPosts />
        </FadeIn>

        <FadeIn delay={0.2} y={12} duration={0.4}>
          <Socials />
        </FadeIn>
      </div>
    </div>
  )
}
