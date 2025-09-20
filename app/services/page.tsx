import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Code, Brain, LinkIcon, Users, TrendingUp, Smartphone, CheckCircle, ArrowRight } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Our Services</h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Comprehensive technology solutions designed to transform your business and accelerate growth through
              innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What We Offer</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From cutting-edge AI solutions to comprehensive training programs, we provide end-to-end technology
              services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Code className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Software & Web Development</CardTitle>
                <CardDescription>Custom applications built with modern technologies</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="#software">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>AI Development & Integration</CardTitle>
                <CardDescription>Intelligent systems and machine learning solutions</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="#ai">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <LinkIcon className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Blockchain Solutions</CardTitle>
                <CardDescription>Secure, decentralized applications and smart contracts</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="#blockchain">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Tech Training & Development</CardTitle>
                <CardDescription>Comprehensive programs for skill development</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/training">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Trading Systems & Algorithmic Bots</CardTitle>
                <CardDescription>Algorithmic trading and automated systems</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="#trading">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Smartphone className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Social Media & Content Management</CardTitle>
                <CardDescription>Strategic digital presence and content management</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="#social">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Software & Web Development */}
      <section id="software" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Code className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Software & Web Development</h2>
              </div>
              <p className="text-lg text-muted-foreground text-pretty">
                We create custom software solutions, web applications, and mobile apps using the latest technologies and
                best practices to deliver scalable, maintainable, and user-friendly applications.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Custom Web Applications</h4>
                    <p className="text-sm text-muted-foreground">
                      Responsive, scalable web apps built with React, Next.js, and modern frameworks
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Mobile App Development</h4>
                    <p className="text-sm text-muted-foreground">
                      Native and cross-platform mobile applications for iOS and Android
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Enterprise Software</h4>
                    <p className="text-sm text-muted-foreground">
                      Complex business applications with advanced features and integrations
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Next.js</Badge>
                <Badge variant="secondary">Node.js</Badge>
                <Badge variant="secondary">Python</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">PostgreSQL</Badge>
              </div>
            </div>
            <div className="relative">
              <img
                src="/software-development-workspace.jpg"
                alt="Software development workspace"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI Development */}
      <section id="ai" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src="/ai-neural-network-visualization.png"
                alt="AI and machine learning visualization"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">AI Development & Integration</h2>
              </div>
              <p className="text-lg text-muted-foreground text-pretty">
                Harness the power of artificial intelligence to automate processes, gain insights from data, and create
                intelligent applications that adapt and learn from user interactions.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Machine Learning Models</h4>
                    <p className="text-sm text-muted-foreground">
                      Custom ML models for prediction, classification, and pattern recognition
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Natural Language Processing</h4>
                    <p className="text-sm text-muted-foreground">
                      Chatbots, sentiment analysis, and text processing solutions
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Computer Vision</h4>
                    <p className="text-sm text-muted-foreground">
                      Image recognition, object detection, and visual analysis systems
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">TensorFlow</Badge>
                <Badge variant="secondary">PyTorch</Badge>
                <Badge variant="secondary">OpenAI</Badge>
                <Badge variant="secondary">Hugging Face</Badge>
                <Badge variant="secondary">Scikit-learn</Badge>
                <Badge variant="secondary">LangChain</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blockchain Solutions */}
      <section id="blockchain" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <LinkIcon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Blockchain Solutions</h2>
              </div>
              <p className="text-lg text-muted-foreground text-pretty">
                Build secure, transparent, and decentralized applications using blockchain technology. From smart
                contracts to full DeFi platforms, we deliver robust blockchain solutions.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Smart Contract Development</h4>
                    <p className="text-sm text-muted-foreground">
                      Secure and efficient smart contracts on Ethereum, Polygon, and other networks
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">DeFi Applications</h4>
                    <p className="text-sm text-muted-foreground">
                      Decentralized finance platforms, yield farming, and liquidity protocols
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">NFT Marketplaces</h4>
                    <p className="text-sm text-muted-foreground">
                      Custom NFT platforms with minting, trading, and marketplace functionality
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Solidity</Badge>
                <Badge variant="secondary">Web3.js</Badge>
                <Badge variant="secondary">Ethereum</Badge>
                <Badge variant="secondary">Polygon</Badge>
                <Badge variant="secondary">IPFS</Badge>
                <Badge variant="secondary">Hardhat</Badge>
              </div>
            </div>
            <div className="relative">
              <img
                src="/blockchain-network-visualization.png"
                alt="Blockchain network visualization"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trading Systems */}
      <section id="trading" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src="/trading-dashboard-analytics.jpg"
                alt="Trading systems and analytics dashboard"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Trading Systems & Algorithmic Bots</h2>
              </div>
              <p className="text-lg text-muted-foreground text-pretty">
                Develop sophisticated trading systems and algorithmic bots for financial markets, cryptocurrency
                exchanges, and automated investment strategies.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Algorithmic Trading Bots</h4>
                    <p className="text-sm text-muted-foreground">
                      Automated trading strategies with risk management and portfolio optimization
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Market Analysis Tools</h4>
                    <p className="text-sm text-muted-foreground">
                      Technical analysis, sentiment analysis, and market prediction systems
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Portfolio Management</h4>
                    <p className="text-sm text-muted-foreground">
                      Automated rebalancing, risk assessment, and performance tracking
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Python</Badge>
                <Badge variant="secondary">Pandas</Badge>
                <Badge variant="secondary">NumPy</Badge>
                <Badge variant="secondary">TradingView</Badge>
                <Badge variant="secondary">Binance API</Badge>
                <Badge variant="secondary">MetaTrader</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Content */}
      <section id="social" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Social Media & Content Management</h2>
              </div>
              <p className="text-lg text-muted-foreground text-pretty">
                Enhance your digital presence with strategic social media management, content creation, and engagement
                strategies that build brand awareness and drive growth.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Social Media Strategy</h4>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive social media planning and execution across all platforms
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Content Creation</h4>
                    <p className="text-sm text-muted-foreground">
                      Engaging visual content, copywriting, and multimedia production
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Analytics & Optimization</h4>
                    <p className="text-sm text-muted-foreground">
                      Performance tracking, audience insights, and campaign optimization
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Facebook</Badge>
                <Badge variant="secondary">Instagram</Badge>
                <Badge variant="secondary">LinkedIn</Badge>
                <Badge variant="secondary">Twitter</Badge>
                <Badge variant="secondary">TikTok</Badge>
                <Badge variant="secondary">YouTube</Badge>
              </div>
            </div>
            <div className="relative">
              <img
                src="/social-media-content-creation.jpg"
                alt="Social media content creation workspace"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We follow a proven methodology to ensure successful project delivery and client satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold">Discovery</h3>
              <p className="text-muted-foreground text-sm">
                We analyze your requirements, goals, and challenges to create a comprehensive project plan.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold">Design</h3>
              <p className="text-muted-foreground text-sm">
                Our team creates detailed designs and prototypes to visualize the solution before development.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold">Development</h3>
              <p className="text-muted-foreground text-sm">
                We build your solution using agile methodologies with regular updates and feedback cycles.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-foreground">4</span>
              </div>
              <h3 className="text-xl font-semibold">Deployment</h3>
              <p className="text-muted-foreground text-sm">
                We deploy your solution and provide ongoing support to ensure optimal performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Get Started?</h2>
          <p className="text-xl text-primary-foreground/90 text-pretty">
            Let's discuss your project requirements and how we can help bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/projects">View Our Work</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
