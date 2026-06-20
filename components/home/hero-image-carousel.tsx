"use client"

import Image from "next/image"
import { ChevronDown, Leaf, TrendingUp, Users } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

import { MagneticButton } from "@/components/home/magnetic-button"

const slides = [
  "/images/sectors/agriculture.webp",
  "/images/programmes/greenbiz.jpg",
  "/images/sectors/energyr.jpg",
]

const headline = "Accelerating climate-smart enterprises across Kenya"

export function HeroImageCarousel() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, 5600)
    return () => window.clearInterval(timer)
  }, [])

  const chars = useMemo(
    () =>
      headline.split("").map((char, index) => (
        <span key={`${char}-${index}`} className="hero-char inline-block will-animate">
          {char === " " ? "\u00a0" : char}
        </span>
      )),
    []
  )

  return (
    <section
      id="top"
      className="relative isolate min-h-svh overflow-hidden bg-[#1a1f2e] text-white"
      data-section="dark"
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <Image
            key={slide}
            src={slide}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className={`scale-105 object-cover transition-all duration-[1800ms] ease-out ${
              active === index ? "opacity-100 scale-110" : "opacity-0 scale-105"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(26,31,46,0.92),rgba(26,31,46,0.62)_45%,rgba(0,173,221,0.34))]" />
        <div className="texture-dots absolute inset-0 opacity-45" />
      </div>

      <div className="brand-container relative z-10 flex min-h-svh flex-col justify-end pb-8 pt-36">
        <div className="max-w-5xl pb-10">
          <div className="hero-subtitle mb-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-sm font-medium text-white/82 backdrop-blur-xl">
            <Leaf className="size-4 text-[#80c738]" />
            Kenya Climate Innovation Center
          </div>
          <h1 className="max-w-5xl text-balance text-5xl font-semibold leading-[0.98] tracking-normal sm:text-6xl lg:text-8xl">
            {chars}
          </h1>
          <p className="hero-subtitle mt-7 max-w-2xl text-lg leading-8 text-white/76 sm:text-xl">
            We back entrepreneurs, institutions, and communities building practical solutions for
            resilient agriculture, clean energy, circular economy, water, and green growth.
          </p>
          <div className="hero-cta mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="#impact">Explore our impact</MagneticButton>
            <MagneticButton href="#challenge" variant="light">
              See the challenge
            </MagneticButton>
          </div>
        </div>

        <div className="grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
          {[
            { icon: Users, label: "SMEs supported", value: "2,700+" },
            { icon: TrendingUp, label: "Years of climate work", value: "13+" },
            { icon: Leaf, label: "Priority sectors", value: "7" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="hero-stat rounded-lg border border-white/14 bg-white/10 p-4 backdrop-blur-xl"
            >
              <stat.icon className="mb-5 size-5 text-[#80c738]" />
              <div className="text-3xl font-semibold text-[#80c738]">{stat.value}</div>
              <p className="mt-1 text-sm text-white/68">{stat.label}</p>
            </div>
          ))}
        </div>

        <a
          href="#challenge"
          className="scroll-cue absolute bottom-7 right-6 hidden size-12 place-items-center rounded-full border border-[#80c738]/45 bg-[#80c738]/10 text-[#80c738] shadow-[0_0_30px_rgba(128,199,56,0.22)] md:grid"
          aria-label="Scroll to climate challenge"
        >
          <ChevronDown className="size-6" />
        </a>
      </div>
    </section>
  )
}
