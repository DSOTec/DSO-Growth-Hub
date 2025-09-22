import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users } from "lucide-react"
import Link from "next/link"

export function FeaturedPrograms() {
  const programs = [
    {
      title: "Clarity Bootcamp",
      description:
        "A comprehensive 30-day program to help you gain crystal-clear vision of your life goals and create an actionable roadmap.",
      duration: "30 days",
      participants: "25 max",
      nextDate: "March 15, 2024",
      price: "₦50,000",
      featured: true,
    },
    {
      title: "Productivity Mastery",
      description: "Learn proven systems and techniques to maximize your productivity and achieve more in less time.",
      duration: "21 days",
      participants: "30 max",
      nextDate: "April 1, 2024",
      price: "₦35,000",
      featured: false,
    },
    {
      title: "Leadership Excellence",
      description:
        "Develop essential leadership skills to inspire others and create positive change in your community.",
      duration: "45 days",
      participants: "20 max",
      nextDate: "April 20, 2024",
      price: "₦75,000",
      featured: false,
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Programs</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Transform your life through our carefully designed programs that combine practical tools with community
            support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card
              key={index}
              className={`border-border hover:shadow-lg transition-all duration-300 ${
                program.featured ? "ring-2 ring-primary shadow-lg" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="font-serif text-xl text-foreground">{program.title}</CardTitle>
                  {program.featured && <Badge className="bg-accent text-accent-foreground">Popular</Badge>}
                </div>
                <p className="text-muted-foreground leading-relaxed">{program.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{program.participants}</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Next: {program.nextDate}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="text-2xl font-bold text-primary">{program.price}</div>
                  <Button
                    className={`${
                      program.featured
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                        : "bg-accent hover:bg-accent/90 text-accent-foreground"
                    }`}
                    asChild
                  >
                    <Link href="/programs">Register Now</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            asChild
          >
            <Link href="/programs">View All Programs</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
