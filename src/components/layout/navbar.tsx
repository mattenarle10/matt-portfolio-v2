"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/ui"
import { useTheme } from "@/context"
import { CommandTrigger } from "./command-menu"
import MobileNav from "./mobile-nav"

const Navbar = () => {
  const { theme } = useTheme()
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/oss", label: "OSS" },
    { href: "/writing", label: "Writing" },
  ]

  return (
    <>
      {/* Mobile Navigation - Hidden on desktop */}
      <div className="md:hidden">
        <MobileNav />
      </div>

      {/* Desktop Navigation - Hidden on mobile */}
      <nav
        aria-label="Main navigation"
        className="hidden md:block w-full z-50 bg-transparent transition-colors duration-300 pt-3 pb-1"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center h-14 w-full">
            {/* Logo - different image based on theme */}
            <div className="flex items-center flex-none">
              <Link
                href="/"
                className="flex items-center min-h-11 w-24"
                aria-label="Home"
              >
                {theme === "dark" ? (
                  <Image
                    src="/2.png"
                    alt="Matt Enarle Logo"
                    height={32}
                    width={96}
                    style={{ height: 32, width: "auto" }}
                    priority
                  />
                ) : (
                  <Image
                    src="/1.png"
                    alt="Matt Enarle Logo"
                    height={32}
                    width={96}
                    style={{ height: 32, width: "auto" }}
                    priority
                  />
                )}
              </Link>
            </div>

            {/* Centered Nav Links with animated underline */}
            <div className="flex justify-center items-center gap-2">
              {navLinks.map(({ href, label }) => {
                const isActive = pathname === href
                return (
                  <div key={href} className="relative">
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="nav-active-surface absolute inset-0 rounded-md"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={`min-h-11 px-3 py-1.5 text-sm font-light inline-flex items-center justify-center relative z-10 transition-colors duration-150 ease-out ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-black dark:text-white hover:text-blue-700 dark:hover:text-blue-300"
                      }`}
                    >
                      {label}
                    </Link>
                  </div>
                )
              })}
            </div>

            {/* Theme Toggle */}
            <div className="flex items-center justify-self-end gap-3">
              <CommandTrigger compact />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
