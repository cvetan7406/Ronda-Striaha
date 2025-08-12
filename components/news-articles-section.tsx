"use client"

import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight, ExternalLink } from "lucide-react"

export function NewsArticlesSection() {
  const articles = [
    {
      id: 1,
      title: "Коледен празник 2024 - Магията на българските традиции",
      excerpt:
        "Нашите ученици представиха прекрасна коледна програма с традиционни песни, танци и театрални постановки.",
      date: "15 декември 2024",
      author: "Калина Панчева",
      category: "Празници",
      image: "/bulgarian-christmas-school.png",
      featured: true,
    },
    {
      id: 2,
      title: "Интервю с родители: Защо избрахме българското училище",
      excerpt: "Семейство Петрови споделят своя опит и причините да запишат детето си в 'Родна стряха'.",
      date: "8 декември 2024",
      author: "Мария Димитрова",
      category: "Интервюта",
      image: "/bulgarian-family-interview.png",
      featured: false,
    },
    {
      id: 3,
      title: "Ден на славянската писменост - Празник на буквите",
      excerpt: "Учениците отбелязаха 24 май с рецитали, изложба и викторина за Кирил и Методий.",
      date: "24 май 2024",
      author: "Анна Стоянова",
      category: "Образование",
      image: "/cyrillic-celebration.png",
      featured: false,
    },
    {
      id: 4,
      title: "Екскурзия до България - Връзката с родината",
      excerpt: "Група от 25 ученици посетиха исторически места в България по програма 'Еразъм+'.",
      date: "15 април 2024",
      author: "Георги Николов",
      category: "Екскурзии",
      image: "/bulgaria-historical-trip.png",
      featured: false,
    },
    {
      id: 5,
      title: "Мартенски работилници - Традицията продължава",
      excerpt: "Деца и родители заедно изработиха мартеници и се запознаха с българските пролетни обичаи.",
      date: "1 март 2024",
      author: "Елена Георгиева",
      category: "Работилници",
      image: "/martenitsa-workshop-children.png",
      featured: false,
    },
    {
      id: 6,
      title: "Успехи в B2 изпитите - Гордост за училището",
      excerpt: "15 ученици успешно издържаха изпита за ниво B2 по български език в партньорство със СУ.",
      date: "20 юни 2024",
      author: "Калина Панчева",
      category: "Постижения",
      image: "/graduation-certificate-bg.png",
      featured: false,
    },
  ]

  const categories = ["Всички", "Празници", "Интервюта", "Образование", "Екскурзии", "Работилници", "Постижения"]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={category === "Всички" ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Featured Article */}
          <Card className="mb-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={articles[0].image || "/placeholder.svg"}
                  alt={articles[0].title}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 left-4">Актуално</Badge>
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <Badge variant="outline" className="w-fit mb-3">
                  {articles[0].category}
                </Badge>
                <CardTitle className="font-serif text-2xl mb-4">{articles[0].title}</CardTitle>
                <p className="text-muted-foreground mb-6 leading-relaxed">{articles[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{articles[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{articles[0].author}</span>
                  </div>
                </div>
                <Button className="w-fit">
                  Прочети повече
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </div>
          </Card>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {articles.slice(1).map((article) => (
              <Card key={article.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge variant="secondary" className="absolute top-3 left-3">
                    {article.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <CardTitle className="font-serif text-lg mb-3 line-clamp-2">{article.title}</CardTitle>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{article.author}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="p-0 h-auto">
                    Прочети повече
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Facebook Integration */}
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500 text-white mb-6">
                <ExternalLink className="h-8 w-8" />
              </div>
              <h3 className="font-serif font-bold text-2xl mb-4">Последвайте ни във Facebook</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Бъдете в крак с всички новини, събития и моменти от живота на училището в нашата Facebook страница.
              </p>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Отиди към Facebook
                <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
