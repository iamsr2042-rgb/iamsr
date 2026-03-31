'use client'

import { Card } from '@/components/ui/card'
import { Camera, Lock, Users, AlertCircle, Smartphone, Key } from 'lucide-react'

const services = [
  {
    icon: Camera,
    title: ' Verified Personnel Biodata & Credentialing',
    description: 'Technology-based access security using fingerprint, facial recognition, iris scan for restricted medical zones.',
  },
  {
    icon: Lock,
    title: 'Specialized Work Experience in Healthcare Security',
    description: 'Background verification, medical fitness, immunization, and certification of security staff.',
  },
  {
    icon: Users,
    title: 'Advanced Biometric Access Control',
    description: 'Prior experience in hospitals, clinics, emergency handling, and coordination with medical teams.',
  },
  {
    icon: AlertCircle,
    title: 'Outsourcing Manpower Solutions',
    description: 'We manage the entire employment lifecycle—from sourcing and  and performance monitoring—allowing.',
  },
  {
    icon: Smartphone,
    title: 'Methodology',
    description: 'Recruitment and screening process ,Biodata verification procedure, Supervision and quality assurance mechanism and Reporting framework.',
  },
  {
    icon: Key,
    title: 'Deployment Plan',
    description: 'Proposed manpower structure, Deployment timeline,  Replacement and backup strategy.',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Security Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive solutions tailored to meet your specific security needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="bg-card border-border hover:shadow-lg transition-shadow p-6 group"
              >
                <div className="mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
