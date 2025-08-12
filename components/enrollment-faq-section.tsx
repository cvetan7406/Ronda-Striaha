"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, HelpCircle, Euro, Calendar, FileText, Users } from "lucide-react"
import { useState } from "react"

export function EnrollmentFaqSection() {
  const [openSections, setOpenSections] = useState<string[]>([])

  const toggleSection = (section: string) => {
    setOpenSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const faqCategories = [
    {
      id: "fees",
      title: "Такси и плащания",
      icon: Euro,
      color: "bg-green-500/10 text-green-600",
      questions: [
        {
          question: "Колко струва обучението?",
          answer:
            "Месечната такса е 80 евро за редовни ученици и 60 евро за второ дете от семейството. Включва всички учебни материали и дейности.",
        },
        {
          question: "Има ли еднократни такси?",
          answer:
            "Да, има еднократна такса за записване от 50 евро, която покрива административните разходи и учебните материали за първата година.",
        },
        {
          question: "Кога се плащат таксите?",
          answer:
            "Таксите се плащат месечно до 5-то число на всеки месец. Възможно е и плащане на тримесечие с 5% отстъпка.",
        },
      ],
    },
    {
      id: "deadlines",
      title: "Срокове и дати",
      icon: Calendar,
      color: "bg-blue-500/10 text-blue-600",
      questions: [
        {
          question: "Кога е крайният срок за записване?",
          answer:
            "Записванията за новата учебна година приключват на 15 септември. За второто полугодие - до 15 януари.",
        },
        {
          question: "Кога започва учебната година?",
          answer:
            "Учебната година започва първата неделя на октомври и продължава до края на май, следвайки българския учебен календар.",
        },
        {
          question: "Има ли летни курсове?",
          answer:
            "Да, организираме летни интензивни курсове през юли и август, както и образователни лагери в България.",
        },
      ],
    },
    {
      id: "documents",
      title: "Документи",
      icon: FileText,
      color: "bg-purple-500/10 text-purple-600",
      questions: [
        {
          question: "Какви документи са необходими?",
          answer:
            "Необходими са: копие от свидетелство за раждане, копие от паспорт, медицинска справка (за деца под 12 г.) и академична справка при наличие на предишно образование.",
        },
        {
          question: "Трябва ли документите да са преведени?",
          answer:
            "Документите на гръцки език не се нуждаят от превод. Документи на други езици трябва да са преведени на български или гръцки език.",
        },
        {
          question: "Колко време е валидна медицинската справка?",
          answer: "Медицинската справка трябва да е издадена не по-рано от 3 месеца преди записването.",
        },
      ],
    },
    {
      id: "classes",
      title: "Класове и групи",
      icon: Users,
      color: "bg-orange-500/10 text-orange-600",
      questions: [
        {
          question: "Как се разпределят учениците по групи?",
          answer:
            "Учениците се разпределят според възрастта и нивото на български език. Правим входно тестване за определяне на подходящата група.",
        },
        {
          question: "Колко ученика има в една група?",
          answer: "Групите са малки - максимум 8 ученика, за да осигурим индивидуален подход към всеки ученик.",
        },
        {
          question: "Може ли детето да смени група?",
          answer:
            "Да, възможно е преминаване в друга група при необходимост, след консултация с преподавателите и родителите.",
        },
      ],
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-6 py-2 mb-6">
              <HelpCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Често задавани въпроси</span>
            </div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Всичко, което трябва да знаете</h2>
            <p className="text-lg text-muted-foreground">
              Отговори на най-честите въпроси относно записването и обучението
            </p>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-6">
            {faqCategories.map((category) => (
              <Card key={category.id} className="overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${category.color}`}>
                      <category.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-xl">{category.title}</CardTitle>
                      <Badge variant="outline">{category.questions.length} въпроса</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    {category.questions.map((faq, index) => (
                      <Collapsible
                        key={index}
                        open={openSections.includes(`${category.id}-${index}`)}
                        onOpenChange={() => toggleSection(`${category.id}-${index}`)}
                      >
                        <CollapsibleTrigger className="flex items-center justify-between w-full p-4 text-left bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                          <span className="font-medium">{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              openSections.includes(`${category.id}-${index}`) ? "rotate-180" : ""
                            }`}
                          />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="px-4 pt-4">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </CollapsibleContent>
                      </Collapsible>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact for More Info */}
          <Card className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-8 text-center">
              <h3 className="font-serif font-bold text-2xl mb-4">Имате други въпроси?</h3>
              <p className="text-muted-foreground mb-6">
                Не намерихте отговор на вашия въпрос? Свържете се с нас директно.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Badge variant="outline" className="px-4 py-2">
                  rodnastryaha.school@gmail.com
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  +357 XXX XXX
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
