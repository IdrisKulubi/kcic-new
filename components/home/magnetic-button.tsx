"use client"

import { ArrowRight } from "lucide-react"
import { type MouseEvent, type ReactNode, useRef } from "react"
import gsap from "gsap"

import { cn } from "@/lib/utils"

type MagneticButtonProps = {
  href: string
  children: ReactNode
  variant?: "primary" | "dark" | "light"
  className?: string
}

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)

  function moveButton(event: MouseEvent<HTMLAnchorElement>) {
    const button = ref.current
    if (!button) return

    const bounds = button.getBoundingClientRect()
    const x = event.clientX - bounds.left - bounds.width / 2
    const y = event.clientY - bounds.top - bounds.height / 2

    gsap.to(button, {
      x: x * 0.18,
      y: y * 0.28,
      duration: 0.45,
      ease: "power3.out",
    })
  }

  function resetButton() {
    if (!ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.35)" })
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={moveButton}
      onMouseLeave={resetButton}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-shadow will-change-transform",
        variant === "primary" &&
          "bg-[#80c738] text-[#10220a] shadow-[0_14px_35px_rgba(128,199,56,0.28)] hover:shadow-[0_18px_45px_rgba(128,199,56,0.38)]",
        variant === "dark" && "bg-[#1a1f2e] text-white hover:bg-[#111827]",
        variant === "light" && "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/15",
        className
      )}
    >
      {children}
      <ArrowRight className="size-4" />
    </a>
  )
}
