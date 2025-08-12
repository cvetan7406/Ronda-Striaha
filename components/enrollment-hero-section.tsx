"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Heart, Users, Award } from "lucide-react"

export function EnrollmentHeroSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Записване</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Искате ли детето ви да учи на български, дори далеч от родината? В „Родна стряха" то ще бъде посрещнато със
            знания, топлота и грижа.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">Качествено образование</h3>
              <p className="text-sm text-muted-foreground">Съвременни методи на преподаване</p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">С любов и грижа</h3>
              <p className="text-sm text-muted-foreground">Индивидуален подход към всяко дете</p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">Общност</h3>
              <p className="text-sm text-muted-foreground">Част от голямото българско семейство</p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Award className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">Сертификати</h3>
              <p className="text-sm text-muted-foreground">Официално признание на знанията</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
