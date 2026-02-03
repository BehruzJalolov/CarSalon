"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CarShowcase } from "@/components/car-showcase"
import { ServicesSection } from "@/components/services-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [lang, setLang] = useState<"en" | "uz">("en")

  return (
    <main className="min-h-screen bg-background">
      <Header lang={lang} setLang={setLang} />
      <HeroSection lang={lang} />
      <CarShowcase lang={lang} />
      <ServicesSection lang={lang} />
      <Footer lang={lang} />
    </main>
  )
}
