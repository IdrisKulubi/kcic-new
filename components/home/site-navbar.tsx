"use client"

import Image from "next/image"
import { Menu } from "lucide-react"
import { useEffect, useState } from "react"

const navItems = [
  { label: "About Us", href: "#beliefs" },
  { label: "Our Work", href: "#challenge" },
  { label: "Our Programmes", href: "#impact" },
  { label: "Impact", href: "#impact" },
  { label: "Newsroom", href: "#news" },
  { label: "FAQs", href: "#footer" },
]

export function SiteNavbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#1a1f2e]/95 py-3 text-white shadow-2xl shadow-black/15 backdrop-blur-xl"
          : "bg-[#1a1f2e]/20 py-5 text-white backdrop-blur-md"
      }`}
    >
      <nav className="brand-container flex items-center justify-between gap-6">
        <a href="#top" className="nav-reveal flex items-center gap-3">
          <span className="relative grid size-11 place-items-center overflow-hidden rounded-lg bg-white p-2">
            <Image
              src="/images/hero/KCIC logo.png"
              alt="KCIC"
              fill
              sizes="44px"
              className="object-contain p-1.5"
              priority
            />
          </span>
          <span className="hidden text-sm font-semibold leading-tight sm:block">
            Kenya Climate
            <span className="block text-white/70">Innovation Center</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/8 p-1 backdrop-blur-lg lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-reveal rounded-full px-4 py-2 text-sm font-medium text-white/82 transition hover:bg-white/12 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#footer"
          className="nav-reveal hidden h-10 items-center rounded-lg bg-[#80c738] px-4 text-sm font-semibold text-[#10220a] shadow-lg shadow-[#80c738]/25 md:inline-flex"
        >
          Partner with us
        </a>

        <button
          className="nav-reveal grid size-10 place-items-center rounded-lg border border-white/18 bg-white/10 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-5" />
        </button>
      </nav>
    </header>
  )
}
