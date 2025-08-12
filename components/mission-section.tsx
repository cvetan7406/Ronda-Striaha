"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart, BookOpen, Users } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function MissionSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">{t("mission.title")}</h2>

          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">{t("mission.description")}</p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">С любов</h3>
                <p className="text-muted-foreground">Всяко дете е посрещнато с топлота и грижа</p>
              </CardContent>
            </Card>

            <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <BookOpen className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Със знания</h3>
                <p className="text-muted-foreground">Качествено образование по български език и култура</p>
              </CardContent>
            </Card>

            <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">С общност</h3>
                <p className="text-muted-foreground">Изграждаме връзки между семействата и традициите</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
