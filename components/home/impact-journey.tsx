"use client"

import Image from "next/image"
import { useState } from "react"
import { BarChart3, CircleDollarSign, Factory, Leaf } from "lucide-react"

const impactStats = [
  { icon: Factory, label: "Enterprises incubated and accelerated", value: 2700, suffix: "+" },
  { icon: CircleDollarSign, label: "Capital catalyzed for green ventures", value: 7.4, suffix: "B", decimals: 1 },
  { icon: Leaf, label: "Green jobs enabled through enterprise growth", value: 5600, suffix: "+" },
  { icon: BarChart3, label: "Counties reached through programmes", value: 47, suffix: "" },
]

const targetStats = [
  { label: "Climate ventures prepared for growth", value: 5000, suffix: "+" },
  { label: "Women and youth-led enterprises prioritized", value: 60, suffix: "%" },
  { label: "Green finance pathways strengthened", value: 12, suffix: "" },
]

export function ImpactJourney() {
  const [mode, setMode] = useState<"impact" | "targets">("impact")

  return (
    <section id="impact" className="relative isolate overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#1a1f2e] py-24 text-white sm:py-32">
      <div className="absolute inset-x-0 top-0 h-80 overflow-hidden opacity-34">
        <Image src="/images/africa.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f172a]" />
      </div>
      <div className="brand-container relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div className="gsap-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#80c738]">
              Our impact journey
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
              Thirteen years on, the work is measurable and still moving.
            </h2>
          </div>
          <div className="gsap-reveal flex rounded-lg border border-white/12 bg-white/8 p-1 backdrop-blur-xl">
            {[
              ["impact", "13 Years On"],
              ["targets", "2030 Targets"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setMode(key as "impact" | "targets")}
                className={`h-11 flex-1 rounded-md px-4 text-sm font-semibold transition ${
                  mode === key ? "bg-[#80c738] text-[#10220a]" : "text-white/70 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {mode === "impact" ? (
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((stat) => (
              <article key={stat.label} className="gsap-reveal rounded-lg border border-white/14 bg-white/9 p-6 backdrop-blur-xl">
                <stat.icon className="mb-10 size-7 text-[#00addd]" />
                <div className="text-5xl font-semibold text-[#80c738]">
                  <span data-count={stat.value} data-suffix={stat.suffix} data-decimals={stat.decimals ?? 0}>
                    0{stat.suffix}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-white/70">{stat.label}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {targetStats.map((stat) => (
              <article key={stat.label} className="gsap-reveal rounded-lg border border-[#80c738]/28 bg-[#80c738]/10 p-7">
                <div className="text-5xl font-semibold text-[#80c738]">
                  <span data-count={stat.value} data-suffix={stat.suffix}>
                    0{stat.suffix}
                  </span>
                </div>
                <p className="mt-5 text-base leading-7 text-white/76">{stat.label}</p>
              </article>
            ))}
          </div>
        )}

        <div className="gsap-reveal mt-16 grid gap-8 overflow-hidden rounded-lg border border-white/12 bg-white/8 p-6 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
          <div>
            <h3 className="text-2xl font-semibold">From incubation to market systems</h3>
            <p className="mt-4 leading-8 text-white/70">
              KCIC combines advisory, finance readiness, policy engagement, and sector partnerships
              so climate ventures can move from pilots to durable growth.
            </p>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-lg bg-[#0a2a33]">
            <Image src="/images/KCIC-Map.png" alt="KCIC reach map" fill sizes="(min-width: 1024px) 50vw, 100vw" className="parallax-slow object-contain p-6" />
          </div>
        </div>
      </div>
    </section>
  )
}
