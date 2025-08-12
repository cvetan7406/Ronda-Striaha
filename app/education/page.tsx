import { Navigation } from "@/components/navigation"
import { CurriculumSection } from "@/components/curriculum-section"
import { AchievementsSection } from "@/components/achievements-section"
import { TeachingMethodsSection } from "@/components/teaching-methods-section"

export default function EducationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Образование</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                В „Родна стряха" образованието съчетава традиционни и модерни методи. Работим с грижа за всяко дете – и
                най-важното: с любов.
              </p>
            </div>
          </div>
        </section>
        <CurriculumSection />
        <AchievementsSection />
        <TeachingMethodsSection />
      </div>
    </main>
  )
}
