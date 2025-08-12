"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Camera } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary mb-6 leading-tight">
            {t("hero.welcome")}
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            {t("hero.subtitle")}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-medium">
              <Link href="/about">
                <BookOpen className="mr-2 h-5 w-5" />
                {t("hero.learnMore")}
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
            >
              <Link href="/enrollment">
                <ArrowRight className="mr-2 h-5 w-5" />
                {t("hero.enroll")}
              </Link>
            </Button>

            <Button asChild variant="ghost" size="lg" className="text-primary hover:bg-primary/10">
              <Link href="/gallery">
                <Camera className="mr-2 h-5 w-5" />
                {t("hero.gallery")}
              </Link>
            </Button>
          </div>

          {/* Decorative Elements */}
          <div className="flex justify-center items-center gap-8 text-primary/60">
            <div className="w-16 h-px bg-primary/30" />
            <div className="text-2xl font-serif">🇧🇬</div>
            <div className="w-16 h-px bg-primary/30" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
