"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Users, GraduationCap, Award } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function QuickInfoSection() {
  const { t } = useLanguage()

  const stats = [
    {
      icon: Calendar,
      value: "2015",
      label: t("quickInfo.founded"),
    },
    {
      icon: Users,
      value: "150+",
      label: t("quickInfo.students"),
    },
    {
      icon: GraduationCap,
      value: "12",
      label: t("quickInfo.teachers"),
    },
    {
      icon: Award,
      value: "9",
      label: t("quickInfo.years"),
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">{t("quickInfo.title")}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 border-accent/20">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
