"use client"

import { useLanguage } from "@/lib/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, BookOpen, Award } from "lucide-react"

export function MissionSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Mission Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-6 py-2 mb-6">
              <Heart className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">{t("school.director")}</span>
            </div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-6">{t("mission.title")}</h2>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground max-w-3xl mx-auto">
              {t("mission.text")}
            </p>
          </div>

          {/* Students Section */}
          <Card className="mb-12 overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-2xl">{t("students.title")}</h3>
              </div>

              <p className="text-lg leading-relaxed mb-8 text-muted-foreground">{t("students.text")}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/20">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-medium">{t("students.dances")}</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/20">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-medium">{t("students.traditions")}</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/20">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-medium">{t("students.history")}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Education Achievements */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-2xl">{t("education.title")}</h3>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center gap-4 p-6 rounded-lg bg-muted/50">
                  <Badge variant="secondary" className="w-fit">
                    2018/2019
                  </Badge>
                  <p className="text-muted-foreground">{t("education.preparation")}</p>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-4 p-6 rounded-lg bg-primary/5">
                  <Badge className="w-fit">2019</Badge>
                  <p className="text-muted-foreground">{t("education.exam")}</p>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-4 p-6 rounded-lg bg-muted/50">
                  <Badge variant="outline" className="w-fit">
                    МОН
                  </Badge>
                  <p className="text-muted-foreground">{t("education.curriculum")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Training Methods */}
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-2xl">{t("training.title")}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{t("training.methods")}</p>
                  <p className="text-muted-foreground leading-relaxed">{t("training.groups")}</p>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{t("training.ages")}</p>
                  <p className="text-muted-foreground leading-relaxed">{t("training.remote")}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
