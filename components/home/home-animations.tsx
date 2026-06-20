"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function HomeAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap.from(".nav-reveal", {
        y: -16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
      })

      gsap.from(".hero-char", {
        yPercent: 110,
        opacity: 0,
        rotateX: -45,
        duration: 0.9,
        stagger: 0.018,
        ease: "power4.out",
        delay: 0.25,
      })

      gsap.from(".hero-subtitle, .hero-cta, .hero-stat", {
        y: 28,
        opacity: 0,
        filter: "blur(10px)",
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.75,
      })

      gsap.to(".scroll-cue", {
        y: 12,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })

      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((element) => {
        gsap.from(element, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
          },
        })
      })

      gsap.utils.toArray<HTMLElement>(".clip-reveal").forEach((element) => {
        gsap.from(element, {
          clipPath: "inset(0 100% 0 0)",
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
          },
        })
      })

      gsap.utils.toArray<HTMLElement>(".parallax-slow").forEach((element) => {
        gsap.to(element, {
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: element.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((element) => {
        const target = Number(element.dataset.count ?? 0)
        const suffix = element.dataset.suffix ?? ""
        const decimals = Number(element.dataset.decimals ?? 0)
        const state = { value: 0 }

        gsap.to(state, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            element.textContent = `${state.value.toFixed(decimals)}${suffix}`
          },
        })
      })
    })

    return () => context.revert()
  }, [])

  return null
}
