"use client"

import { Car, Wrench, Shield, CreditCard, Truck, Headphones } from "lucide-react"

const translations = {
  en: {
    sectionTitle: "Our Services",
    sectionSubtitle: "Comprehensive automotive solutions tailored to your needs",
    services: [
      {
        icon: Car,
        title: "Vehicle Sales",
        description: "Exclusive access to the world's most prestigious automobiles with competitive financing options.",
      },
      {
        icon: Wrench,
        title: "Expert Maintenance",
        description: "Factory-trained technicians using genuine parts to keep your vehicle in peak condition.",
      },
      {
        icon: Shield,
        title: "Extended Warranty",
        description: "Comprehensive protection plans that provide peace of mind for years to come.",
      },
      {
        icon: CreditCard,
        title: "Flexible Financing",
        description: "Tailored financing solutions with competitive rates and flexible payment terms.",
      },
      {
        icon: Truck,
        title: "Worldwide Delivery",
        description: "Secure transportation and delivery to any destination around the globe.",
      },
      {
        icon: Headphones,
        title: "24/7 Concierge",
        description: "Dedicated support team available around the clock for all your automotive needs.",
      },
    ],
  },
  uz: {
    sectionTitle: "Bizning Xizmatlar",
    sectionSubtitle: "Sizning ehtiyojlaringizga moslashtirilgan keng qamrovli avtomobil yechimlari",
    services: [
      {
        icon: Car,
        title: "Avtomobil Sotish",
        description: "Raqobatbardosh moliyalashtirish imkoniyatlari bilan dunyoning eng nufuzli avtomobillariga eksklyuziv kirish.",
      },
      {
        icon: Wrench,
        title: "Malakali Xizmat",
        description: "Avtomobilingizni eng yaxshi holatda saqlash uchun asl ehtiyot qismlardan foydalangan holda zavod tomonidan o'qitilgan texniklar.",
      },
      {
        icon: Shield,
        title: "Kengaytirilgan Kafolat",
        description: "Yillar davomida xotirjamlik ta'minlaydigan keng qamrovli himoya rejalari.",
      },
      {
        icon: CreditCard,
        title: "Moslashuvchan Moliyalashtirish",
        description: "Raqobatbardosh stavkalar va moslashuvchan to'lov shartlari bilan moslashtirilgan moliyalashtirish yechimlari.",
      },
      {
        icon: Truck,
        title: "Dunyo Bo'ylab Yetkazib Berish",
        description: "Dunyo bo'ylab istalgan manzilga xavfsiz tashish va yetkazib berish.",
      },
      {
        icon: Headphones,
        title: "24/7 Qo'llab-quvvatlash",
        description: "Barcha avtomobil ehtiyojlaringiz uchun kunlik maxsus yordam jamoasi.",
      },
    ],
  },
}

interface ServicesSectionProps {
  lang: "en" | "uz"
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const t = translations[lang]

  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary/30">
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

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-8 bg-card rounded-lg border border-border/50 hover:border-border transition-all duration-300"
              >
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                  <Icon className="h-6 w-6 text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
