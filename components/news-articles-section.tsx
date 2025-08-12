"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight } from "lucide-react"
import Image from "next/image"

export function NewsArticlesSection() {
  const articles = [
    {
      id: 1,
      title: "Успешно проведен изпит за ниво B2",
      excerpt: "15 ученици от нашето училище успешно издържаха изпита по български език ниво B2",
      date: "28 октомври 2024",
      author: "Мария Петрова",
      category: "Образование",
      image: "/graduation-certificate-bg.png",
      featured: true,
    },
    {
      id: 2,
      title: "Ден на народните будители - тържествено честване",
      excerpt: "Отбелязахме Деня на народните будители с рецитали и изложба за българските просветители",
      date: "1 ноември 2024",
      author: "Калина Панчева",
      category: "Култура",
      image: "/cyrillic-celebration.png",
    },
    {
      id: 3,
      title: "Нови партньорства с български училища в Европа",
      excerpt: "Подписахме споразумения за сътрудничество с български училища в Германия и Великобритания",
      date: "20 октомври 2024",
      author: "Георги Иванов",
      category: "Партньорства",
      image: "/partnership-handshake.png",
    },
    {
      id: 4,
      title: "Мартенички работилница с родители",
      excerpt: "Традиционна работилница за изработване на мартенички преди настъпването на пролетта",
      date: "25 февруари 2024",
      author: "Анна Димитрова",
      category: "Традиции",
      image: "/martenitsa-workshop-children.png",
    },
    {
      id: 5,
      title: "Екскурзия до исторически места в България",
      excerpt: "Организираме летна екскурзия до Велико Търново и Арбанаси за учениците от горните класове",
      date: "15 февруари 2024",
      author: "Петър Стоянов",
      category: "Екскурзии",
      image: "/bulgaria-historical-trip.png",
    },
    {
      id: 6,
      title: "Интервю с българско семейство в Кипър",
      excerpt: "Разговор с родители за важността на запазването на българския език и традиции",
      date: "10 февруари 2024",
      author: "Елена Николова",
      category: "Интервюта",
      image: "/bulgarian-family-interview.png",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Card
              key={article.id}
              className={`border-accent/20 hover:shadow-lg transition-shadow duration-300 ${
                article.featured ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div
                className={`aspect-video relative overflow-hidden rounded-t-lg ${
                  article.featured ? "aspect-[16/10]" : ""
                }`}
              >
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-primary">
                    {article.category}
                  </Badge>
                </div>
              </div>

              <CardHeader className={article.featured ? "p-8" : "p-6"}>
                <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {article.author}
                  </div>
                </div>
                <CardTitle
                  className={`text-primary hover:text-primary/80 transition-colors ${
                    article.featured ? "text-2xl" : "text-lg"
                  }`}
                >
                  {article.title}
                </CardTitle>
              </CardHeader>

              <CardContent className={article.featured ? "px-8 pb-8" : "px-6 pb-6"}>
                <p
                  className={`text-muted-foreground leading-relaxed mb-4 ${article.featured ? "text-base" : "text-sm"}`}
                >
                  {article.excerpt}
                </p>
                <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                  Прочетете повече
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
