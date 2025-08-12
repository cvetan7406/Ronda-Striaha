"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function EventsPreviewSection() {
  const { t } = useLanguage()

  const upcomingEvents = [
    {
      title: "Коледно тържество",
      date: "15 декември 2024",
      time: "18:00",
      location: "Училищна зала",
      description: "Традиционно коледно тържество с песни, танци и театрални постановки",
      type: "Празник",
    },
    {
      title: "Ден на народните будители",
      date: "1 ноември 2024",
      time: "17:00",
      location: "Културен център",
      description: "Честване на българските просветители с рецитали и изложба",
      type: "Културно",
    },
    {
      title: "Мартенички работилница",
      date: "25 февруари 2025",
      time: "16:00",
      location: "Класна стая 1",
      description: "Изработване на традиционни мартенички с родители и деца",
      type: "Работилница",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">{t("events.title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Присъединете се към нашите събития и празници
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {upcomingEvents.map((event, index) => (
            <Card key={index} className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="border-primary/20 text-primary">
                    {event.type}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-primary">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {event.location}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/news">
              Всички събития
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
