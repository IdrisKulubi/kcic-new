"use client"

import Image from "next/image"
import { CalendarDays, Newspaper, PlayCircle } from "lucide-react"

import { MagneticButton } from "@/components/home/magnetic-button"

const posts = [
  {
    image: "/images/news/slide1.jpg",
    category: "News",
    color: "bg-[#80c738] text-[#10220a]",
    icon: Newspaper,
    title: "Climate enterprises gain ground through targeted incubation",
    excerpt: "A look at how practical advisory and investor readiness support are helping green ventures scale.",
  },
  {
    image: "/images/news/slide3.jpeg",
    category: "Events",
    color: "bg-[#e97451] text-white",
    icon: CalendarDays,
    title: "Convening partners around Kenya's green growth agenda",
    excerpt: "KCIC brings founders, funders, and institutions together to turn sector challenges into shared action.",
  },
  {
    image: "/images/news/slide4.jpeg",
    category: "Podcast",
    color: "bg-[#00addd] text-white",
    icon: PlayCircle,
    title: "The founder conversations behind climate innovation",
    excerpt: "Stories from entrepreneurs designing cleaner, more resilient ways to live and work.",
  },
]

export function NewsInsights() {
  return (
    <section id="news" className="warm-texture bg-[#faf6f0] py-24 sm:py-32">
      <div className="brand-container">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div className="gsap-reveal max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#006885]">
              News & insights
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#1c1c1d] sm:text-6xl">
              Fresh signals from the climate innovation ecosystem.
            </h2>
          </div>
          <div className="gsap-reveal">
            <MagneticButton href="#footer" variant="dark">
              View all stories
            </MagneticButton>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="gsap-reveal group overflow-hidden rounded-lg border border-[#dfe0e1] border-l-4 border-l-[#80c738] bg-white shadow-[0_18px_60px_rgba(26,31,46,0.08)] transition hover:-translate-y-1"
            >
              <div className="clip-reveal relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#80c738]/0 transition group-hover:bg-[#80c738]/18" />
                <span className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${post.color}`}>
                  <post.icon className="size-3.5" />
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold leading-snug text-[#1c1c1d]">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#535556]">{post.excerpt}</p>
                <a href="#footer" className="mt-6 inline-flex text-sm font-semibold text-[#006885]">
                  Read more
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
