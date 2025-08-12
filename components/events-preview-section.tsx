"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Sparkles, Gift, BookOpen, Flag, Plane } from "lucide-react"
import Link from "next/link"

export function EventsPreviewSection() {
  const { t } = useLanguage()

  const events = [
    {
      icon: Sparkles,
      title: t("events.survachki"),
      description: "Традиционна работилница за изработване на сурвачки",
      color: "bg-red-500/10 text-red-600",
    },
    {
      icon: Gift,
      title: t("events.christmas"),
      description: "Коледно тържество с песни, танци и подаръци",
      color: "bg-green-500/10 text-green-600",
    },
    {
      icon: BookOpen,
      title: t("events.martenitsa"),
      description: "Мартенски и великденски работилници",
      color: "bg-pink-500/10 text-pink-600",
    },
    {
      icon: Flag,
      title: t("events.literacy"),
      description: "Празнуване на българската писменост и култура",
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Calendar,
      title: t("events.national"),
      description: "Отбелязване на важни национални дати",
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      icon: Plane,
      title: t("events.trips"),
      description: "Образователни пътувания до България",
      color: "bg-orange-500/10 text-orange-600",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">{t("events.title")}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Богата програма от културни събития и образователни дейности през цялата година
            </p>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {events.map((event, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-3">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${event.color} mb-3`}>
                    <event.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Button asChild size="lg" className="px-8">
              <Link href="/news">{t("nav.news")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
