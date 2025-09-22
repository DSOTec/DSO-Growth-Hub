import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CoreValues } from "@/components/core-values"
import { FeaturedPrograms } from "@/components/featured-programs"
import { FreeResources } from "@/components/free-resources"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CoreValues />
      <FeaturedPrograms />
      <FreeResources />
      <Testimonials />
      <Footer />
    </main>
  )
}
