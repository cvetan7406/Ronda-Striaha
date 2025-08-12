"use client"

import { Badge } from "@/components/ui/badge"
import { Calendar, User } from "lucide-react"

export function NewsHeroSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Новини и събития</h1>
            <p className="text-lg text-muted-foreground">Следете най-новите събития от живота на нашето училище</p>
          </div>

          {/* Featured Article */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <div className="text-center text-primary">
                <Calendar className="h-16 w-16 mx-auto mb-4" />
                <p className="text-lg font-medium">Коледно тържество 2024</p>
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <Badge variant="secondary">Празник</Badge>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  15 декември 2024
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  Калина Панчева
                </div>
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4">Подготовка за коледното тържество в пълен ход</h2>
              <p className="text-muted-foreground leading-relaxed">
                Децата от всички възрастови групи активно се подготвят за традиционното коледно тържество. Очакват ни
                песни, танци, театрални постановки и много изненади. Родителите са поканени да се присъединят към
                празника на 15 декември от 18:00 часа.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
