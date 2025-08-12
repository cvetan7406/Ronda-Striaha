"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, GraduationCap, Scale, Users } from "lucide-react"

export function PartnershipsSection() {
  const { t } = useLanguage()

  const universities = [
    "Софийски университет",
    "Пловдивски университет",
    "Университет по телекомуникации и пощи",
    "Благоевградски университет",
    "Великотърновски университет",
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">{t("partnerships.title")}</h2>
            <p className="text-lg text-muted-foreground">Подкрепяни от водещи институции в България и чужбина</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Government Support */}
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="font-serif">Институционална подкрепа</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5">
                  <Badge className="shrink-0">МОН</Badge>
                  <span className="text-sm">{t("partnerships.ministry")}</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Badge variant="secondary" className="shrink-0">
                    АБУЧЖ
                  </Badge>
                  <span className="text-sm">{t("partnerships.association")}</span>
                </div>
              </CardContent>
            </Card>

            {/* Legal Foundation */}
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <Scale className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="font-serif">{t("legal.title")}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{t("legal.text")}</p>
              </CardContent>
            </Card>
          </div>

          {/* Universities */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="font-serif">Университетски партньори</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {universities.map((university, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-accent/20">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span className="text-sm font-medium">{university}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span className="text-sm">{t("partnerships.universities")}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
