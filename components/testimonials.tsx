import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Manager",
      content:
        "The Clarity Bootcamp completely transformed how I approach my goals. I finally have a clear roadmap for my career and personal life.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Entrepreneur",
      content:
        "DSO Growth Hub gave me the tools and community support I needed to launch my business. The productivity techniques alone were worth it.",
      rating: 5,
    },
    {
      name: "Aisha Okafor",
      role: "Software Developer",
      content:
        "I was struggling with work-life balance until I joined this community. The resources and support have been life-changing.",
      rating: 5,
    },
    {
      name: "David Thompson",
      role: "Teacher",
      content:
        "The leadership program helped me become a better educator and mentor. My students have noticed the positive change in my approach.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">What Our Community Says</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Real stories from real people who have transformed their lives through our programs and community support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.content}"</blockquote>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
