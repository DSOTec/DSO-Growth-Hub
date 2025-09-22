import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, User, Search, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const featuredPost = {
    title: "The Science of Habit Formation: How to Build Lasting Change",
    excerpt:
      "Discover the neuroscience behind habit formation and learn practical strategies to build positive habits that stick for life.",
    author: "David Okafor",
    date: "March 10, 2024",
    readTime: "8 min read",
    category: "Personal Development",
    image: "/placeholder.svg?height=400&width=600&text=Featured+Blog+Post",
    slug: "science-of-habit-formation",
  }

  const blogPosts = [
    {
      title: "5 Morning Rituals That Will Transform Your Day",
      excerpt:
        "Start your day with intention and energy using these proven morning rituals that successful people swear by.",
      author: "Sarah Johnson",
      date: "March 8, 2024",
      readTime: "6 min read",
      category: "Productivity",
      image: "/placeholder.svg?height=300&width=400&text=Morning+Rituals",
      slug: "morning-rituals-transform-day",
    },
    {
      title: "Overcoming Limiting Beliefs: A Step-by-Step Guide",
      excerpt:
        "Learn how to identify and overcome the limiting beliefs that are holding you back from achieving your full potential.",
      author: "Michael Chen",
      date: "March 5, 2024",
      readTime: "10 min read",
      category: "Mindset",
      image: "/placeholder.svg?height=300&width=400&text=Limiting+Beliefs",
      slug: "overcoming-limiting-beliefs",
    },
    {
      title: "The Power of Community in Personal Growth",
      excerpt:
        "Why surrounding yourself with the right people is crucial for your personal development journey and how to build your support network.",
      author: "David Okafor",
      date: "March 3, 2024",
      readTime: "7 min read",
      category: "Community",
      image: "/placeholder.svg?height=300&width=400&text=Community+Power",
      slug: "power-of-community-growth",
    },
    {
      title: "Goal Setting That Actually Works: The CLEAR Method",
      excerpt:
        "Move beyond SMART goals with the CLEAR method - a more effective approach to setting and achieving meaningful objectives.",
      author: "Sarah Johnson",
      date: "February 28, 2024",
      readTime: "9 min read",
      category: "Goal Setting",
      image: "/placeholder.svg?height=300&width=400&text=CLEAR+Method",
      slug: "goal-setting-clear-method",
    },
    {
      title: "Building Resilience: Bouncing Back from Setbacks",
      excerpt:
        "Develop the mental toughness to overcome challenges and turn setbacks into comebacks with these proven strategies.",
      author: "Michael Chen",
      date: "February 25, 2024",
      readTime: "8 min read",
      category: "Resilience",
      image: "/placeholder.svg?height=300&width=400&text=Building+Resilience",
      slug: "building-resilience-setbacks",
    },
    {
      title: "The Art of Deep Work in a Distracted World",
      excerpt:
        "Master the ability to focus on cognitively demanding tasks and produce high-quality work in our age of constant distraction.",
      author: "David Okafor",
      date: "February 22, 2024",
      readTime: "11 min read",
      category: "Productivity",
      image: "/placeholder.svg?height=300&width=400&text=Deep+Work",
      slug: "art-of-deep-work",
    },
  ]

  const categories = [
    "All",
    "Personal Development",
    "Productivity",
    "Mindset",
    "Goal Setting",
    "Community",
    "Resilience",
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Insights for Your <span className="text-primary">Growth Journey</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty mb-8">
              Discover practical strategies, inspiring stories, and expert insights to accelerate your personal
              development and achieve meaningful success.
            </p>

            {/* Search and Categories */}
            <div className="space-y-6">
              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="text" placeholder="Search articles..." className="pl-10 bg-background border-border" />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category, index) => (
                  <Badge
                    key={index}
                    variant={index === 0 ? "default" : "outline"}
                    className={`cursor-pointer ${
                      index === 0
                        ? "bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Featured Article</h2>
            <div className="w-20 h-1 bg-primary rounded-full"></div>
          </div>

          <Card className="border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="aspect-video lg:aspect-square">
                <img
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <Badge className="bg-accent text-accent-foreground w-fit mb-4">{featuredPost.category}</Badge>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-tight">
                  {featuredPost.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-fit" asChild>
                  <Link href={`/blog/${featuredPost.slug}`}>
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Latest Articles</h2>
            <div className="w-20 h-1 bg-primary rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card
                key={index}
                className="border-border overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="space-y-3">
                  <Badge variant="outline" className="border-primary text-primary w-fit">
                    {post.category}
                  </Badge>
                  <h3 className="font-serif text-xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-200">
                    {post.title}
                  </h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                    asChild
                  >
                    <Link href={`/blog/${post.slug}`}>Read More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-border bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Never Miss an Insight</h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Subscribe to our newsletter and get the latest articles, resources, and exclusive content delivered to
                your inbox.
              </p>
              <div className="max-w-md mx-auto space-y-4">
                <Input type="email" placeholder="Enter your email address" className="bg-background border-border" />
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Subscribe to Newsletter
                </Button>
                <p className="text-sm text-muted-foreground">Join 5,000+ readers. Quality content, no spam.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
