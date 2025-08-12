import { Navigation } from "@/components/navigation"
import { MissionSection } from "@/components/mission-section"
import { PartnershipsSection } from "@/components/partnerships-section"
import { EventsPreviewSection } from "@/components/events-preview-section"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <MissionSection />
      <PartnershipsSection />
      <EventsPreviewSection />
    </main>
  )
}
