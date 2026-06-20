"use client"

import { Eye, Handshake, Lightbulb, ShieldCheck, Target, UsersRound } from "lucide-react"

const beliefCards = [
  {
    icon: Eye,
    label: "Vision",
    title: "A prosperous Kenya driven by climate-smart innovation.",
    color: "#80c738",
  },
  {
    icon: Target,
    label: "Mission",
    title: "To support entrepreneurs and institutions scaling inclusive climate solutions.",
    color: "#00addd",
  },
  {
    icon: Lightbulb,
    label: "Strategy",
    title: "Build ventures, unlock finance, shape markets, and grow resilient ecosystems.",
    color: "#e97451",
  },
]

const values = [
  { icon: ShieldCheck, title: "Integrity", text: "Transparent support for entrepreneurs and partners." },
  { icon: UsersRound, title: "Inclusion", text: "Climate opportunity must reach women, youth, and local communities." },
  { icon: Handshake, title: "Collaboration", text: "Partnerships turn promising ideas into systems-level progress." },
]

export function FoundingBeliefs() {
  return (
    <section id="beliefs" className="warm-texture bg-[#faf6f0] py-24 sm:py-32">
      <div className="brand-container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="gsap-reveal sticky top-28">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#006885]">
              What we believe
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#1c1c1d] sm:text-6xl">
              Innovation works when ambition meets grounded support.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#535556]">
              KCIC exists to make climate action practical: enterprise support, policy insight,
              access to finance, and market-building in one focused platform.
            </p>
          </div>

          <div className="grid gap-5">
            {beliefCards.map((card) => (
              <article
                key={card.label}
                className="gsap-reveal rounded-lg border bg-white p-6 shadow-[0_18px_55px_rgba(26,31,46,0.08)]"
                style={{ borderLeft: `5px solid ${card.color}` }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="grid size-12 shrink-0 place-items-center rounded-lg text-white"
                    style={{ backgroundColor: card.color }}
                  >
                    <card.icon className="size-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8b8d90]">
                      {card.label}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold leading-snug text-[#1c1c1d]">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}

            <div className="grid gap-4 md:grid-cols-3">
              {values.map((value) => (
                <article key={value.title} className="gsap-reveal rounded-lg bg-white p-5 shadow-sm">
                  <value.icon className="mb-8 size-7 text-[#80c738]" />
                  <h3 className="font-semibold text-[#1c1c1d]">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#535556]">{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
