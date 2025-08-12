import { Navigation } from "@/components/navigation"
import { ContactHeroSection } from "@/components/contact-hero-section"
import { ContactFormSection } from "@/components/contact-form-section"

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <ContactHeroSection />
        <ContactFormSection />
      </div>
    </main>
  )
}
