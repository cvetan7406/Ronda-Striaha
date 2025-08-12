"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactHeroSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Контакти</h1>
          <p className="text-lg text-muted-foreground">
            Свържете се с нас за повече информация или за записване на вашето дете
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">Адрес</h3>
              <p className="text-sm text-muted-foreground">
                Epaminonda 7<br />
                Nicosia 1076
                <br />
                Cyprus
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">Телефон</h3>
              <p className="text-sm text-muted-foreground">+357 99 123 456</p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">Имейл</h3>
              <p className="text-sm text-muted-foreground">rodnastryaha.school@gmail.com</p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-lg transition-shadow duration-300 text-center">
            <CardContent className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-primary mb-2">Работно време</h3>
              <p className="text-sm text-muted-foreground">
                Събота: 9:00 - 13:00
                <br />
                Неделя: 9:00 - 13:00
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
