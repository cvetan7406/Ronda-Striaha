import { Navigation } from "@/components/navigation"
import { NewsHeroSection } from "@/components/news-hero-section"
import { NewsArticlesSection } from "@/components/news-articles-section"
import { EventCalendarSection } from "@/components/event-calendar-section"

export default function NewsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <NewsHeroSection />
        <NewsArticlesSection />
        <EventCalendarSection />
      </div>
    </main>
  )
}
