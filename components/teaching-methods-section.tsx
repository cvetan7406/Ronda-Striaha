"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Gamepad2, Music, Palette, Theater } from "lucide-react"

export function TeachingMethodsSection() {
  const methods = [
    {
      icon: Gamepad2,
      title: "Игрово обучение",
      description: "Учим чрез игри, загадки и интерактивни дейности, които правят ученето забавно и ефективно",
      features: ["Образователни игри", "Групови активности", "Интерактивни упражнения"],
    },
    {
      icon: Music,
      title: "Музика и танци",
      description: "Българските народни песни и танци са неразделна част от нашата програма",
      features: ["Народни песни", "Хороводи", "Музикални инструменти"],
    },
    {
      icon: Palette,
      title: "Творчески дейности",
      description: "Развиваме креативността чрез рисуване, занаяти и изработване на традиционни предмети",
      features: ["Мартенички", "Великденски яйца", "Българска шевица"],
    },
    {
      icon: Theater,
      title: "Театрални постановки",
      description: "Децата участват в спектакли и рецитали, които развиват увереността и езиковите умения",
      features: ["Детски театър", "Рецитали", "Ролеви игри"],
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Методи на преподаване</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Съчетаваме традиционни и модерни подходи за ефективно и радостно учене
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {methods.map((method, index) => (
            <Card key={index} className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <method.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-xl text-primary">{method.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{method.description}</p>

                <ul className="space-y-2">
                  {method.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
