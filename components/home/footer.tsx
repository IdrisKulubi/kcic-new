"use client"

import Image from "next/image"
import { Mail, MapPin, MessageCircle, Phone, Send, Video } from "lucide-react"

const quickLinks = ["About", "Programmes", "Impact", "Newsroom", "FAQs", "Careers"]

export function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-[#1a1f2e] text-white">
      <div className="h-1 bg-gradient-to-r from-[#80c738] via-[#00addd] to-[#e97451]" />
      <div className="texture-dots absolute inset-0 opacity-25" />
      <div className="brand-container relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1.1fr]">
          <div className="gsap-reveal">
            <div className="flex items-center gap-3">
              <span className="relative block size-12 overflow-hidden rounded-lg bg-white">
                <Image src="/images/hero/KCIC logo.png" alt="KCIC" fill sizes="48px" className="object-contain p-1.5" />
              </span>
              <div>
                <p className="font-semibold">KCIC</p>
                <p className="text-sm text-white/60">Climate innovation that scales</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 text-sm">
              {quickLinks.map((link) => (
                <a key={link} href="#top" className="text-white/68 transition hover:text-[#80c738]">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="gsap-reveal">
            <h3 className="font-semibold">Office address</h3>
            <div className="mt-5 space-y-4 text-sm leading-6 text-white/68">
              <p className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-[#80c738]" />
                Strathmore Business School, Ole Sangale Road, Nairobi, Kenya
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-[#00addd]" />
                +254 703 034 701
              </p>
              <p className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-[#e97451]" />
                info@kenyacic.org
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              {[Send, MessageCircle, Video].map((Icon, index) => (
                <a key={index} href="#top" className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/8 text-white/70 transition hover:border-[#80c738]/60 hover:text-[#80c738]">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="gsap-reveal rounded-lg border border-white/12 bg-white/8 p-6 backdrop-blur-xl">
            <h3 className="text-2xl font-semibold">Join the mailing list</h3>
            <p className="mt-3 text-sm leading-7 text-white/68">
              Get updates on programmes, opportunities, events, and climate enterprise stories.
            </p>
            <form className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Email address"
                className="h-12 min-w-0 flex-1 rounded-lg border border-white/14 bg-white px-4 text-sm text-[#1c1c1d] outline-none transition focus:border-[#80c738] focus:ring-4 focus:ring-[#80c738]/20"
              />
              <button className="h-12 rounded-lg bg-[#80c738] px-5 text-sm font-semibold text-[#10220a]">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kenya Climate Innovation Center. All rights reserved.</p>
          <a href="#top" className="font-semibold text-[#80c738]">
            Whistleblower channel
          </a>
        </div>
      </div>
    </footer>
  )
}
