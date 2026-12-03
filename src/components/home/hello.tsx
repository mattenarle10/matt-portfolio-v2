"use client"
import { motion } from "framer-motion"
import { ArrowUpRight, Heart } from "lucide-react"
import Image from "next/image"
import { TiltCard } from "@/components/ui/tilt-card"

const Hello = () => {
  return (
    <section className="pt-2 pb-6 md:pt-6 md:pb-8">
      <div className="hero-layout flex flex-row gap-6 md:gap-8 items-start">
        {/* Text Content */}
        <div className="min-w-0 flex-1 text-left">
          <h1 className="text-2xl md:text-4xl font-light mb-2 md:mb-4 tracking-tight">
            <span>hello... Matt here!</span>
            <span
              className="hello-cursor text-blue-500 inline-block"
              aria-hidden="true"
            >
              |
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-base text-black dark:text-gray-300 mb-2 md:mb-4 leading-relaxed font-light"
          >
            cloud engineer by day, endurance athlete by night, mba + startup in
            between — also a{" "}
            <a
              href="https://www.instagram.com/heartescaro/"
              className="text-pink-600 hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300 inline-flex items-center gap-0.5 border-b border-transparent hover:border-pink-500 dark:hover:border-pink-400 transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              @heartescaro{" "}
              <Heart className="w-2.5 h-2.5 md:w-3 md:h-3 inline" />
            </a>{" "}
            stan.
          </motion.p>

          <motion.div
            className="hero-links mt-2 md:mt-5 flex flex-wrap gap-x-3 gap-y-2 md:gap-x-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.4 }}
          >
            <a
              href="https://github.com/mattenarle10"
              className="quiet-link font-light text-sm md:text-base"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRight
                size={14}
                className="action-icon-outbound"
                aria-hidden="true"
              />
            </a>
            <a
              href="/resume.pdf"
              className="quiet-link font-light text-sm md:text-base"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <ArrowUpRight
                size={14}
                className="action-icon-outbound"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Square Profile Image */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.05,
            duration: 0.6,
            type: "spring",
            stiffness: 150,
          }}
          className="relative w-24 h-24 md:w-36 md:h-36 flex-shrink-0"
        >
          <TiltCard className="profile-card relative w-full h-full">
            <div className="hidden md:block absolute inset-0 rounded-md md:rounded-lg image-backdrop translate-x-1.5 translate-y-1.5 md:translate-x-2 md:translate-y-2 rotate-[1.5deg] z-0 pointer-events-none select-none outline-none" />
            {/* Foreground image card */}
            <div className="profile-card-front relative z-10 w-full h-full overflow-hidden rounded-md md:rounded-lg border image-border ring-0 outline-none">
              <Image
                src="/about/matt-viet.png"
                alt="Matt"
                fill
                priority
                sizes="(max-width: 768px) 96px, 144px"
                className="object-cover scale-110"
              />
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}

export default Hello
