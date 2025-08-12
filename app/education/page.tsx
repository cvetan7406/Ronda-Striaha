import { Navigation } from "@/components/navigation"
import { CurriculumSection } from "@/components/curriculum-section"
import { AchievementsSection } from "@/components/achievements-section"
import { TeachingMethodsSection } from "@/components/teaching-methods-section"

export default function EducationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <CurriculumSection />
      <AchievementsSection />
      <TeachingMethodsSection />
    </main>
  )
}
