"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Camera, Heart } from "lucide-react"

export function NewsHeroSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-6 py-2 mb-8">
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Спомени за цял живот</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif font-bold text-4xl md:text-5xl mb-6 text-foreground">{t("nav.news")}</h1>

          {/* Inspirational Quote */}
          <div className="max-w-3xl mx-auto mb-12">
            <blockquote className="text-lg md:text-xl leading-relaxed text-muted-foreground italic">
              "Детството не се връща, но се помни – ние правим всеки спомен специален."
            </blockquote>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-2xl mb-2">50+</h3>
                <p className="text-muted-foreground">събития годишно</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Camera className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-2xl mb-2">1000+</h3>
                <p className="text-muted-foreground">снимки в галерията</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-2xl mb-2">10</h3>
                <p className="text-muted-foreground">години спомени</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
