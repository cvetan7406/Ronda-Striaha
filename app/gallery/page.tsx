import { Navigation } from "@/components/navigation"
import { GallerySection } from "@/components/gallery-section"

export default function GalleryPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Галерия</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Разгледайте моментите от живота на нашето училище - празници, уроци, работилници и много други
                незабравими спомени
              </p>
            </div>
          </div>
        </section>
        <GallerySection />
      </div>
    </main>
  )
}
