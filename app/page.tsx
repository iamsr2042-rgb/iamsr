'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Header from '@/components/header'
import Banner from '@/components/banner'
import HeroSection from '@/components/hero-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Banner />
      <HeroSection />
      
      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-primary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Explore Our Full Range of Services
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Discover comprehensive security solutions tailored to your needs. Browse our services, learn why businesses trust us, and view our certifications.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/services">View Services</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/why-choose-us">Why Choose Us</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/certification">Certifications</Link>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
