"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Star, Users } from "lucide-react"

export function AchievementsSection() {
  const achievements = [
    {
      icon: Trophy,
      title: "Първо място",
      description: "Национален конкурс за български език в чужбина",
      year: "2023",
      category: "Конкурс",
    },
    {
      icon: Medal,
      title: "Сертификат B2",
      description: "15 ученици успешно издържаха изпит по български език",
      year: "2023",
      category: "Образование",
    },
    {
      icon: Star,
      title: "Признание",
      description: "От Министерството на образованието за принос в българското образование",
      year: "2022",
      category: "Институционално",
    },
    {
      icon: Users,
      title: "150+ ученици",
      description: "Най-голямото българско училище в Кипър",
      year: "2024",
      category: "Ръст",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Постижения</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Гордеем се с успехите на нашите ученици и признанието на нашата работа
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <Card key={index} className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-accent/20 rounded-full">
                    <achievement.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>

                <Badge variant="outline" className="mb-3 border-primary/20 text-primary">
                  {achievement.category}
                </Badge>

                <h3 className="text-lg font-semibold text-primary mb-2">{achievement.title}</h3>

                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{achievement.description}</p>

                <div className="text-xs text-accent font-medium">{achievement.year}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
