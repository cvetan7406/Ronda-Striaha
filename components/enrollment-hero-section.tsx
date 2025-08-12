"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, BookOpen, Award } from "lucide-react"

export function EnrollmentHeroSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-6 py-2 mb-8">
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Добре дошли в семейството</span>
          </div>

          <h1 className="font-serif font-bold text-4xl md:text-5xl mb-6 text-foreground">{t("nav.enrollment")}</h1>

          {/* Inspirational Quote */}
          <div className="max-w-3xl mx-auto mb-12">
            <blockquote className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              {t("enrollment.quote") ||
                "Искате ли детето ви да учи български, дори далеч от дома? В Родна стряха то е посрещнато със знания, топлота и грижа."}
            </blockquote>
          </div>

          {/* Key Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Качествено образование</h3>
                <p className="text-muted-foreground text-sm">По програма на МОН</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Малки групи</h3>
                <p className="text-muted-foreground text-sm">Индивидуален подход</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">B2 Сертификат</h3>
                <p className="text-muted-foreground text-sm">Официално признание</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">С любов</h3>
                <p className="text-muted-foreground text-sm">Семейна атмосфера</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
