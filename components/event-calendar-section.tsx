"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Plus, ExternalLink } from "lucide-react"

export function EventCalendarSection() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Мартенски работилници",
      date: "1 март 2025",
      time: "10:00 - 12:00",
      location: "Класна стая 1",
      description: "Изработване на мартеници и запознаване с пролетните традиции",
      category: "Работилница",
      color: "bg-pink-500/10 text-pink-600 border-pink-200",
    },
    {
      id: 2,
      title: "Ден на славянската писменост",
      date: "24 май 2025",
      time: "09:00 - 15:00",
      location: "Главна зала",
      description: "Празнуване на българската писменост с рецитали и изложби",
      category: "Празник",
      color: "bg-blue-500/10 text-blue-600 border-blue-200",
    },
    {
      id: 3,
      title: "Летен лагер в България",
      date: "15-25 юли 2025",
      time: "Цял ден",
      location: "София, България",
      description: "Образователно пътуване с посещение на исторически места",
      category: "Екскурзия",
      color: "bg-green-500/10 text-green-600 border-green-200",
    },
    {
      id: 4,
      title: "Родителска среща",
      date: "15 април 2025",
      time: "18:00 - 20:00",
      location: "Онлайн",
      description: "Обсъждане на учебния прогрес и планове за новата година",
      category: "Среща",
      color: "bg-purple-500/10 text-purple-600 border-purple-200",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Предстоящи събития</h2>
            <p className="text-lg text-muted-foreground">Не пропускайте важните моменти от живота на училището</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Events List */}
            <div className="lg:col-span-2 space-y-6">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className={`border-l-4 ${event.color}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <Badge variant="outline" className="mb-2">
                          {event.category}
                        </Badge>
                        <CardTitle className="font-serif text-xl mb-2">{event.title}</CardTitle>
                        <p className="text-muted-foreground text-sm">{event.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Plus className="h-3 w-3 mr-1" />
                        Добави в календар
                      </Button>
                      <Button size="sm" variant="ghost">
                        Повече информация
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Calendar Widget */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Календар
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold mb-2">Март 2025</div>
                    <div className="grid grid-cols-7 gap-1 text-xs mb-4">
                      {["П", "В", "С", "Ч", "П", "С", "Н"].map((day) => (
                        <div key={day} className="p-1 font-medium text-muted-foreground">
                          {day}
                        </div>
                      ))}
                      {Array.from({ length: 31 }, (_, i) => (
                        <div
                          key={i + 1}
                          className={`p-1 text-center rounded ${
                            i + 1 === 1 ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                          }`}
                        >
                          {i + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Абонирай се за новини</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Получавайте седмичен бюлетин с новини и събития от училището.
                  </p>
                  <Button className="w-full">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Абонирай се
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-accent/20 to-primary/10">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif font-bold mb-2">Споделете вашите снимки</h3>
                  <p className="text-sm text-muted-foreground mb-4">Изпратете ни снимки от училищните събития</p>
                  <Button variant="outline" size="sm">
                    Изпрати снимка
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
