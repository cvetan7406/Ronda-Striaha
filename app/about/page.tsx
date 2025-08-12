import { Navigation } from "@/components/navigation"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">За нас</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Училище „Родна стряха" е основано през 2004 г. с мисията да запази българския език и културната
                идентичност сред нашите деца в Кипър. Днес сме най-голямото българско училище на острова и гордо
                издигаме знамето на знанието, традицията и духовността.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
