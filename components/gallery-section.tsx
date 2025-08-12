"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Camera, ImageIcon, Palette, Eye, Download } from "lucide-react"
import { useState } from "react"

export function GallerySection() {
  const [selectedAlbum, setSelectedAlbum] = useState("all")

  const albums = [
    {
      id: "first-day",
      title: "Първи учебен ден",
      description: "Вълнуващи моменти от началото на учебната година",
      count: 45,
      cover: "/first-day-bulgarian-children.png",
      category: "Събития",
    },
    {
      id: "christmas",
      title: "Коледно тържество",
      description: "Магията на българската Коледа в нашето училище",
      count: 62,
      cover: "/bulgarian-christmas-children.png",
      category: "Празници",
    },
    {
      id: "awakening",
      title: "Ден на народните будители",
      description: "Почит към българските възрожденци",
      count: 38,
      cover: "/national-awakening-day-bulgarian-students.png",
      category: "Национални",
    },
    {
      id: "easter",
      title: "Великденски работилници",
      description: "Боядисване на яйца и великденски традиции",
      count: 54,
      cover: "/easter-workshop-children-bulgarian.png",
      category: "Работилници",
    },
    {
      id: "classroom",
      title: "Виртуална обиколка",
      description: "360° панорама на нашите класни стаи",
      count: 8,
      cover: "/placeholder.svg?height=300&width=400",
      category: "Виртуални",
      special: true,
    },
    {
      id: "student-art",
      title: "Нашето изкуство",
      description: "Рисунки, стихове и проекти на учениците",
      count: 127,
      cover: "/placeholder.svg?height=300&width=400",
      category: "Творчество",
    },
  ]

  const categories = ["Всички", "Събития", "Празници", "Национални", "Работилници", "Виртуални", "Творчество"]

  const filteredAlbums =
    selectedAlbum === "all"
      ? albums
      : albums.filter((album) => album.category.toLowerCase() === selectedAlbum.toLowerCase())

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Галерия</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Спомени от най-важните моменти в живота на нашето училище
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={
                  selectedAlbum === (category === "Всички" ? "all" : category.toLowerCase()) ? "default" : "outline"
                }
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
                onClick={() => setSelectedAlbum(category === "Всички" ? "all" : category.toLowerCase())}
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Albums Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredAlbums.map((album) => (
              <Card key={album.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative h-64">
                  <img
                    src={album.cover || "/placeholder.svg"}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="secondary" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Разгледай
                    </Button>
                  </div>
                  <Badge variant={album.special ? "default" : "secondary"} className="absolute top-3 left-3">
                    {album.category}
                  </Badge>
                  <Badge variant="outline" className="absolute top-3 right-3 bg-white/90">
                    {album.count} снимки
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <CardTitle className="font-serif text-lg mb-2">{album.title}</CardTitle>
                  <p className="text-muted-foreground text-sm mb-4">{album.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Camera className="h-3 w-3" />
                      <span>{album.count} снимки</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="h-3 w-3 mr-1" />
                      Изтегли
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Student Art Showcase */}
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <CardHeader className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-500 text-white mb-4">
                <Palette className="h-8 w-8" />
              </div>
              <CardTitle className="font-serif text-2xl">Нашето изкуство</CardTitle>
              <p className="text-muted-foreground">Творби на нашите талантливи ученици</p>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden">
                    <img
                      src={`/placeholder.svg?height=200&width=200&query=student artwork drawing ${i} bulgarian children`}
                      alt={`Ученическо творчество ${i}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
              <div className="text-center">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Виж всички творби
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
