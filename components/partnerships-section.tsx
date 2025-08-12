"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

export function PartnershipsSection() {
  const partnerships = [
    {
      name: "Софийски университет",
      description: "Партньорство за провеждане на изпити по български език ниво B2",
      type: "Академично",
      year: "2019",
    },
    {
      name: "Министерство на образованието и науката",
      description: "Официално признание и подкрепа за българското образование в чужбина",
      type: "Институционално",
      year: "2018",
    },
    {
      name: "Българска общност в Кипър",
      description: "Активно участие в културни и образователни инициативи",
      type: "Общностно",
      year: "2015",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Партньорства и признания</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Работим в партньорство с водещи институции за качествено българско образование
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {partnerships.map((partnership, index) => (
            <Card key={index} className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                    {partnership.type}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{partnership.year}</span>
                </div>

                <h3 className="text-xl font-semibold text-primary mb-3 flex items-center gap-2">
                  {partnership.name}
                  <ExternalLink className="h-4 w-4" />
                </h3>

                <p className="text-muted-foreground leading-relaxed">{partnership.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
