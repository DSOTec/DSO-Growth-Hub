import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, CheckCircle, Star } from "lucide-react"
import Link from "next/link"

export default function ProgramsPage() {
  const upcomingPrograms = [
    {
      title: "Clarity Bootcamp",
      description:
        "A comprehensive 30-day program to help you gain crystal-clear vision of your life goals and create an actionable roadmap for success.",
      duration: "30 days",
      participants: "25 max",
      nextDate: "March 15, 2024",
      price: "₦50,000",
      featured: true,
      level: "Beginner to Intermediate",
      includes: [
        "Daily guided exercises",
        "Weekly group coaching calls",
        "Personal goal-setting framework",
        "Accountability partner matching",
        "Lifetime access to resources",
      ],
      paymentLink: "https://selar.co/clarity-bootcamp",
    },
    {
      title: "Productivity Mastery",
      description:
        "Learn proven systems and techniques to maximize your productivity, eliminate distractions, and achieve more in less time.",
      duration: "21 days",
      participants: "30 max",
      nextDate: "April 1, 2024",
      price: "₦35,000",
      featured: false,
      level: "All Levels",
      includes: [
        "Time management frameworks",
        "Digital productivity tools",
        "Habit formation strategies",
        "Weekly progress reviews",
        "Community support group",
      ],
      paymentLink: "https://selar.co/productivity-mastery",
    },
    {
      title: "Leadership Excellence",
      description:
        "Develop essential leadership skills to inspire others, build effective teams, and create positive change in your community.",
      duration: "45 days",
      participants: "20 max",
      nextDate: "April 20, 2024",
      price: "₦75,000",
      featured: false,
      level: "Intermediate to Advanced",
      includes: [
        "Leadership assessment",
        "Communication masterclasses",
        "Team building strategies",
        "Conflict resolution training",
        "Personal leadership project",
      ],
      paymentLink: "https://selar.co/leadership-excellence",
    },
    {
      title: "Mindset Transformation",
      description:
        "Break through limiting beliefs and develop an unshakeable growth mindset that propels you toward your biggest goals.",
      duration: "28 days",
      participants: "35 max",
      nextDate: "May 5, 2024",
      price: "₦40,000",
      featured: false,
      level: "All Levels",
      includes: [
        "Belief system audit",
        "Cognitive restructuring techniques",
        "Daily mindset practices",
        "Peer support circles",
        "Progress tracking tools",
      ],
      paymentLink: "https://selar.co/mindset-transformation",
    },
  ]

  const pastPrograms = [
    {
      title: "Goal Setting Mastery",
      completedDate: "February 2024",
      participants: 28,
      successRate: "96%",
    },
    {
      title: "Communication Skills",
      completedDate: "January 2024",
      participants: 22,
      successRate: "94%",
    },
    {
      title: "Time Management Pro",
      completedDate: "December 2023",
      participants: 30,
      successRate: "98%",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Transform Your Life with Our <span className="text-primary">Proven Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Join thousands of individuals who have transformed their lives through our carefully designed programs
              that combine practical tools with community support.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Programs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Upcoming Programs</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Choose the program that aligns with your current goals and growth stage.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {upcomingPrograms.map((program, index) => (
              <Card
                key={index}
                className={`border-border hover:shadow-lg transition-all duration-300 ${
                  program.featured ? "ring-2 ring-primary shadow-lg" : ""
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="font-serif text-2xl text-foreground">{program.title}</CardTitle>
                    {program.featured && <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{program.description}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Program Details */}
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
                      <span className="text-muted-foreground">Starts: {program.nextDate}</span>
                    </div>
                  </div>

                  {/* Level */}
                  <div>
                    <Badge variant="outline" className="border-primary text-primary">
                      {program.level}
                    </Badge>
                  </div>

                  {/* What's Included */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">What's Included:</h4>
                    <ul className="space-y-2">
                      {program.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-3xl font-bold text-primary">{program.price}</div>
                    <Button
                      className={`${
                        program.featured
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                          : "bg-accent hover:bg-accent/90 text-accent-foreground"
                      }`}
                      asChild
                    >
                      <Link href={program.paymentLink} target="_blank">
                        Register Now
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Past Programs */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Past Programs</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              See the success of our previous programs and the impact we've made.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pastPrograms.map((program, index) => (
              <Card key={index} className="border-border text-center">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">{program.title}</h3>
                  <div className="text-muted-foreground mb-4">Completed: {program.completedDate}</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{program.participants} participants</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Star className="h-4 w-4 text-accent fill-accent" />
                      <span className="text-sm text-muted-foreground">{program.successRate} success rate</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">How Our Programs Work</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              A proven methodology that ensures your success and transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Register",
                description: "Choose your program and secure your spot with our easy registration process.",
              },
              {
                step: "2",
                title: "Assess",
                description: "Complete our comprehensive assessment to understand your starting point.",
              },
              {
                step: "3",
                title: "Learn & Apply",
                description: "Engage with daily content, exercises, and apply what you learn immediately.",
              },
              {
                step: "4",
                title: "Transform",
                description: "Experience lasting change with ongoing support and accountability.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Don't wait for the perfect moment. Your transformation starts with a single decision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <Link href="#upcoming-programs">Choose Your Program</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              asChild
            >
              <Link href="/contact">Have Questions?</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
