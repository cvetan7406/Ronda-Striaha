import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { QuickInfoSection } from "@/components/quick-info-section"
import { MissionSection } from "@/components/mission-section"
import { PartnershipsSection } from "@/components/partnerships-section"
import { EventsPreviewSection } from "@/components/events-preview-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <QuickInfoSection />
      <MissionSection />
      <PartnershipsSection />
      <EventsPreviewSection />
    </main>
  )
}
