'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion } from 'motion/react'
import { AnimatedThemeToggler } from '@/components/animated-theme-toggler'
import { SearchCommand } from '@/components/search-command'
import { cn } from '@/lib/utils'

function GithubIcon({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

const NAV_ITEMS = [
  { key: 'components', label: 'Components', href: '/components' },
  { key: 'blocks', label: 'Blocks', href: '/blocks' },
  { key: 'docs', label: 'Docs', href: '/docs' },
] as const

const MOBILE_EXTRA_ITEMS = [
  { key: 'comparison', label: 'Comparison', href: '/comparison' },
  { key: 'migration', label: 'Migration', href: '/migration' },
] as const

export function SiteNav() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [hoveredItem, setHoveredItem] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8">
      <div className="bg-background/95 supports-backdrop-filter:bg-background/60 container mx-auto rounded-lg border backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4 sm:h-16 sm:px-6">
          {/* Logo - Left */}
          <Link href="/" className="flex items-center space-x-2" aria-label="wireframe-ui home">
            <Image
              src="/logo.svg"
              alt="wireframe-ui"
              width={48}
              height={48}
              className="h-8 w-8 sm:h-10 sm:w-10 dark:invert"
            />
          </Link>

          {/* Desktop Navigation - Center (absolute centered on lg+, inline flex on md to prevent tablet overlap) */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium transition-colors duration-300 lg:text-base',
                    isActive ? 'text-foreground' : 'text-foreground/60 hover:text-foreground'
                  )}
                  onMouseEnter={() => setHoveredItem(item.key)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <span className="relative z-10">{item.label}</span>
                  {hoveredItem === item.key && (
                    <motion.div
                      layoutId="hover-bg"
                      className="bg-foreground/10 absolute inset-0 rounded-md"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="active-underline"
                      className="bg-foreground absolute right-0 bottom-0 left-0 h-0.5"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {hoveredItem === item.key && !isActive && (
                    <motion.div
                      layoutId="hover-underline"
                      className="bg-foreground absolute right-0 bottom-0 left-0 h-0.5"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Search, GitHub & Theme Toggler - Right */}
          <div className="flex items-center gap-2 lg:gap-3">
            <SearchCommand />
            <a
              href="https://github.com/aguiarsc/wireframe-ui"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="wireframe-ui on GitHub"
              className="text-foreground/60 hover:text-foreground/80 flex h-9 w-9 items-center justify-center rounded-md transition-colors"
            >
              <GithubIcon size={22} className="size-5 md:size-5.5" />
            </a>
            <AnimatedThemeToggler className="text-foreground/60 hover:text-foreground/80 flex h-9 w-9 items-center justify-center rounded-md transition-colors" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="text-foreground/60 hover:text-foreground/80 flex h-9 w-9 items-center justify-center transition-colors md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="bg-background container mx-auto mt-2 rounded-lg border shadow-sm md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 px-4 py-4">
            {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'rounded-md px-3 py-2 text-base font-medium transition-colors',
                    isActive ? 'bg-accent text-foreground' : 'hover:bg-accent'
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
