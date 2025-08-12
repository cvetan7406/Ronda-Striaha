"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Users2, Award, Globe } from "lucide-react"

export function QuickInfoSection() {
  const { t } = useLanguage()

  const highlights = [
    {
      icon: GraduationCap,
      title: t("education.title"),
      description: t("education.preparation"),
      badge: "2018/2019",
    },
    {
      icon: Award,
      title: "B2 Сертификация",
      description: t("education.exam"),
      badge: "2019",
    },
    {
      icon: Users2,
      title: t("training.title"),
      description: t("training.methods"),
      badge: "Индивидуален подход",
    },
    {
      icon: Globe,
      title: t("partnerships.title"),
      description: t("partnerships.universities"),
      badge: "20+ университета",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Защо да изберете нас?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Десет години опит в преподаването на български език и култура в Кипър
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {item.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-serif">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
