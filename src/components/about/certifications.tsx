"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import Image from "next/image"
import { TiltCard } from "@/components/ui/tilt-card"
import { certifications } from "@/constants/portfolio"

export default function Certifications() {
  return (
    <section className="mb-10">
      <h2 className="text-base font-medium mb-4 tracking-wide">
        Certifications
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {certifications.map((cert, index) => (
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
