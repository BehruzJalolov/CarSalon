"use client"

import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

const translations = {
  en: {
    tagline: "Premium Automotive Excellence",
    headline: "Where Luxury\nMeets Performance",
    description:
      "Experience the finest collection of exotic supercars and cutting-edge electric vehicles. Ferrari, Lamborghini, Tesla, and exclusive concept cars await your discovery.",
    exploreCollection: "Explore Collection",
    watchShowreel: "Watch Showreel",
    stats: {
      vehicles: "Premium Vehicles",
      brands: "Luxury Brands",
      experience: "Years Experience",
    },
  },
  uz: {
    tagline: "Premium Avtomobil Mukammalligi",
    headline: "Hashamat va\nQuvvat Uyg'unligi",
    description:
      "Eng noyob superkartlar va zamonaviy elektr transport vositalarining eksklyuziv kolleksiyasini kashf eting. Ferrari, Lamborghini, Tesla va eksklyuziv konsept avtomobillar sizni kutmoqda.",
    exploreCollection: "Kolleksiyani Ko'ring",
    watchShowreel: "Video Ko'ring",
    stats: {
      vehicles: "Premium Avtomobillar",
      brands: "Hashamatli Brendlar",
      experience: "Yillik Tajriba",
    },
  },
}

interface HeroSectionProps {
  lang: "en" | "uz"
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = translations[lang]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-showroom.jpg"
          alt="Luxury auto showroom with premium vehicles"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/80 backdrop-blur-sm rounded-full border border-border/50">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground tracking-wide uppercase">
                {t.tagline}
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium leading-tight text-foreground text-balance whitespace-pre-line">
              {t.headline}
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              {t.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 gap-2 text-base px-8"
              >
                {t.exploreCollection}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border/50 text-foreground hover:bg-secondary gap-2 text-base bg-transparent"
              >
                <Play className="h-4 w-4" />
                {t.watchShowreel}
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-border/30">
              <div className="space-y-1">
                <span className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
                  150+
                </span>
                <p className="text-sm text-muted-foreground">{t.stats.vehicles}</p>
              </div>
              <div className="space-y-1">
                <span className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
                  25+
                </span>
                <p className="text-sm text-muted-foreground">{t.stats.brands}</p>
              </div>
              <div className="space-y-1">
                <span className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
                  15+
                </span>
                <p className="text-sm text-muted-foreground">{t.stats.experience}</p>
              </div>
            </div>
          </div>

          {/* Right side - empty to show hero image */}
          <div className="hidden lg:block" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  )
}
