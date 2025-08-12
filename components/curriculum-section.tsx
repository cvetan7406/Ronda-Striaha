"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { BookOpen, Users, GraduationCap, Download, ChevronDown, Target } from "lucide-react"
import { useState } from "react"

export function CurriculumSection() {
  const { t } = useLanguage()
  const [openSections, setOpenSections] = useState<string[]>([])

  const toggleSection = (section: string) => {
    setOpenSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const ageGroups = [
    {
      id: "preschool",
      title: "Предучилищна възраст",
      subtitle: "4-6 години",
      icon: Users,
      color: "bg-pink-500/10 text-pink-600 border-pink-200",
      description: "Игрово обучение с фокус върху основните езикови умения",
      subjects: [
        "Първи стъпки в българския език",
        "Български детски песни и стихчета",
        "Традиционни игри и забавления",
        "Основи на българската култура",
      ],
      goals: ["Развитие на слуховото възприятие", "Обогатяване на речника", "Запознаване с българските традиции"],
    },
    {
      id: "primary",
      title: "Начално образование",
      subtitle: "1-4 клас",
      icon: BookOpen,
      color: "bg-blue-500/10 text-blue-600 border-blue-200",
      description: "Системно изучаване на българския език и основи на културата",
      subjects: [
        "Български език и литература",
        "Българска история - основи",
        "География на България",
        "Народни песни и танци",
        "Традиции и обичаи",
      ],
      goals: ["Четене и писане на кирилица", "Основни граматически правила", "Познаване на българската история"],
    },
    {
      id: "secondary",
      title: "Прогимназиално образование",
      subtitle: "5-8 клас",
      icon: GraduationCap,
      color: "bg-green-500/10 text-green-600 border-green-200",
      description: "Задълбочено изучаване и подготовка за сертификация",
      subjects: [
        "Българска литература",
        "История на България",
        "Българска география",
        "Културно наследство",
        "Подготовка за B2 изпит",
      ],
      goals: ["Свободно владеене на езика", "Познаване на литературата", "Подготовка за университет"],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Учебна програма</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t("education.curriculum")}</p>
          </div>

          {/* Age Groups */}
          <div className="space-y-6">
            {ageGroups.map((group) => (
              <Card key={group.id} className="overflow-hidden">
                <Collapsible open={openSections.includes(group.id)} onOpenChange={() => toggleSection(group.id)}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div
                            className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${group.color}`}
                          >
                            <group.icon className="h-6 w-6" />
                          </div>
                          <div className="text-left">
                            <CardTitle className="font-serif text-xl">{group.title}</CardTitle>
                            <Badge variant="outline" className="mt-1">
                              {group.subtitle}
                            </Badge>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${openSections.includes(group.id) ? "rotate-180" : ""}`}
                        />
                      </div>
                      <p className="text-muted-foreground text-left mt-2">{group.description}</p>
                    </CardHeader>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Subjects */}
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <BookOpen className="h-5 w-5 text-primary" />
                            <h4 className="font-semibold">Учебни предмети</h4>
                          </div>
                          <div className="space-y-2">
                            {group.subjects.map((subject, index) => (
                              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                <span className="text-sm">{subject}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Goals */}
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <Target className="h-5 w-5 text-primary" />
                            <h4 className="font-semibold">Учебни цели</h4>
                          </div>
                          <div className="space-y-2">
                            {group.goals.map((goal, index) => (
                              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-primary/5">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                <span className="text-sm">{goal}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Download Section */}
                      <div className="mt-6 p-4 rounded-lg bg-accent/20 border border-accent/30">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Download className="h-5 w-5 text-primary" />
                            <div>
                              <h5 className="font-medium">Учебен план {group.subtitle}</h5>
                              <p className="text-sm text-muted-foreground">Подробна програма и материали</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Изтегли
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
