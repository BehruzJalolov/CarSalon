"use client"

import { useState } from "react"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const translations = {
  en: {
    home: "Home",
    collection: "Collection",
    services: "Services",
    about: "About",
    contact: "Contact",
    bookTestDrive: "Book Test Drive",
  },
  uz: {
    home: "Bosh sahifa",
    collection: "Kolleksiya",
    services: "Xizmatlar",
    about: "Biz haqimizda",
    contact: "Aloqa",
    bookTestDrive: "Test haydash",
  },
}

interface HeaderProps {
  lang: "en" | "uz"
  setLang: (lang: "en" | "uz") => void
}

export function Header({ lang, setLang }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const t = translations[lang]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
              <span className="font-serif text-background font-bold text-lg">A</span>
            </div>
            <span className="font-serif text-xl lg:text-2xl tracking-tight text-foreground">
              AutoLux
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.home}
            </a>
            <a href="#collection" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.collection}
            </a>
            <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.services}
            </a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.about}
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.contact}
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <Globe className="h-5 w-5" />
                  <span className="sr-only">Switch language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-card border-border">
                <DropdownMenuItem onClick={() => setLang("en")} className={lang === "en" ? "bg-secondary" : ""}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLang("uz")} className={lang === "uz" ? "bg-secondary" : ""}>
                  O'zbekcha
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* CTA Button */}
            <Button className="hidden sm:flex bg-foreground text-background hover:bg-foreground/90">
              {t.bookTestDrive}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-muted-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                {t.home}
              </a>
              <a href="#collection" className="text-muted-foreground hover:text-foreground transition-colors">
                {t.collection}
              </a>
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                {t.services}
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                {t.about}
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                {t.contact}
              </a>
              <Button className="w-full mt-2 bg-foreground text-background hover:bg-foreground/90">
                {t.bookTestDrive}
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
