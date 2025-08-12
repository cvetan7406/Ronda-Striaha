import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { QuickInfoSection } from "@/components/quick-info-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <QuickInfoSection />
    </main>
  )
}
