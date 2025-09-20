import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ExternalLink,
  Github,
  Calendar,
  Users,
  TrendingUp,
  Smartphone,
  Globe,
  Brain,
  LinkIcon,
  Code,
} from "lucide-react"

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Our Projects & Case Studies</h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Explore our portfolio of successful projects and discover how we've helped businesses transform through
              innovative technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Project Categories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our diverse portfolio spans multiple industries and technologies, showcasing our expertise across various
              domains.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <Globe className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">Web Applications</h3>
              <p className="text-sm text-muted-foreground">15+ Projects</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <Brain className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">AI Solutions</h3>
              <p className="text-sm text-muted-foreground">8+ Projects</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <LinkIcon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">Blockchain</h3>
              <p className="text-sm text-muted-foreground">6+ Projects</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <Smartphone className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">Mobile Apps</h3>
              <p className="text-sm text-muted-foreground">10+ Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Highlighting some of our most impactful and innovative projects that demonstrate our technical expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* E-Commerce Platform */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
                <img
                  src="/ecommerce-platform-dashboard.jpg"
                  alt="E-commerce platform dashboard"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-500 text-white">Completed</Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">NextGen E-Commerce Platform</CardTitle>
                    <CardDescription>Full-stack e-commerce solution with AI recommendations</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href="#" className="flex items-center">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Built a comprehensive e-commerce platform with AI-powered product recommendations, real-time inventory
                  management, and integrated payment processing. Achieved 40% increase in conversion rates.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm">Client: TechMart Solutions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm">Duration: 4 months</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-sm">Result: 40% increase in conversions</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Next.js</Badge>
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">PostgreSQL</Badge>
                  <Badge variant="secondary">AI/ML</Badge>
                  <Badge variant="secondary">Stripe</Badge>
                </div>
              </CardContent>
            </Card>

            {/* AI Chatbot */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-green-500 to-teal-600">
                <img
                  src="/ai-chatbot-interface.jpg"
                  alt="AI chatbot interface"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-500 text-white">Completed</Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">Intelligent Customer Support Bot</CardTitle>
                    <CardDescription>AI-powered chatbot with natural language processing</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href="#" className="flex items-center">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Developed an intelligent chatbot that handles 80% of customer inquiries automatically, reducing
                  response time by 90% and improving customer satisfaction scores significantly.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm">Client: ServicePro Inc.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm">Duration: 3 months</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-sm">Result: 90% faster response time</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">OpenAI</Badge>
                  <Badge variant="secondary">LangChain</Badge>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">WebSocket</Badge>
                </div>
              </CardContent>
            </Card>

            {/* DeFi Platform */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-purple-500 to-pink-600">
                <img
                  src="/defi-platform-interface.jpg"
                  alt="DeFi platform interface"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-500 text-white">Completed</Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">DeFi Yield Farming Platform</CardTitle>
                    <CardDescription>Decentralized finance platform with smart contracts</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href="#" className="flex items-center">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <Link href="#" className="flex items-center">
                        <Github className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Created a secure DeFi platform enabling users to stake tokens and earn yields. Implemented advanced
                  smart contracts with multi-signature security and automated reward distribution.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm">Client: CryptoYield DAO</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm">Duration: 6 months</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-sm">Result: $2M+ TVL achieved</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Solidity</Badge>
                  <Badge variant="secondary">Web3.js</Badge>
                  <Badge variant="secondary">Ethereum</Badge>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Hardhat</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Mobile Fitness App */}
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-orange-500 to-red-600">
                <img
                  src="/fitness-app-screens.jpg"
                  alt="Fitness app mobile screens"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-500 text-white">Completed</Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">FitTrack Mobile Application</CardTitle>
                    <CardDescription>Cross-platform fitness tracking with AI coaching</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href="#" className="flex items-center">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Developed a comprehensive fitness app with AI-powered workout recommendations, progress tracking, and
                  social features. Reached 50K+ downloads within first 3 months.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm">Client: FitLife Technologies</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm">Duration: 5 months</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-sm">Result: 50K+ downloads</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">React Native</Badge>
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">MongoDB</Badge>
                  <Badge variant="secondary">TensorFlow</Badge>
                  <Badge variant="secondary">Firebase</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Study Highlights */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Success Metrics</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our projects consistently deliver measurable results and exceed client expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-3">
              <div className="text-4xl font-bold text-primary">35+</div>
              <h3 className="text-xl font-semibold">Projects Completed</h3>
              <p className="text-muted-foreground text-sm">Across various industries and technologies</p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl font-bold text-primary">98%</div>
              <h3 className="text-xl font-semibold">Client Satisfaction</h3>
              <p className="text-muted-foreground text-sm">Based on post-project surveys</p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl font-bold text-primary">60%</div>
              <h3 className="text-xl font-semibold">Average ROI Increase</h3>
              <p className="text-muted-foreground text-sm">For clients within 6 months</p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl font-bold text-primary">24/7</div>
              <h3 className="text-xl font-semibold">Support & Maintenance</h3>
              <p className="text-muted-foreground text-sm">Ongoing support for all projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Technologies We Use</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We leverage cutting-edge technologies to build robust, scalable, and innovative solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <div className="text-center space-y-3 p-4 rounded-lg hover:bg-background transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <Code className="h-6 w-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-sm">React/Next.js</h4>
            </div>
            <div className="text-center space-y-3 p-4 rounded-lg hover:bg-background transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-sm">AI/ML</h4>
            </div>
            <div className="text-center space-y-3 p-4 rounded-lg hover:bg-background transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <LinkIcon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-sm">Blockchain</h4>
            </div>
            <div className="text-center space-y-3 p-4 rounded-lg hover:bg-background transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <Smartphone className="h-6 w-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-sm">React Native</h4>
            </div>
            <div className="text-center space-y-3 p-4 rounded-lg hover:bg-background transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <Globe className="h-6 w-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-sm">Node.js</h4>
            </div>
            <div className="text-center space-y-3 p-4 rounded-lg hover:bg-background transition-colors">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-sm">Python</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Start Your Project?</h2>
          <p className="text-xl text-primary-foreground/90 text-pretty">
            Let's discuss your requirements and create a solution that drives real business results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Start Your Project
                <ExternalLink className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
