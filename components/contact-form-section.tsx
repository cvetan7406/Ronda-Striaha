"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, Send, MessageCircle, Phone } from "lucide-react"

export function ContactFormSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl flex items-center gap-3">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  Свържете се с нас
                </CardTitle>
                <p className="text-muted-foreground">Изпратете ни съобщение и ще се свържем с вас възможно най-скоро</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Име *</Label>
                    <Input id="firstName" placeholder="Вашето име" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Фамилия *</Label>
                    <Input id="lastName" placeholder="Вашата фамилия" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Имейл адрес *</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Телефон</Label>
                  <Input id="phone" type="tel" placeholder="+357 XXX XXX" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="topic">Тема на запитването *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Изберете тема" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="enrollment">Записване на ученик</SelectItem>
                      <SelectItem value="curriculum">Учебна програма</SelectItem>
                      <SelectItem value="events">События и дейности</SelectItem>
                      <SelectItem value="fees">Такси и плащания</SelectItem>
                      <SelectItem value="schedule">Разписание</SelectItem>
                      <SelectItem value="other">Друго</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Съобщение *</Label>
                  <Textarea
                    id="message"
                    placeholder="Опишете вашето запитване подробно..."
                    className="min-h-[120px]"
                    required
                  />
                </div>

                <Button className="w-full" size="lg">
                  <Send className="h-4 w-4 mr-2" />
                  Изпрати съобщение
                </Button>
              </CardContent>
            </Card>

            {/* Map and Additional Contact Options */}
            <div className="space-y-6">
              {/* Interactive Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Намерете ни</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Интерактивна карта</p>
                      <p className="text-sm text-muted-foreground">Epaminonda 7, Nicosia 1076</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    Отвори в Google Maps
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Contact Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Бързи опции за контакт</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start bg-transparent" size="lg">
                    <MessageCircle className="h-5 w-5 mr-3 text-green-600" />
                    WhatsApp чат
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent" size="lg">
                    <MessageSquare className="h-5 w-5 mr-3 text-blue-600" />
                    Facebook Messenger
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent" size="lg">
                    <Phone className="h-5 w-5 mr-3 text-primary" />
                    Обади се директно
                  </Button>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Работно време</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Неделя</span>
                      <span className="font-medium">09:00 - 15:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Понеделник - Петък</span>
                      <span className="font-medium">По договаряне</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Събота</span>
                      <span className="font-medium">Затворено</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
