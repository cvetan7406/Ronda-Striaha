import { Navigation } from "@/components/navigation"
import { EnrollmentHeroSection } from "@/components/enrollment-hero-section"
import { EnrollmentFormSection } from "@/components/enrollment-form-section"
import { EnrollmentFaqSection } from "@/components/enrollment-faq-section"

export default function EnrollmentPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <EnrollmentHeroSection />
      <EnrollmentFormSection />
      <EnrollmentFaqSection />
    </main>
  )
}
