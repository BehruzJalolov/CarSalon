"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, Zap, Gauge, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const translations = {
  en: {
    sectionTitle: "Featured Collection",
    sectionSubtitle: "Discover our handpicked selection of the world's most prestigious automobiles",
    viewDetails: "View Details",
    specs: {
      power: "Power",
      topSpeed: "Top Speed",
      year: "Year",
    },
    categories: {
      all: "All",
      supercar: "Supercars",
      electric: "Electric",
      concept: "Concept",
    },
  },
  uz: {
    sectionTitle: "Tanlangan Kolleksiya",
    sectionSubtitle: "Dunyoning eng nufuzli avtomobillarining tanlangan kolleksiyasini kashf eting",
    viewDetails: "Batafsil",
    specs: {
      power: "Quvvat",
      topSpeed: "Maksimal Tezlik",
      year: "Yil",
    },
    categories: {
      all: "Hammasi",
      supercar: "Superkarlar",
      electric: "Elektr",
      concept: "Konsept",
    },
  },
}

const cars = [
  {
    id: 1,
    name: "Ferrari SF90 Stradale",
    category: "supercar",
    image: "/images/ferrari.jpg",
    power: "986 HP",
    topSpeed: "340 km/h",
    year: "2024",
    price: "$625,000",
  },
  {
    id: 2,
    name: "Lamborghini Aventador",
    category: "supercar",
    image: "/images/lamborghini.jpg",
    power: "770 HP",
    topSpeed: "355 km/h",
    year: "2024",
    price: "$507,000",
  },
  {
    id: 3,
    name: "Tesla Model S Plaid",
    category: "electric",
    image: "/images/tesla.jpg",
    power: "1,020 HP",
    topSpeed: "322 km/h",
    year: "2025",
    price: "$135,000",
  },
  {
    id: 4,
    name: "Vision Concept GT",
    category: "concept",
    image: "/images/concept-car.jpg",
    power: "1,200 HP",
    topSpeed: "400 km/h",
    year: "2026",
    price: "Concept",
  },
]

interface CarShowcaseProps {
  lang: "en" | "uz"
}

export function CarShowcase({ lang }: CarShowcaseProps) {
  const t = translations[lang]
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredCars =
    activeCategory === "all" ? cars : cars.filter((car) => car.category === activeCategory)

  return (
    <section id="collection" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl lg:text-5xl font-medium text-foreground mb-4 text-balance">
            {t.sectionTitle}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.sectionSubtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {Object.entries(t.categories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === key
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Car Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="group relative bg-card rounded-lg overflow-hidden border border-border/50 hover:border-border transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={car.image || "/placeholder.svg"}
                  alt={car.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-xs font-medium text-foreground uppercase tracking-wide">
                    {t.categories[car.category as keyof typeof t.categories]}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground mb-1">
                      {car.name}
                    </h3>
                    <span className="text-accent font-medium">{car.price}</span>
                  </div>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-border/30">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="text-xs text-muted-foreground block">{t.specs.power}</span>
                      <span className="text-sm font-medium text-foreground">{car.power}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="text-xs text-muted-foreground block">{t.specs.topSpeed}</span>
                      <span className="text-sm font-medium text-foreground">{car.topSpeed}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="text-xs text-muted-foreground block">{t.specs.year}</span>
                      <span className="text-sm font-medium text-foreground">{car.year}</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  variant="outline"
                  className="w-full border-border/50 text-foreground hover:bg-secondary group/btn bg-transparent"
                >
                  {t.viewDetails}
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
