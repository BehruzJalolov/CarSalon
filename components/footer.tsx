"use client"

import { MapPin, Phone, Mail, Clock } from "lucide-react"

const translations = {
  en: {
    description: "Your premier destination for luxury and exotic automobiles. Experience automotive excellence with our curated collection of the world's finest vehicles.",
    quickLinks: "Quick Links",
    links: {
      home: "Home",
      collection: "Collection",
      services: "Services",
      about: "About Us",
      contact: "Contact",
    },
    contactInfo: "Contact Info",
    address: "123 Luxury Avenue, Tashkent, Uzbekistan",
    phone: "+998 71 123 45 67",
    email: "info@autolux.uz",
    hours: "Hours of Operation",
    weekdays: "Mon - Fri: 9:00 - 20:00",
    weekend: "Sat - Sun: 10:00 - 18:00",
    copyright: "AutoLux Showroom. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  uz: {
    description: "Hashamatli va ekzotik avtomobillar uchun sizning asosiy manzilingiz. Dunyodagi eng yaxshi avtomobillarning tanlangan kolleksiyasi bilan avtomobil mukammalligini his eting.",
    quickLinks: "Tezkor Havolalar",
    links: {
      home: "Bosh sahifa",
      collection: "Kolleksiya",
      services: "Xizmatlar",
      about: "Biz haqimizda",
      contact: "Aloqa",
    },
    contactInfo: "Aloqa Ma'lumotlari",
    address: "123 Hashamat Ko'chasi, Toshkent, O'zbekiston",
    phone: "+998 71 123 45 67",
    email: "info@autolux.uz",
    hours: "Ish Vaqti",
    weekdays: "Dush - Jum: 9:00 - 20:00",
    weekend: "Shan - Yak: 10:00 - 18:00",
    copyright: "AutoLux Showroom. Barcha huquqlar himoyalangan.",
    privacy: "Maxfiylik Siyosati",
    terms: "Xizmat Shartlari",
  },
}

interface FooterProps {
  lang: "en" | "uz"
}

export function Footer({ lang }: FooterProps) {
  const t = translations[lang]
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-card border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
                <span className="font-serif text-background font-bold text-lg">A</span>
              </div>
              <span className="font-serif text-xl tracking-tight text-foreground">
                AutoLux
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium text-foreground mb-4">{t.quickLinks}</h4>
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.links.home}
              </a>
              <a href="#collection" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.links.collection}
              </a>
              <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.links.services}
              </a>
              <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.links.about}
              </a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.links.contact}
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-medium text-foreground mb-4">{t.contactInfo}</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{t.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground shrink-0" />
                <span className="text-sm text-muted-foreground">{t.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground shrink-0" />
                <span className="text-sm text-muted-foreground">{t.email}</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-medium text-foreground mb-4">{t.hours}</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p>{t.weekdays}</p>
                  <p>{t.weekend}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} {t.copyright}
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.privacy}
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.terms}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
