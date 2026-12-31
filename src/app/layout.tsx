import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"
import { ChatProvider } from "@/components/chat/chat-provider"
import { CommandMenuProvider } from "@/components/layout/command-menu"
import Footer from "@/components/layout/footer"
import Navbar from "@/components/layout/navbar"
import { MotionProvider } from "@/components/ui/motion-provider"
import { ViewportObserver } from "@/components/ui/viewport-observer"
import { ThemeProvider as ClientThemeProvider } from "@/context/theme"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

const themeScript = `
(() => {
  try {
    const storedTheme = localStorage.getItem("theme")
    const cookieTheme = document.cookie.match(/(?:^|; )theme=(light|dark)/)?.[1]
    const theme = storedTheme || cookieTheme || "dark"
    document.documentElement.classList.toggle("dark", theme !== "light")
  } catch {}
})()
`

export const metadata: Metadata = {
  metadataBase: new URL("https://mattenarle.com"),
  title: {
    default: "Matt Enarle",
    template: "%s | Matt Enarle",
  },
  description:
    "Cloud and software engineer who loves building apps. MBA student at the University of St. La Salle working on a startup. Passionate endurance athlete.",
  applicationName: "Matt Enarle",
  alternates: {
    canonical: "https://mattenarle.com",
  },
  verification: {
    google: "googlefde13a6e8c7fdcf6",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        url: "/icon-dark-192.png",
        sizes: "192x192",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon-dark-512.png",
        sizes: "512x512",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      {
        url: "/apple-icon-dark.png",
        sizes: "180x180",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  openGraph: {
    title: "Matt Enarle",
    description:
      "Cloud and software engineer who loves building apps. MBA student at the University of St. La Salle working on a startup. Passionate endurance athlete.",
    url: "https://mattenarle.com",
    siteName: "Matt Enarle",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "https://mattenarle.com/twitter-img.png",
        alt: "Matt Enarle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matt Enarle",
    description:
      "Cloud and software engineer who loves building apps. MBA student at the University of St. La Salle working on a startup. Passionate endurance athlete.",
    creator: "@yourtwitterhandle",
    images: ["https://mattenarle.com/twitter-img.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Matt Enarle",
    "Matthew Enarle",
    "Cloud Engineer",
    "Software Engineer",
    "Endurance Athlete",
    "eCloudvalley",
    "Portfolio",
    "Projects",
    "MBA student",
    "Startup",
  ],
  authors: [{ name: "Matt Enarle", url: "https://mattenarle.com" }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} site-shell antialiased bg-white dark:bg-[#0a0a0a] text-gray-900 dark:text-gray-100 min-h-screen flex flex-col transition-colors duration-200`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ClientThemeProvider>
          <MotionProvider>
            <ViewportObserver />
            <ChatProvider>
              <CommandMenuProvider>
                <Navbar />
                <main
                  id="main-content"
                  tabIndex={-1}
                  className="min-w-0 flex-grow min-h-[60svh]"
                >
                  {children}
                </main>
                <Footer />
                <Analytics />
              </CommandMenuProvider>
            </ChatProvider>
          </MotionProvider>
          {/* JSON-LD: Person */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Matt Enarle",
                url: "https://mattenarle.com",
                jobTitle: "Cloud Engineer",
                image: "https://mattenarle.com/about/matt-grad.png",
                sameAs: [
                  "https://github.com/mattenarle",
                  "https://www.linkedin.com/in/mattenarle",
                ],
                description:
                  "Cloud Engineer and endurance athlete. Projects, resume, and contact.",
              }),
            }}
          />
          {/* JSON-LD: WebSite */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Matt Enarle",
                alternateName: "mattenarle.com",
                url: "https://mattenarle.com",
              }),
            }}
          />
          {/* JSON-LD: ItemList for main navigation (helps sitelinks) */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ItemList",
                itemListElement: [
                  {
                    "@type": "SiteNavigationElement",
                    position: 1,
                    name: "Home",
                    description:
                      "Cloud engineer by day, endurance athlete by night",
                    url: "https://mattenarle.com/",
                  },
                  {
                    "@type": "SiteNavigationElement",
                    position: 2,
                    name: "About",
                    description: "Experience, education, and hobbies",
                    url: "https://mattenarle.com/about",
                  },
                  {
                    "@type": "SiteNavigationElement",
                    position: 3,
                    name: "Projects",
                    description:
                      "Cloud infrastructure and software engineering projects",
                    url: "https://mattenarle.com/projects",
                  },
                  {
                    "@type": "SiteNavigationElement",
                    position: 4,
                    name: "Open source",
                    description: "AWS contributions and community reviews",
                    url: "https://mattenarle.com/oss",
                  },
                  {
                    "@type": "SiteNavigationElement",
                    position: 5,
                    name: "Writing",
                    description: "Articles, notes, and learnings",
                    url: "https://mattenarle.com/writing",
                  },
                ],
              }),
            }}
          />
        </ClientThemeProvider>
      </body>
    </html>
  )
}
