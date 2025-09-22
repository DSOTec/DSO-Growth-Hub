import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Users, Target, Heart } from "lucide-react"

export function CoreValues() {
  const values = [
    {
      icon: Lightbulb,
      title: "Clarity",
      description: "We help you gain crystal-clear vision of your goals and the path to achieve them.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Build meaningful connections with like-minded individuals on similar growth journeys.",
    },
    {
      icon: Target,
      title: "Purpose",
      description: "Discover and align with your true purpose to create lasting, meaningful change.",
    },
    {
      icon: Heart,
      title: "Impact",
      description: "Make a positive difference in your life and the lives of those around you.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            These principles guide everything we do and shape the transformative experience we create for our community
            members.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
