"use client"

import Image from "next/image"
import { Award, Sparkles } from "lucide-react"

const awards = [
  { image: "/images/awards/kepsa.jpg", title: "Private sector climate leadership", body: "Recognition for building enterprise pathways that connect green innovation to market opportunity." },
  { image: "/images/awards/financier.jpg", title: "Green finance ecosystem builder", body: "Celebrating KCIC's work preparing ventures for investment and long-term resilience." },
  { image: "/images/awards/puse.jpg", title: "Inclusive energy innovation", body: "Programme impact across clean energy access, productive use, and climate-smart livelihoods." },
]

export function AwardsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#1b3a1a] to-[#0f172a] py-24 text-white sm:py-32">
      <div className="texture-dots absolute inset-0 -z-10 opacity-55" />
      <div className="absolute right-[12%] top-20 -z-10 size-72 rounded-full bg-[#80c738]/16 blur-3xl" />
      <div className="brand-container">
        <div className="gsap-reveal mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 grid size-14 place-items-center rounded-lg border border-[#80c738]/30 bg-[#80c738]/12">
            <Award className="size-7 text-[#80c738]" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#80c738]">
            Awards & recognitions
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
            Progress worth celebrating, momentum worth protecting.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {awards.map((award) => (
            <article
              key={award.title}
              className="gsap-reveal group overflow-hidden rounded-lg border border-[#80c738]/20 bg-white/9 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#80c738]/60 hover:shadow-[0_26px_90px_rgba(128,199,56,0.16)]"
            >
              <div className="clip-reveal relative aspect-[4/3] overflow-hidden">
                <Image
                  src={award.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 to-transparent" />
                <Sparkles className="absolute bottom-4 right-4 size-6 text-[#f4d35e]" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold leading-snug">{award.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/68">{award.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
