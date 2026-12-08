"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { scrollToSection } from "@/lib/scroll-to-section"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { sendGAEvent } from "@next/third-parties/google"

type ActiveNav = "Home" | "About" | "Services" | "Projects" | "Contact"

const sectionToNav: Record<string, ActiveNav> = {
  about: "About",
  services: "Services",
  "featured-work": "Projects",
  contact: "Contact",
}

function getRouteActiveNav(pathname: string): ActiveNav {
  if (pathname === "/about") {
    return "About"
  }

  if (pathname.startsWith("/services")) {
    return "Services"
  }

  if (pathname.startsWith("/projects")) {
    return "Projects"
  }

  return "Home"
}

export function Navbar({ contactHref = "/#contact" }: { contactHref?: string }) {
  const pathname = usePathname()
  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: contactHref },
  ]

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState<ActiveNav>("Home")
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const displayedActiveNav =
    pathname === "/" ? activeNav : getRouteActiveNav(pathname)

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href === contactHref) {
      sendGAEvent("event", "contact_cta_click", {
        cta_location: "navbar",
      })
    }

    if (
      href === "/" &&
      pathname === "/" &&
      !new URLSearchParams(window.location.search).has("service")
    ) {
      event.preventDefault()

      setActiveNav("Home")
      setMenuOpen(false)

      window.scrollTo({ top: 0 })

      return
    }

    if (!href.startsWith("/#") || pathname !== "/") {
      return
    }

    event.preventDefault()

    const sectionId = href.slice(2)
    setActiveNav(sectionToNav[sectionId] ?? "Home")
    scrollToSection(sectionId)
    setMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    if (pathname !== "/") {
      return
    }

    const sectionIds = ["about", "services", "featured-work", "contact"]

    const updateActiveSection = () => {
      if (window.scrollY < 120) {
        setActiveNav("Home")
        return
      }

      const scrollPosition = window.scrollY + 140
      let currentSection: ActiveNav = "Home"

      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId)

        if (section && section.offsetTop <= scrollPosition) {
          currentSection = sectionToNav[sectionId]
        }
      }

      setActiveNav(currentSection)
    }

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    })

    return () => {
      window.removeEventListener("scroll", updateActiveSection)
    }
  }, [pathname])

  useEffect(() => {
    const menuButton = menuButtonRef.current
    if (!menuOpen || !menuButton) return

    const observer = new ResizeObserver(() => {
      if (!menuButton.getClientRects().length) setMenuOpen(false)
    })
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    observer.observe(menuButton)

    return () => {
      observer.disconnect()
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target

      if (!(target instanceof Node)) return

      const clickedInsideMenu = menuRef.current?.contains(target)
      const clickedMenuButton = menuButtonRef.current?.contains(target)

      if (!clickedInsideMenu && !clickedMenuButton) {
        setMenuOpen(false)
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick)

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick)
    }
  }, [menuOpen])
 
  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [menuOpen])  

  return (
    <header
      className={cn(
        "@container/nav fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl shadow-[0_1px_0_0_var(--border)]"
          : "bg-transparent",
      )}
    >
      <nav
        className="site-container mx-auto flex h-18 w-full max-w-(--container-max) items-center justify-between px-(--page-padding)"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className={cn(
            "rounded-md text-base font-semibold tracking-tight transition-colors duration-200",
            displayedActiveNav === "Home"
              ? "text-primary"
              : "hover:text-primary",
          )}
          onClick={(event) => handleSectionClick(event, "/")}
          aria-current={displayedActiveNav === "Home" ? "location" : undefined}
        >
          Abdul Rehman
        </Link>
        <div className="flex items-center gap-2 md:gap-1">
          {navItems.map((item) => {
            const isActive = displayedActiveNav === item.label
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(event) => handleSectionClick(event, item.href)}
                className={cn(
                  "hidden rounded-md px-3 py-2 text-sm transition-colors duration-200 md:@min-[36rem]/nav:block",
                  isActive
                    ? "bg-primary/5 text-primary"
                    : "text-muted-foreground hover:bg-primary/5 hover:text-foreground",
                )}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </Link>
            )
          })}
          <ThemeToggle />
          <Button
            ref={menuButtonRef}
            className="md:@min-[36rem]/nav:hidden"
            variant="ghost"
            size="icon"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      <div
        ref={menuRef}
        id="mobile-navigation"
        className={cn(
          "absolute right-5 top-full z-50 mt-2 max-h-[calc(100dvh-100%-1rem-env(safe-area-inset-bottom))] w-72 max-w-[calc(100vw-2.5rem)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-background/95 shadow-lg backdrop-blur-xl md:right-8 md:@min-[36rem]/nav:hidden",
          menuOpen ? "block" : "hidden",
        )}
      >
        <div className="flex flex-col p-2">
          {navItems.map((item) => {
            const isActive = displayedActiveNav === item.label

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(event) => {
                  handleSectionClick(event, item.href)
                  setMenuOpen(false)
                }}
                className={cn(
                  "flex items-center border-b border-border/80 px-3 py-3 text-sm transition-colors duration-200 last:border-b-0",
                  isActive
                    ? "rounded-md bg-primary/5 font-semibold text-primary"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </header>
  )
}
