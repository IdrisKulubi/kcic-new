"use client"

import Image from "next/image"
import { Flame, Sprout, Waves, Wind } from "lucide-react"

const challenges = [
  { icon: Flame, title: "Rising heat", text: "Climate stress is reshaping productivity, health, and food systems." },
  { icon: Waves, title: "Water pressure", text: "Erratic rains make resilient water systems essential for communities." },
  { icon: Wind, title: "Clean transition", text: "Green enterprises need capital, markets, and technical support to scale." },
  { icon: Sprout, title: "Inclusive growth", text: "Youth and women-led ventures must be centered in climate innovation." },
]

export function ClimateChallenge() {
  return (
    <section id="challenge" className="relative isolate overflow-hidden bg-[#1a1f2e] py-24 text-white sm:py-32">
      <Image
        src="/images/sectors/nature.jpg"
        alt=""
        fill
        sizes="100vw"
        className="parallax-slow -z-10 object-cover opacity-24"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(128,199,56,0.22),transparent_30rem),linear-gradient(180deg,rgba(26,31,46,0.88),#1a1f2e)]" />
      <div className="absolute left-[8%] top-24 size-2 rounded-full bg-[#80c738] shadow-[90px_120px_0_#00addd,260px_60px_0_rgba(128,199,56,0.7),420px_200px_0_rgba(0,173,221,0.65)]" />

      <div className="brand-container">
        <div className="grid items-end gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="gsap-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#80c738]">
              The climate challenge
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
              A changing climate is already changing how Kenya grows.
            </h2>
          </div>
          <div className="gsap-reveal rounded-lg border border-white/15 bg-white/10 p-6 backdrop-blur-xl">
            <div className="text-7xl font-semibold text-[#80c738]">
              <span data-count="2.6" data-decimals="1" data-suffix="°C">
                0.0°C
              </span>
            </div>
            <p className="mt-4 text-lg leading-8 text-white/74">
              Every fraction of warming puts more pressure on livelihoods, ecosystems, and enterprise
              resilience. KCIC turns that pressure into investable innovation.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {challenges.map((item) => (
            <article
              key={item.title}
              className="gsap-reveal rounded-lg border border-white/18 bg-white/10 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#80c738]/55"
            >
              <item.icon className="mb-8 size-8 text-[#00addd]" />
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/68">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
