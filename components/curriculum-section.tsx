"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Award } from "lucide-react"

export function CurriculumSection() {
  const ageGroups = [
    {
      title: "Предучилищна възраст",
      age: "4-6 години",
      description: "Игрово обучение на български език чрез песни, приказки и творчески дейности",
      subjects: ["Български език", "Народни песни", "Рисуване", "Занаяти"],
      icon: Users,
    },
    {
      title: "Начално образование",
      age: "7-10 години",
      description: "Основи на четенето и писането, българска история и география",
      subjects: ["Български език и литература", "История на България", "География", "Музика"],
      icon: BookOpen,
    },
    {
      title: "Основно образование",
      age: "11-14 години",
      description: "Задълбочено изучаване на българската култура и подготовка за сертификати",
      subjects: ["Литература", "История", "Културно наследство", "Подготовка за B2"],
      icon: Award,
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Учебна програма</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Структурирано обучение по възрастови групи с акцент върху българската култура
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ageGroups.map((group, index) => (
            <Card key={index} className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <group.icon className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant="outline" className="border-primary/20 text-primary">
                    {group.age}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-primary">{group.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{group.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-primary text-sm">Предмети:</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.subjects.map((subject, subIndex) => (
                      <Badge key={subIndex} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
