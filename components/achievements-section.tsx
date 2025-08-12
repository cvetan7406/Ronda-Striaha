"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Calendar, Users, BookOpen, Trophy, Star } from "lucide-react"

export function AchievementsSection() {
  const { t } = useLanguage()

  const achievements = [
    {
      year: "2018/2019",
      title: "Подготовка за кандидат-студенти",
      description: t("education.preparation"),
      icon: BookOpen,
      color: "bg-blue-500/10 text-blue-600",
      badge: "Нова програма",
    },
    {
      year: "2019",
      title: "B2 Сертификация",
      description: t("education.exam"),
      icon: Award,
      color: "bg-green-500/10 text-green-600",
      badge: "Първи в Кипър",
    },
    {
      year: "2015-2025",
      title: "10 години опит",
      description: "Над 500 ученици са преминали през нашето училище",
      icon: Users,
      color: "bg-purple-500/10 text-purple-600",
      badge: "Юбилей",
    },
    {
      year: "Текущо",
      title: "МОН Програма",
      description: t("education.curriculum"),
      icon: Trophy,
      color: "bg-orange-500/10 text-orange-600",
      badge: "Официално",
    },
  ]

  const statistics = [
    { number: "500+", label: "Ученици", icon: Users },
    { number: "10", label: "Години опит", icon: Calendar },
    { number: "B2", label: "Сертификация", icon: Award },
    { number: "20+", label: "Университета", icon: Star },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">{t("education.title")}</h2>
            <p className="text-lg text-muted-foreground">
              Признание и постижения в областта на българското образование
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {statistics.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="font-serif font-bold text-2xl md:text-3xl mb-2">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievements Timeline */}
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${achievement.color} shrink-0`}
                      >
                        <achievement.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="font-serif text-xl">{achievement.title}</CardTitle>
                          <Badge variant="secondary">{achievement.badge}</Badge>
                        </div>
                        <Badge variant="outline" className="mb-3">
                          {achievement.year}
                        </Badge>
                        <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-primary/5 rounded-2xl p-8">
              <h3 className="font-serif font-bold text-2xl mb-4">Готови ли сте да се присъедините към нас?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Запишете детето си в най-голямото българско училище в Кипър и му дайте възможността да опознае родната
                култура и език.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8">
                  Запиши сега
                </Button>
                <Button variant="outline" size="lg" className="px-8 bg-transparent">
                  Научи повече
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
