"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Monitor, Heart, Gamepad2, Music, Palette } from "lucide-react"

export function TeachingMethodsSection() {
  const { t } = useLanguage()

  const methods = [
    {
      icon: Users,
      title: "Малки групи",
      description: t("training.groups"),
      color: "bg-blue-500/10 text-blue-600",
      features: ["До 8 ученика в група", "Индивидуално внимание", "Персонализиран подход"],
    },
    {
      icon: Gamepad2,
      title: "Интерактивни методи",
      description: t("training.methods"),
      color: "bg-green-500/10 text-green-600",
      features: ["Образователни игри", "Дигитални инструменти", "Практически упражнения"],
    },
    {
      icon: Monitor,
      title: "Дистанционно обучение",
      description: t("training.remote"),
      color: "bg-purple-500/10 text-purple-600",
      features: ["Онлайн платформа", "Гъвкаво разписание", "Достъпност за всички"],
    },
    {
      icon: Heart,
      title: "С любов и грижа",
      description: "Всеки ученик е важен за нас",
      color: "bg-red-500/10 text-red-600",
      features: ["Емоционална подкрепа", "Позитивна среда", "Семейна атмосфера"],
    },
    {
      icon: Music,
      title: "Култура и традиции",
      description: "Запазване на българското наследство",
      color: "bg-orange-500/10 text-orange-600",
      features: ["Народни песни", "Традиционни танци", "Празници и обичаи"],
    },
    {
      icon: Palette,
      title: "Творчески дейности",
      description: "Развитие на таланта и креативността",
      color: "bg-pink-500/10 text-pink-600",
      features: ["Художествени работилници", "Театрални постановки", "Литературни конкурси"],
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">{t("training.title")}</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Съвременни педагогически подходи, съчетани с традиционни ценности
            </p>
          </div>

          {/* Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {methods.map((method, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${method.color} mb-4`}
                  >
                    <method.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">{method.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    {method.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Age Groups Summary */}
          <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="font-serif font-bold text-2xl mb-4">Възрастови групи</h3>
                <p className="text-muted-foreground">{t("training.ages")}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 rounded-lg bg-white/50">
                  <Badge className="mb-3">4-6 години</Badge>
                  <h4 className="font-semibold mb-2">Предучилищна</h4>
                  <p className="text-sm text-muted-foreground">Игрово обучение и първи стъпки</p>
                </div>
                <div className="text-center p-6 rounded-lg bg-white/50">
                  <Badge className="mb-3">1-8 клас</Badge>
                  <h4 className="font-semibold mb-2">Училищна възраст</h4>
                  <p className="text-sm text-muted-foreground">Системно изучаване на езика</p>
                </div>
                <div className="text-center p-6 rounded-lg bg-white/50">
                  <Badge className="mb-3">12 клас+</Badge>
                  <h4 className="font-semibold mb-2">Кандидат-студенти</h4>
                  <p className="text-sm text-muted-foreground">Подготовка за университет</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
