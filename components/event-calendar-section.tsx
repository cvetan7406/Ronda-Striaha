"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Users } from "lucide-react"

export function EventCalendarSection() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Коледно тържество",
      date: "2024-12-15",
      time: "18:00",
      location: "Училищна зала",
      description: "Традиционно коледно тържество с песни, танци и театрални постановки от всички възрастови групи",
      type: "Празник",
      attendees: 80,
    },
    {
      id: 2,
      title: "Родителска среща",
      date: "2024-11-20",
      time: "19:00",
      location: "Класна стая 1",
      description: "Обсъждане на учебния прогрес и планиране на коледните дейности",
      type: "Среща",
      attendees: 25,
    },
    {
      id: 3,
      title: "Мартенички работилница",
      date: "2025-02-25",
      time: "16:00",
      location: "Творческа стая",
      description: "Изработване на традиционни мартенички заедно с родители и деца",
      type: "Работилница",
      attendees: 40,
    },
    {
      id: 4,
      title: "Великденски работилници",
      date: "2025-04-10",
      time: "15:00",
      location: "Училищен двор",
      description: "Боядисване на великденски яйца и изработване на великденски украси",
      type: "Работилница",
      attendees: 60,
    },
  ]

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("bg-BG", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Календар на събитията</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Не пропускайте важните събития от живота на училището
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {upcomingEvents.map((event) => (
            <Card key={event.id} className="border-accent/20 hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="border-primary/20 text-primary">
                    {event.type}
                  </Badge>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {event.attendees} участници
                  </div>
                </div>
                <CardTitle className="text-xl text-primary">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {formatDate(event.date)}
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

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{event.description}</p>

                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                >
                  Добави в календара
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
