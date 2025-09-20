"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 shadow-lg bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-16%20at%2012.03.10_c676e293.jpg-c4AyZDr5wDelLZS5C0fet4qdFZ6F9y.jpeg"
              alt="VDSL Technologies Logo"
              width={40}
              height={40}
              className="mr-3"
            />
            <Link href="/" className="text-xl font-bold text-white">
              VDSL Technologies Limited
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link
                href="/"
                className="text-white hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-white hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="text-white hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Services
              </Link>
              <Link
                href="/training"
                className="text-white hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Training
              </Link>
              <Link
                href="/projects"
                className="text-white hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Projects
              </Link>
              <Link
                href="/blog"
                className="text-white hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-white hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="bg-secondary hover:bg-secondary/90 text-white" asChild>
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:bg-white/20"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="text-white block hover:bg-white/20 px-3 py-2 rounded-md text-base font-medium">
                Home
              </Link>
              <Link
                href="/about"
                className="text-white block hover:bg-white/20 px-3 py-2 rounded-md text-base font-medium"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="text-white block hover:bg-white/20 px-3 py-2 rounded-md text-base font-medium"
              >
                Services
              </Link>
              <Link
                href="/training"
                className="text-white block hover:bg-white/20 px-3 py-2 rounded-md text-base font-medium"
              >
                Training
              </Link>
              <Link
                href="/projects"
                className="text-white block hover:bg-white/20 px-3 py-2 rounded-md text-base font-medium"
              >
                Projects
              </Link>
              <Link
                href="/blog"
                className="text-white block hover:bg-white/20 px-3 py-2 rounded-md text-base font-medium"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-white block hover:bg-white/20 px-3 py-2 rounded-md text-base font-medium"
              >
                Contact
              </Link>
              <div className="pt-4">
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white" asChild>
                  <Link href="/contact">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
