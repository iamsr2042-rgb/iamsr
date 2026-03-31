'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { ArrowRight, Shield, Users, Zap, Award } from 'lucide-react'

export default function LearnMorePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Learn More About <span className="bg-gradient-to-r from-primary via-blue-600 to-blue-800 bg-clip-text text-transparent">TRUST</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover why TRUST Security Services LTD is the preferred choice for comprehensive security solutions across the region.
            </p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                TRUST Security Services LTD is an ISO 9001:2015 certified security services provider dedicated to protecting what matters most to you. With over 26 years of industry experience, we have built a reputation for excellence, reliability, and innovation in comprehensive security solutions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our commitment to quality and customer satisfaction has made us the trusted partner for thousands of clients across various sectors including healthcare, corporate offices, financial institutions, and residential communities.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-primary/5 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Our Mission
                </h3>
                <p className="text-muted-foreground">
                  To provide world-class security services that protect assets, ensure safety, and provide peace of mind through innovation, expertise, and unwavering commitment to our clients.
                </p>
              </div>
              <div className="bg-primary/5 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground">
                  To be the leading security services provider recognized for excellence, innovation, and client satisfaction in delivering comprehensive and integrated security solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Our Core Values
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Shield className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Trust & Integrity
              </h3>
              <p className="text-muted-foreground">
                We operate with complete transparency and honesty in all our dealings.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Zap className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Excellence
              </h3>
              <p className="text-muted-foreground">
                We strive for the highest standards in every service we provide.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Customer Focus
              </h3>
              <p className="text-muted-foreground">
                Your satisfaction and security are our top priorities.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Award className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Innovation
              </h3>
              <p className="text-muted-foreground">
                We continuously adopt latest security technologies and practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Why Trust TRUST?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">26+</p>
              <p className="text-muted-foreground">Years of Industry Experience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">5000+</p>
              <p className="text-muted-foreground">Satisfied Clients Worldwide</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">24/7</p>
              <p className="text-muted-foreground">Continuous Support & Monitoring</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Comprehensive Services
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              We offer a complete range of security solutions designed to meet diverse needs:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Verified Personnel Biodata & Credentialing',
                'Specialized Work Experience in Healthcare Security',
                'Advanced Biometric Access Control',
                'Outsourcing Manpower Solutions',
                'Security Methodology & Planning',
                'Deployment & Implementation Services'
              ].map((service, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-background rounded-lg">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground">
                      <span className="text-sm font-bold">✓</span>
                    </div>
                  </div>
                  <p className="text-foreground font-medium">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold text-foreground">
              Ready to Learn More?
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our services, view our certifications, or contact us for a detailed discussion about your security needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/services" className="flex items-center gap-2">
                  View All Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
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
