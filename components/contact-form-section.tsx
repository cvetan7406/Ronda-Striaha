"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send } from "lucide-react"
import { MapPin } from "lucide-react"

export function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Свържете се с нас</CardTitle>
              <p className="text-muted-foreground">Изпратете ни съобщение и ще се свържем с вас възможно най-скоро</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Име *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Имейл *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Телефон</Label>
                  <Input id="phone" value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Тема *</Label>
                  <Select onValueChange={(value) => handleChange("subject", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Изберете тема" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="enrollment">Записване</SelectItem>
                      <SelectItem value="information">Информация</SelectItem>
                      <SelectItem value="events">События</SelectItem>
                      <SelectItem value="partnership">Партньорство</SelectItem>
                      <SelectItem value="other">Друго</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Съобщение *</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  <Send className="mr-2 h-4 w-4" />
                  Изпрати съобщение
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Map and Additional Info */}
          <div className="space-y-8">
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Как да ни намерите</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-12 w-12 mx-auto mb-2" />
                    <p>Интерактивна карта</p>
                    <p className="text-sm">Epaminonda 7, Nicosia 1076, Cyprus</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Училището се намира в центъра на Никозия, лесно достъпно с обществен транспорт. Има паркинг в близост
                  до сградата.
                </p>
              </CardContent>
            </Card>

            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Често задавани въпроси</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-primary mb-2">Кога са часовете?</h4>
                  <p className="text-sm text-muted-foreground">
                    Часовете се провеждат в събота и неделя от 9:00 до 13:00 часа.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Какви са таксите?</h4>
                  <p className="text-sm text-muted-foreground">
                    Месечната такса е 50 евро на дете. Включва всички учебни материали.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Има ли възрастови ограничения?</h4>
                  <p className="text-sm text-muted-foreground">
                    Приемаме деца от 4 до 14 години в различни възрастови групи.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
