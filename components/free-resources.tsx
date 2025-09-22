import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, BookOpen, Video, FileText } from "lucide-react"
import Link from "next/link"

export function FreeResources() {
  const resources = [
    {
      icon: Download,
      title: "Clarity Starter Kit",
      description:
        "A comprehensive guide with worksheets, templates, and exercises to help you gain clarity on your life goals.",
      type: "PDF Guide",
      featured: true,
    },
    {
      icon: Video,
      title: "Productivity Masterclass",
      description: "Free video series covering the fundamentals of productivity and time management.",
      type: "Video Series",
      featured: false,
    },
    {
      icon: BookOpen,
      title: "Growth Mindset Workbook",
      description: "Interactive workbook to help you develop and maintain a growth-oriented mindset.",
      type: "Workbook",
      featured: false,
    },
    {
      icon: FileText,
      title: "Goal Setting Template",
      description: "Proven template for setting and tracking meaningful goals that align with your values.",
      type: "Template",
      featured: false,
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Free Resources</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Start your growth journey today with our collection of free resources designed to help you build clarity and
            momentum.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.map((resource, index) => (
            <Card
              key={index}
              className={`border-border hover:shadow-lg transition-all duration-300 ${
                resource.featured ? "ring-2 ring-accent shadow-lg" : ""
              }`}
            >
              <CardHeader className="text-center">
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-full mx-auto mb-4 ${
                    resource.featured ? "bg-accent/10" : "bg-primary/10"
                  }`}
                >
                  <resource.icon className={`h-8 w-8 ${resource.featured ? "text-accent" : "text-primary"}`} />
                </div>
                <CardTitle className="font-serif text-lg text-foreground">{resource.title}</CardTitle>
                <div className="text-sm text-muted-foreground">{resource.type}</div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">{resource.description}</p>
                <Button
                  className={`w-full ${
                    resource.featured
                      ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                      : "bg-primary hover:bg-primary/90 text-primary-foreground"
                  }`}
                  asChild
                >
                  <Link href="/resources">Download Free</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Get the Complete Clarity Starter Kit</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our most popular free resource includes everything you need to start your personal development journey
              with confidence and clarity.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-3" asChild>
              <Link href="/resources">
                <Download className="mr-2 h-5 w-5" />
                Download Now - It's Free!
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
