"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail } from "lucide-react"

export function ContactHeroSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif font-bold text-4xl md:text-5xl mb-6 text-foreground">{t("nav.contact")}</h1>
          <p className="text-lg md:text-xl leading-relaxed text-muted-foreground max-w-3xl mx-auto mb-12">
            Свържете се с нас за всякакви въпроси относно записването, учебната програма или дейностите на училището
          </p>

          {/* Quick Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Адрес</h3>
                <p className="text-muted-foreground text-sm">
                  Epaminonda 7<br />
                  Nicosia 1076, Cyprus
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Имейл</h3>
                <p className="text-muted-foreground text-sm">rodnastryaha.school@gmail.com</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Телефон</h3>
                <p className="text-muted-foreground text-sm">+357 XXX XXX</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
