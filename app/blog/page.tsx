import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Calendar, Clock, User, ArrowRight, TrendingUp, BookOpen, Lightbulb, Target } from "lucide-react"

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Insights & Blog</h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Stay updated with the latest trends, insights, and best practices in technology, AI, blockchain, and
              digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Article</h2>
          </div>

          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src="/ai-future-technology-blog.jpg"
                  alt="The Future of AI in Business"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">Featured</Badge>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>December 15, 2024</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>8 min read</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>Dr. Sarah Chen</span>
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
                    The Future of AI in Business: Trends to Watch in 2025
                  </h3>
                  <p className="text-muted-foreground text-pretty">
                    Explore the emerging AI trends that will reshape business operations in 2025. From autonomous
                    systems to ethical AI implementation, discover what leaders need to know to stay competitive.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Artificial Intelligence</Badge>
                  <Badge variant="secondary">Business Strategy</Badge>
                  <Badge variant="secondary">Future Trends</Badge>
                </div>
                <Button asChild>
                  <Link href="#" className="w-fit">
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Categories */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Explore by Category</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dive deep into specific topics that matter to your business and career growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg">AI & Machine Learning</CardTitle>
                <CardDescription>Latest developments in artificial intelligence</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">12 Articles</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#">Explore</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg">Web Development</CardTitle>
                <CardDescription>Modern web technologies and frameworks</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">18 Articles</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#">Explore</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg">Blockchain & Crypto</CardTitle>
                <CardDescription>Decentralized technologies and DeFi</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">9 Articles</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#">Explore</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg">Digital Strategy</CardTitle>
                <CardDescription>Business transformation insights</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">15 Articles</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#">Explore</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Recent Articles</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay informed with our latest insights and expert analysis on emerging technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Article 1 */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <img
                  src="/blockchain-development-guide.jpg"
                  alt="Blockchain development guide"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Dec 10, 2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>6 min read</span>
                  </div>
                </div>
                <CardTitle className="text-lg text-balance">
                  Building Secure Smart Contracts: A Developer's Guide
                </CardTitle>
                <CardDescription>
                  Essential security practices and common pitfalls to avoid when developing smart contracts on Ethereum.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Blockchain</Badge>
                  <Badge variant="secondary">Security</Badge>
                  <Badge variant="secondary">Solidity</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#" className="w-full">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Article 2 */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <img
                  src="/nextjs-performance-optimization.jpg"
                  alt="Next.js performance optimization"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Dec 8, 2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>10 min read</span>
                  </div>
                </div>
                <CardTitle className="text-lg text-balance">Next.js 15: Performance Optimization Techniques</CardTitle>
                <CardDescription>
                  Discover advanced techniques to optimize your Next.js applications for better performance and user
                  experience.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Next.js</Badge>
                  <Badge variant="secondary">Performance</Badge>
                  <Badge variant="secondary">React</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#" className="w-full">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Article 3 */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <img
                  src="/machine-learning-business-applications.jpg"
                  alt="Machine learning business applications"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Dec 5, 2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>12 min read</span>
                  </div>
                </div>
                <CardTitle className="text-lg text-balance">
                  Implementing ML in Small Businesses: A Practical Approach
                </CardTitle>
                <CardDescription>
                  How small and medium businesses can leverage machine learning without breaking the bank or requiring
                  extensive technical expertise.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Machine Learning</Badge>
                  <Badge variant="secondary">Business</Badge>
                  <Badge variant="secondary">SME</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#" className="w-full">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Article 4 */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <img
                  src="/digital-transformation-strategy.jpg"
                  alt="Digital transformation strategy"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Dec 3, 2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>8 min read</span>
                  </div>
                </div>
                <CardTitle className="text-lg text-balance">Digital Transformation: Beyond Technology</CardTitle>
                <CardDescription>
                  Understanding the cultural and organizational changes required for successful digital transformation
                  initiatives.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Digital Strategy</Badge>
                  <Badge variant="secondary">Leadership</Badge>
                  <Badge variant="secondary">Change Management</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#" className="w-full">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Article 5 */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <img
                  src="/mobile-app-development-trends.jpg"
                  alt="Mobile app development trends"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Nov 30, 2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>7 min read</span>
                  </div>
                </div>
                <CardTitle className="text-lg text-balance">Mobile App Development Trends for 2025</CardTitle>
                <CardDescription>
                  Explore the latest trends in mobile development, from cross-platform frameworks to emerging UI
                  patterns.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Mobile Development</Badge>
                  <Badge variant="secondary">React Native</Badge>
                  <Badge variant="secondary">Trends</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#" className="w-full">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Article 6 */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <img
                  src="/cybersecurity-best-practices.jpg"
                  alt="Cybersecurity best practices"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Nov 28, 2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>9 min read</span>
                  </div>
                </div>
                <CardTitle className="text-lg text-balance">Cybersecurity Best Practices for Remote Teams</CardTitle>
                <CardDescription>
                  Essential security measures and tools to protect your organization in the era of remote work and
                  distributed teams.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Cybersecurity</Badge>
                  <Badge variant="secondary">Remote Work</Badge>
                  <Badge variant="secondary">Best Practices</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="#" className="w-full">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="#">
                Load More Articles
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Stay Updated</h2>
          <p className="text-xl text-primary-foreground/90 text-pretty">
            Subscribe to our newsletter and never miss the latest insights, tutorials, and industry trends.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary-foreground"
            />
            <Button size="lg" variant="secondary">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/70">
            No spam, unsubscribe at any time. We respect your privacy.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
