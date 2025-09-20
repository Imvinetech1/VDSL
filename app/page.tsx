"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import {
  Brain,
  Code,
  Smartphone,
  LinkIcon,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Target,
} from "lucide-react"

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const heroImages = ["/hero-slide-1.jpg", "/hero-slide-2.jpg", "/hero-slide-3.jpg"]

  // Auto-play effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [heroImages.length])

  // Scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate")
        }
      })
    }, observerOptions)

    const animateElements = document.querySelectorAll(".scroll-animate")
    animateElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section with Image Slider */}
      <section className="relative h-[80vh] lg:h-screen overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={image}
                  alt={`Hero slide ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-primary/80" />
              </div>
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col items-center justify-center">
          <div className="text-center space-y-8 scroll-animate">
            <h1 className="text-4xl md:text-6xl font-bold text-balance text-white">
              Empowering Innovation Through
              <span className="text-secondary"> Technology</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-pretty text-white/90">
              VDSL Technologies Limited delivers cutting-edge AI, blockchain, and software solutions while building the
              next generation of tech talent through comprehensive training programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white" asChild>
                <Link href="/services">
                  Explore Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent"
                asChild
              >
                <Link href="/training">View Training Programs</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white p-3 rounded-full hover:bg-black/60 transition"
        >
          ‹
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white p-3 rounded-full hover:bg-black/60 transition"
        >
          ›
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentSlide ? "bg-white" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Who We Are</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              VDSL Technologies Limited is incorporated in Nigeria (RC: 8734216). It’s a visionary technology company at
              the forefront of digital transformation. We combine innovative solutions with expert training to help
              businesses and individuals thrive in the digital age.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 scroll-animate">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Zap className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Innovation First</h3>
              <p className="text-muted-foreground">
                We leverage cutting-edge technologies to create solutions that drive real business value.
              </p>
            </div>

            <div className="text-center space-y-4 scroll-animate">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Reliable Partnership</h3>
              <p className="text-muted-foreground">
                Our commitment to excellence ensures dependable solutions and long-term success.
              </p>
            </div>

            <div className="text-center space-y-4 scroll-animate">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Target className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Results Driven</h3>
              <p className="text-muted-foreground">
                Every solution is designed with measurable outcomes and business impact in mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From AI automation to blockchain solutions, trading bots, and training, we offer comprehensive technology
              services to transform your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service cards */}
            <Card className="hover:shadow-lg transition-shadow scroll-animate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Code className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Software & Web Development</CardTitle>
                <CardDescription>
                  Custom software solutions, web applications, and mobile apps built with modern technologies.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/services#software">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow scroll-animate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>AI Automation & Integration</CardTitle>
                <CardDescription>
                  Intelligent systems, machine learning models, and AI-powered solutions for business automation.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/services#ai">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow scroll-animate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <LinkIcon className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Blockchain Solutions</CardTitle>
                <CardDescription>
                  Secure, decentralized applications and smart contract development for various industries.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/services#blockchain">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow scroll-animate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Tech Training & Development</CardTitle>
                <CardDescription>
                  Comprehensive training programs in AI, blockchain, data analytics, and modern development practices.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/training">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow scroll-animate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Trading Systems & Bots</CardTitle>
                <CardDescription>
                  Algorithmic trading systems and automated bots for financial markets and cryptocurrency.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/services#trading">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow scroll-animate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Social Media & Content</CardTitle>
                <CardDescription>
                  Strategic social media management and content creation to enhance your digital presence.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/services#social">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose VDSL */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose VDSL Technologies?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our unique combination of expertise, innovation, and commitment sets us apart in the technology landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6 scroll-animate">
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Cutting-Edge Expertise</h3>
                  <p className="text-muted-foreground">
                    Our team stays at the forefront of technology trends, ensuring you get the most advanced solutions
                    available.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Comprehensive Training</h3>
                  <p className="text-muted-foreground">
                    Beyond development, we empower your team with the knowledge and skills needed for long-term success.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Scalable Solutions</h3>
                  <p className="text-muted-foreground">
                    Our solutions grow with your business, ensuring long-term value and adaptability.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 scroll-animate">
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Innovation Focus</h3>
                  <p className="text-muted-foreground">
                    We don't just follow trends – we help create them with forward-thinking approaches and solutions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Proven Track Record</h3>
                  <p className="text-muted-foreground">
                    Our portfolio of successful projects demonstrates our ability to deliver results across various
                    industries.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">End-to-End Support</h3>
                  <p className="text-muted-foreground">
                    From initial consultation to ongoing maintenance, we provide comprehensive support throughout your
                    journey.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 scroll-animate">
          <h2 className="text-3xl md:text-4xl font-bold text-balance text-white">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-pretty text-white/90">
            Let's discuss how VDSL Technologies can help you achieve your goals with innovative solutions and expert
            training.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white" asChild>
              <Link href="/contact">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent"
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
