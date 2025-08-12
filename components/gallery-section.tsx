"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Expand, Calendar } from "lucide-react"
import Image from "next/image"

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "Всички" },
    { id: "events", name: "События" },
    { id: "classes", name: "Часове" },
    { id: "celebrations", name: "Празници" },
    { id: "workshops", name: "Работилници" },
  ]

  const galleryItems = [
    {
      id: 1,
      title: "Първи учебен ден",
      category: "events",
      date: "15 септември 2024",
      image: "/first-day-bulgarian-children.png",
      description: "Тържествено откриване на новата учебна година",
    },
    {
      id: 2,
      title: "Коледно тържество",
      category: "celebrations",
      date: "20 декември 2023",
      image: "/bulgarian-christmas-children.png",
      description: "Коледна програма с песни и танци",
    },
    {
      id: 3,
      title: "Ден на народните будители",
      category: "celebrations",
      date: "1 ноември 2024",
      image: "/national-awakening-day-bulgarian-students.png",
      description: "Честване на българските просветители",
    },
    {
      id: 4,
      title: "Великденски работилници",
      category: "workshops",
      date: "25 март 2024",
      image: "/easter-workshop-children-bulgarian.png",
      description: "Боядисване на великденски яйца",
    },
    {
      id: 5,
      title: "Мартенички работилница",
      category: "workshops",
      date: "28 февруари 2024",
      image: "/martenitsa-workshop-children.png",
      description: "Изработване на традиционни мартенички",
    },
    {
      id: 6,
      title: "Урок по българска история",
      category: "classes",
      date: "10 октомври 2024",
      image: "/bulgarian-history-lesson-children.png",
      description: "Интерактивен урок за българските царе",
    },
  ]

  const filteredItems =
    selectedCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Галерия</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">Моменти от живота на нашето училище</p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? "bg-primary" : ""}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                  <div className="aspect-square relative overflow-hidden rounded-t-lg">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <Expand className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-primary">
                        {categories.find((cat) => cat.id === item.category)?.name}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-primary mb-2">{item.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4" />
                      {item.date}
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl">
                <div className="aspect-video relative overflow-hidden rounded-lg">
                  <Image src={item.image || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  )
}
