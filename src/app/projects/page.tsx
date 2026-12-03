"use client"

import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub"
import { faProductHunt } from "@fortawesome/free-brands-svg-icons/faProductHunt"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { motion } from "framer-motion"
import { BookOpen, CirclePlay, FileText, Smartphone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ProjectStatsRow } from "@/components/projects"
import { TiltCard } from "@/components/ui/tilt-card"
import { projectData } from "@/constants"
import type { Project } from "@/schemas"

function getDemoLabel(href: string) {
  try {
    const { hostname } = new URL(href)
    if (
      hostname.includes("sites.google.com") ||
      hostname.includes("amplifyapp.com") ||
      hostname.includes("getpilly.app")
    )
      return "Open site"
  } catch {
    return "Open demo"
  }
  return "Open demo"
}

function ProjectActions({ project }: { project: Project }) {
  const repositories = Array.isArray(project.github)
    ? project.github
    : project.github
      ? [project.github]
      : []

  const actions = [
    ...repositories.map((href, index) => ({
      href,
      title: Array.isArray(project.github)
        ? `GitHub repository ${index + 1}`
        : "GitHub repository",
      icon: <FontAwesomeIcon icon={faGithub} className="size-3.5" />,
    })),
    {
      href: project.demo,
      title: project.demo ? getDemoLabel(project.demo) : "Open demo",
      icon: <CirclePlay size={14} />,
    },
    {
      href: project.pdf,
      title: "PDF document",
      icon: <FileText size={14} />,
    },
    {
      href: project.manual,
      title: "Manual",
      icon: <BookOpen size={14} />,
    },
    {
      href: project.producthunt,
      title: "Product Hunt",
      icon: <FontAwesomeIcon icon={faProductHunt} className="size-3.5" />,
    },
    {
      href: project.appstore,
      title: "App Store",
      icon: <Smartphone size={14} />,
    },
  ]

  if (!actions.some(({ href }) => href)) return null

  return (
    <div className="flex flex-wrap gap-1 md:max-w-72 md:justify-end">
      {actions.map(({ href, title, icon }) =>
        href ? (
          <Link
            key={title}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-feedback project-action"
            aria-label={`${project.title}: ${title}`}
            title={title}
          >
            {icon}
          </Link>
        ) : null
      )}
    </div>
  )
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false)

  const sortedProjects = [...projectData].sort((a, b) => {
    const yearA = parseInt(a.date.match(/\d{4}/)![0], 10)
    const yearB = parseInt(b.date.match(/\d{4}/)![0], 10)
    return yearB - yearA
  })

  const displayedProjects = showAll
    ? sortedProjects
    : sortedProjects.slice(0, 5)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="page-title">Projects</h1>
      <p className="page-subtitle mb-6">things I&apos;ve built</p>

      <div className="space-y-4">
        {displayedProjects.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.05, 0.2) }}
            id={project.slug}
            className="scroll-mt-6"
          >
            <TiltCard className="surface-card project-card group">
              <div className="project-content flex flex-col gap-3 md:flex-row md:gap-4">
                <div className="relative w-full h-40 md:w-24 md:h-24 flex-shrink-0 overflow-hidden rounded-sm border border-black/[0.08] dark:border-black/[0.25]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="project-image object-contain md:object-cover"
                    sizes="(min-width: 768px) 96px, 100vw"
                  />
                </div>
                <div className="min-w-0 w-full md:flex-1">
                  <div className="grid items-center gap-x-3 gap-y-1 md:grid-cols-[minmax(0,1fr)_auto]">
                    <div className="min-w-0">
                      <h2 className="text-sm font-medium tracking-tight">
                        {project.title}
                      </h2>
                      <span className="text-xs text-[var(--muted)]">
                        {project.date}
                      </span>
                    </div>
                    <ProjectActions project={project} />
                  </div>
                  <p className="text-sm mt-2 opacity-80 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="text-xs px-1.5 py-0.5 rounded-full ring-0 outline-none transition-colors border border-black/[0.12] dark:border-black/[0.36] group-hover:border-black/[0.20] dark:group-hover:border-black/[0.44] dark:bg-white/[0.04] dark:hover:bg-white/[0.07] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Live + static project stats (★ stars, ⑂ forks, custom) */}
                  <ProjectStatsRow project={project} />
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {projectData.length > 5 && (
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="quick-action"
            aria-expanded={showAll}
          >
            {showAll ? "See Less" : "See More"}
          </button>
        </div>
      )}
    </div>
  )
}
