import { Navigation } from "@/components/navigation"
import { GallerySection } from "@/components/gallery-section"

export default function GalleryPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="py-20 bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-6 text-foreground">Галерия</h1>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground max-w-3xl mx-auto">
              Разгледайте най-хубавите моменти от живота на нашето училище
            </p>
          </div>
        </div>
      </div>
      <GallerySection />
    </main>
  )
}
