"use client"

import { AwardsSection } from "@/components/home/awards-section"
import { ClimateChallenge } from "@/components/home/climate-challenge"
import { Footer } from "@/components/home/footer"
import { FoundingBeliefs } from "@/components/home/founding-beliefs"
import { HeroImageCarousel } from "@/components/home/hero-image-carousel"
import { HomeAnimations } from "@/components/home/home-animations"
import { ImpactJourney } from "@/components/home/impact-journey"
import { NewsInsights } from "@/components/home/news-insights"
import { SiteNavbar } from "@/components/home/site-navbar"

export function HomePage() {
  return (
    <main className="overflow-x-hidden bg-[#faf8f5] text-[#1c1c1d]">
      <HomeAnimations />
      <SiteNavbar />
      <HeroImageCarousel />
      <ClimateChallenge />
      <FoundingBeliefs />
      <ImpactJourney />
      <AwardsSection />
      <NewsInsights />
      <Footer />
    </main>
  )
}
