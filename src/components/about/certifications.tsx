"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { TiltCard } from "@/components/ui/tilt-card"
import { certifications } from "@/constants/portfolio"

const certificationFilters = [
  { label: "All", issuer: null },
  { label: "GitLab", issuer: "GitLab" },
  { label: "AWS", issuer: "Amazon Web Services" },
] as const

export default function Certifications() {
  const [issuer, setIssuer] =
    useState<(typeof certificationFilters)[number]["issuer"]>(null)
  const visibleCertifications = issuer
    ? certifications.filter((cert) => cert.issuer === issuer)
    : certifications

  return (
    <section className="mb-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="text-base font-medium tracking-wide">Certifications</h2>
        <fieldset className="flex min-w-0 gap-1 rounded-lg border border-[var(--surface-border)] bg-[var(--surface)] p-1">
          <legend className="sr-only">Filter certifications</legend>
          {certificationFilters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={issuer === filter.issuer}
              aria-controls="certification-cards"
              onClick={() => setIssuer(filter.issuer)}
              className="min-h-11 min-w-11 rounded-md px-3 text-xs font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)] aria-pressed:bg-[var(--surface-hover)] aria-pressed:text-[var(--foreground)]"
            >
              {filter.label}
            </button>
          ))}
        </fieldset>
      </div>
      <div
        id="certification-cards"
        className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4"
      >
        {visibleCertifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TiltCard className="surface-card about-card grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4">
              <div className="relative size-12 md:size-14">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(min-width: 768px) 56px, 48px"
                  className="object-contain"
                />
              </div>
              <div className="min-w-0 font-light">
                <h3 className="text-sm tracking-tight">{cert.title}</h3>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  {cert.issuer}
                </p>
                {cert.period && (
                  <p className="text-xs text-[var(--muted)] mt-1">
                    {cert.period}
                  </p>
                )}
              </div>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button card-open-link"
                title="View Certification"
                aria-label={`View ${cert.title} on Credly`}
              >
                <ExternalLink
                  size={14}
                  className="action-icon-outbound"
                  aria-hidden="true"
                />
              </a>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
