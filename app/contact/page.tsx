import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Users, Briefcase, Calendar } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Get In Touch</h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Ready to transform your business with cutting-edge technology? Let's discuss your project and explore how
              VDSL Technologies can help you achieve your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-foreground">Send Us a Message</h2>
                <p className="text-muted-foreground text-pretty">
                  Fill out the form below and we'll get back to you within 24 hours. For urgent inquiries, please call
                  us directly.
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    <span>Contact Form</span>
                  </CardTitle>
                  <CardDescription>Tell us about your project and how we can help you succeed.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="john@company.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" placeholder="Your Company" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Interest</Label>
                    <select
                      id="service"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a service</option>
                      <option value="web-development">Web Development</option>
                      <option value="mobile-development">Mobile App Development</option>
                      <option value="ai-ml">AI & Machine Learning</option>
                      <option value="blockchain">Blockchain Development</option>
                      <option value="cloud-solutions">Cloud Solutions</option>
                      <option value="training">Training & Capacity Development</option>
                      <option value="consulting">Technology Consulting</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget">Project Budget</Label>
                    <select
                      id="budget"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-10k">Under $10,000</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="over-100k">Over $100,000</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Project Details *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button size="lg" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-foreground">Contact Information</h2>
                <p className="text-muted-foreground text-pretty">
                  Reach out to us through any of these channels. We're here to help you succeed.
                </p>
              </div>

              <div className="space-y-6">
                {/* Office Location */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground">Office Location</h3>
                        <p className="text-muted-foreground">
                          HQ 27 Otobi Road, GRA
                          <br />
                          OTUKPO BENUE STATE
                          <br />
                          Nigeria
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Phone */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground">Phone Numbers</h3>
                        <div className="text-muted-foreground space-y-1">
                          <p>Main: +234 816 726 8846</p>
                          <p>Alternative: 08166909234</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Email */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground">Email Address</h3>
                        <div className="text-muted-foreground space-y-1">
                          <p>General: infovdsinstitute@gmail.com</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Business Hours */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground">Business Hours</h3>
                        <div className="text-muted-foreground space-y-1">
                          <p>Monday - Friday: 8:00 AM - 5:00 PM WAT</p>
                          <p>Saturday: 9:00 AM - 2:00 PM WAT</p>
                          <p>Sunday: Closed</p>
                          <p className="text-sm text-primary font-medium mt-2">
                            Extended support available for enterprise clients
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Quick Contact Options</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the best way to connect with our team based on your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sales Inquiry */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">Sales Inquiry</CardTitle>
                <CardDescription>
                  Ready to start a project? Get a custom quote and timeline for your requirements.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  <p>Response time: Within 2 hours</p>
                  <p>Best for: New projects, quotes</p>
                </div>
                <Button asChild className="w-full">
                  <a href="mailto:infovdsinstitute@gmail.com">Contact Sales</a>
                </Button>
              </CardContent>
            </Card>

            {/* Technical Support */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">Technical Support</CardTitle>
                <CardDescription>
                  Need help with an existing project or have technical questions? Our experts are here to help.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  <p>Response time: Within 4 hours</p>
                  <p>Best for: Technical issues, support</p>
                </div>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <a href="mailto:infovdsinstitute@gmail.com">Get Support</a>
                </Button>
              </CardContent>
            </Card>

            {/* Training Consultation */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">Training Consultation</CardTitle>
                <CardDescription>
                  Interested in our training programs? Schedule a consultation to discuss your learning goals.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  <p>Response time: Within 24 hours</p>
                  <p>Best for: Training programs, workshops</p>
                </div>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <a href="mailto:infovdsinstitute@gmail.com">Schedule Consultation</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Visit Our Office</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Located in the heart of Otukpo, Benue State, our office is easily accessible and serves as our
              headquarters for innovative technology solutions.
            </p>
          </div>

          <Card className="overflow-hidden">
            <div className="relative h-96 bg-muted flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin className="h-12 w-12 text-primary mx-auto" />
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">Interactive Map</h3>
                  <p className="text-muted-foreground">
                    HQ 27 Otobi Road, GRA
                    <br />
                    OTUKPO BENUE STATE, Nigeria
                  </p>
                  <Button asChild>
                    <a
                      href="https://maps.google.com/?q=27+Otobi+Road+GRA+Otukpo+Benue+State+Nigeria"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-2">Public Transportation</h4>
                <p className="text-sm text-muted-foreground">
                  2 blocks from Montgomery BART station
                  <br />
                  Multiple bus lines nearby
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-2">Parking</h4>
                <p className="text-sm text-muted-foreground">
                  Validated parking available
                  <br />
                  Street parking and nearby garages
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-2">Accessibility</h4>
                <p className="text-sm text-muted-foreground">
                  Wheelchair accessible building
                  <br />
                  ADA compliant facilities
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
