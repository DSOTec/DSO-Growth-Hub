import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Target, Heart, Award, TrendingUp, Globe } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const stats = [
    { icon: Users, value: "500+", label: "Lives Transformed" },
    { icon: Award, value: "50+", label: "Programs Delivered" },
    { icon: TrendingUp, value: "95%", label: "Success Rate" },
    { icon: Globe, value: "10+", label: "Countries Reached" },
  ]

  const team = [
    {
      name: "David Okafor",
      role: "Founder & Lead Coach",
      bio: "Passionate about helping individuals unlock their potential through clarity and purposeful action.",
    },
    {
      name: "Sarah Johnson",
      role: "Program Director",
      bio: "Expert in curriculum design and personal development methodologies with 8+ years experience.",
    },
    {
      name: "Michael Chen",
      role: "Community Manager",
      bio: "Dedicated to fostering meaningful connections and supporting our community members.",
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
              Empowering Growth Through <span className="text-primary">Clarity</span> and{" "}
              <span className="text-accent">Community</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              DSO Growth Hub was founded on the belief that everyone has the potential to create meaningful change in
              their lives. We provide the tools, community, and guidance to help you unlock that potential.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  DSO Growth Hub began as a personal journey of transformation. Our founder, David Okafor, experienced
                  firsthand the power of clarity and community in creating lasting change.
                </p>
                <p>
                  After struggling with direction and purpose in his own life, David discovered that the combination of
                  clear goal-setting, practical tools, and supportive community could unlock incredible potential.
                </p>
                <p>
                  What started as helping friends and colleagues soon grew into a mission to impact lives across Nigeria
                  and beyond. Today, DSO Growth Hub has helped hundreds of individuals transform their lives and achieve
                  their goals.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=400&width=400&text=Our+Story+Image"
                  alt="DSO Growth Hub story"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower individuals with the clarity, tools, and community support needed to transform their lives
                  and create meaningful impact.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mx-auto mb-6">
                  <Globe className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A world where every individual has the clarity and confidence to pursue their purpose and create
                  positive change in their communities.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-6">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Values</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Clarity, Community, Purpose, and Impact guide everything we do. We believe in authentic growth and
                  meaningful connections.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Impact</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Numbers that reflect the lives we've touched and the transformations we've facilitated.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Passionate individuals dedicated to helping you achieve your growth goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-border text-center">
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">{member.name}</h3>
                  <div className="text-primary font-medium mb-4">{member.role}</div>
                  <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Start Your Growth Journey?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Join our community of growth-minded individuals and start transforming your life today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <Link href="/programs">Explore Programs</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              asChild
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
