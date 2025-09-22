import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Download, BookOpen, Video, FileText, Star, Search } from "lucide-react"

export default function ResourcesPage() {
  const freeResources = [
    {
      icon: Download,
      title: "Clarity Starter Kit",
      description:
        "A comprehensive guide with worksheets, templates, and exercises to help you gain clarity on your life goals and create an actionable plan.",
      type: "PDF Guide",
      pages: "45 pages",
      downloads: "2,500+",
      rating: 4.9,
      featured: true,
      downloadLink: "#",
    },
    {
      icon: Video,
      title: "Productivity Masterclass",
      description:
        "Free video series covering the fundamentals of productivity, time management, and building effective systems.",
      type: "Video Series",
      pages: "3 hours",
      downloads: "1,800+",
      rating: 4.8,
      featured: false,
      downloadLink: "#",
    },
    {
      icon: BookOpen,
      title: "Growth Mindset Workbook",
      description:
        "Interactive workbook to help you develop and maintain a growth-oriented mindset with practical exercises.",
      type: "Workbook",
      pages: "32 pages",
      downloads: "1,200+",
      rating: 4.7,
      featured: false,
      downloadLink: "#",
    },
    {
      icon: FileText,
      title: "Goal Setting Template",
      description: "Proven template for setting and tracking meaningful goals that align with your values and vision.",
      type: "Template",
      pages: "8 pages",
      downloads: "3,100+",
      rating: 4.9,
      featured: false,
      downloadLink: "#",
    },
    {
      icon: Video,
      title: "Morning Routine Guide",
      description: "Step-by-step guide to creating a powerful morning routine that sets you up for success every day.",
      type: "Video + PDF",
      pages: "25 pages",
      downloads: "950+",
      rating: 4.6,
      featured: false,
      downloadLink: "#",
    },
    {
      icon: BookOpen,
      title: "Habit Formation Blueprint",
      description: "Science-based approach to building lasting habits and breaking negative patterns in your life.",
      type: "Blueprint",
      pages: "38 pages",
      downloads: "1,600+",
      rating: 4.8,
      featured: false,
      downloadLink: "#",
    },
  ]

  const paidResources = [
    {
      title: "Complete Personal Development Toolkit",
      description:
        "Everything you need for personal transformation including advanced worksheets, video courses, and exclusive templates.",
      price: "₦15,000",
      originalPrice: "₦25,000",
      includes: ["50+ Templates", "Video Courses", "Email Support", "Lifetime Updates"],
      rating: 4.9,
      reviews: 156,
    },
    {
      title: "Leadership Mastery Course",
      description: "Comprehensive online course covering all aspects of effective leadership and team management.",
      price: "₦35,000",
      originalPrice: "₦50,000",
      includes: ["12 Modules", "Case Studies", "Certification", "Community Access"],
      rating: 4.8,
      reviews: 89,
    },
    {
      title: "Productivity System Bundle",
      description:
        "Complete system for maximizing productivity including tools, templates, and step-by-step implementation guides.",
      price: "₦20,000",
      originalPrice: "₦30,000",
      includes: ["Digital Tools", "Templates", "Video Tutorials", "90-day Support"],
      rating: 4.7,
      reviews: 203,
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
              Free & Premium <span className="text-primary">Resources</span> for Your Growth
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty mb-8">
              Access our comprehensive library of tools, guides, and courses designed to accelerate your personal
              development journey.
            </p>

            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="text" placeholder="Search resources..." className="pl-10 bg-background border-border" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Free Resource */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                  Get the Complete Clarity Starter Kit
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our most comprehensive free resource includes everything you need to gain crystal-clear vision of your
                  goals and create an actionable roadmap for success.
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    <span>2,500+ downloads</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span>4.9/5 rating</span>
                  </div>
                </div>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Download className="mr-2 h-5 w-5" />
                  Download Free Now
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-8 flex items-center justify-center">
                  <img
                    src="/placeholder.svg?height=300&width=300&text=Clarity+Starter+Kit"
                    alt="Clarity Starter Kit"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Resources */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Free Resources</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Start your growth journey with our collection of free, high-quality resources.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {freeResources.map((resource, index) => (
              <Card
                key={index}
                className={`border-border hover:shadow-lg transition-all duration-300 ${
                  resource.featured ? "ring-2 ring-accent shadow-lg" : ""
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-lg ${
                        resource.featured ? "bg-accent/10" : "bg-primary/10"
                      }`}
                    >
                      <resource.icon className={`h-6 w-6 ${resource.featured ? "text-accent" : "text-primary"}`} />
                    </div>
                    {resource.featured && <Badge className="bg-accent text-accent-foreground">Featured</Badge>}
                  </div>
                  <CardTitle className="font-serif text-lg text-foreground">{resource.title}</CardTitle>
                  <div className="text-sm text-muted-foreground">{resource.type}</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">{resource.description}</p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{resource.pages}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-accent text-accent" />
                      <span>{resource.rating}</span>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground">{resource.downloads} downloads</div>

                  <Button
                    className={`w-full ${
                      resource.featured
                        ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }`}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Free
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Resources */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Premium Resources</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Take your growth to the next level with our comprehensive premium resources and courses.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {paidResources.map((resource, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-foreground">{resource.title}</CardTitle>
                  <p className="text-muted-foreground leading-relaxed">{resource.description}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{resource.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({resource.reviews} reviews)</span>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">What's Included:</h4>
                    <ul className="space-y-1">
                      {resource.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <div className="text-2xl font-bold text-primary">{resource.price}</div>
                      <div className="text-sm text-muted-foreground line-through">{resource.originalPrice}</div>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Access</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">Get New Resources First</h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Subscribe to our newsletter and be the first to access new resources, exclusive content, and special offers.
          </p>
          <div className="max-w-md mx-auto space-y-4">
            <Input type="email" placeholder="Enter your email address" className="bg-background border-border" />
            <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Subscribe for Free Resources
            </Button>
            <p className="text-sm text-muted-foreground">Join 5,000+ subscribers. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
