import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Quote, Users, TrendingUp, Award, Heart } from "lucide-react"
import Link from "next/link"

export default function TestimonialsPage() {
  const stats = [
    { icon: Users, value: "500+", label: "Lives Transformed" },
    { icon: TrendingUp, value: "95%", label: "Success Rate" },
    { icon: Award, value: "50+", label: "Programs Completed" },
    { icon: Heart, value: "4.9/5", label: "Average Rating" },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Manager",
      company: "Tech Startup",
      program: "Clarity Bootcamp",
      content:
        "The Clarity Bootcamp completely transformed how I approach my goals. I went from feeling overwhelmed and directionless to having a crystal-clear roadmap for both my career and personal life. The community support was incredible, and the daily exercises helped me build lasting habits. I finally launched my side business and got promoted at work!",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=SJ",
      results: ["Launched side business", "Got promoted", "Improved work-life balance"],
    },
    {
      name: "Michael Chen",
      role: "Entrepreneur",
      company: "E-commerce Business",
      program: "Leadership Excellence",
      content:
        "DSO Growth Hub gave me the tools and community support I needed to scale my business. The leadership program taught me how to build and manage a team effectively. The productivity techniques alone were worth the investment. My business revenue increased by 150% in six months, and I now have a team of 8 people working with me.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=MC",
      results: ["150% revenue increase", "Built team of 8", "Improved leadership skills"],
    },
    {
      name: "Aisha Okafor",
      role: "Software Developer",
      company: "Fintech Company",
      program: "Productivity Mastery",
      content:
        "I was struggling with work-life balance and constantly felt behind on my projects. The Productivity Mastery program taught me systems that completely changed my approach to work. I now finish my tasks faster, have more time for personal projects, and feel less stressed. My manager noticed the improvement and I'm now leading a new project.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=AO",
      results: ["Better work-life balance", "Leading new project", "Reduced stress levels"],
    },
    {
      name: "David Thompson",
      role: "Teacher",
      company: "Secondary School",
      program: "Mindset Transformation",
      content:
        "The Mindset Transformation program helped me overcome years of limiting beliefs about my potential. I learned to see challenges as opportunities and developed unshakeable confidence. My students have noticed the positive change in my teaching approach, and I've started a tutoring business that's already profitable.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=DT",
      results: ["Started tutoring business", "Improved teaching", "Built confidence"],
    },
    {
      name: "Grace Adebayo",
      role: "HR Professional",
      company: "Corporate Firm",
      program: "Clarity Bootcamp",
      content:
        "After feeling stuck in my career for years, the Clarity Bootcamp helped me identify what I truly wanted. The goal-setting framework is incredibly powerful. I transitioned to a new role that aligns with my values, negotiated a 40% salary increase, and I'm happier than I've been in years.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=GA",
      results: ["Career transition", "40% salary increase", "Better job satisfaction"],
    },
    {
      name: "James Okonkwo",
      role: "Sales Manager",
      company: "Real Estate",
      program: "Leadership Excellence",
      content:
        "The leadership program transformed how I manage my sales team. I learned effective communication strategies and how to motivate my team members individually. Our team performance improved by 200%, and I was promoted to Regional Sales Director. The investment in this program paid for itself many times over.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=JO",
      results: ["200% team improvement", "Promoted to Director", "Enhanced communication"],
    },
    {
      name: "Funmi Adeyemi",
      role: "Freelance Designer",
      company: "Creative Agency",
      program: "Productivity Mastery",
      content:
        "As a freelancer, productivity is everything. This program taught me how to manage multiple clients, set boundaries, and work more efficiently. I doubled my income while working fewer hours. The time management techniques are game-changers, and I now have a waiting list of clients.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=FA",
      results: ["Doubled income", "Better client management", "Improved work efficiency"],
    },
    {
      name: "Emeka Nwankwo",
      role: "Medical Doctor",
      company: "Private Hospital",
      program: "Mindset Transformation",
      content:
        "The demanding nature of my profession was affecting my mental health and relationships. This program helped me develop resilience and a growth mindset. I learned to manage stress better and maintain work-life balance. I'm now more present with my family and considering starting a health education initiative.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80&text=EN",
      results: ["Better stress management", "Improved relationships", "Planning new initiative"],
    },
  ]

  const videoTestimonials = [
    {
      name: "Kemi Adesanya",
      role: "Business Owner",
      program: "Clarity Bootcamp",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Video+Testimonial+1",
      duration: "2:45",
    },
    {
      name: "Tunde Bakare",
      role: "Software Engineer",
      program: "Productivity Mastery",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Video+Testimonial+2",
      duration: "3:12",
    },
    {
      name: "Chioma Okoro",
      role: "Marketing Director",
      program: "Leadership Excellence",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Video+Testimonial+3",
      duration: "2:58",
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
              Real Stories of <span className="text-primary">Transformation</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Discover how our community members have transformed their lives, achieved their goals, and created
              meaningful impact through our programs.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* Featured Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Success Stories</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Read detailed accounts of how our programs have helped individuals achieve remarkable transformations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </p>
                      <Badge variant="outline" className="border-primary text-primary mt-1">
                        {testimonial.program}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>

                  <div className="relative mb-6">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                    <p className="text-muted-foreground leading-relaxed pl-6">{testimonial.content}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Key Results:</h4>
                    <ul className="space-y-1">
                      {testimonial.results.map((result, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Video Testimonials</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Hear directly from our community members about their transformation journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {videoTestimonials.map((video, index) => (
              <Card
                key={index}
                className="border-border overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={`${video.name} testimonial`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-l-[12px] border-l-primary-foreground border-y-[8px] border-y-transparent ml-1"></div>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-foreground">{video.name}</h3>
                  <p className="text-sm text-muted-foreground">{video.role}</p>
                  <Badge variant="outline" className="border-primary text-primary mt-2">
                    {video.program}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Join hundreds of individuals who have transformed their lives through our proven programs. Your success
            story could be next.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <Link href="/programs">Start Your Transformation</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              asChild
            >
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
