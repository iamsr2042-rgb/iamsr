'use client'

import { Check } from 'lucide-react'
import { Card } from '@/components/ui/card'

const reasons = [
  'ISO 9001:2015 Certified for Quality Management',
  'Experienced and Professional Security Team',
  '24/7 Monitoring and Response Support',
  'State-of-the-art Technology Solutions',
  'Customized Security Plans for Every Client',
  'Competitive Pricing and Flexible Contracts',
  'Rapid Response to Security Incidents',
  'Complete Background Checked Personnel',
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why Choose <span className="text-primary">Trust Security</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We understand that security is not just about technology—it's about peace of mind. Our commitment to excellence, innovation, and customer satisfaction sets us apart.
            </p>

            {/* Features List */}
            <div className="space-y-3">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <p className="text-foreground">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card */}
          <div className="space-y-6">
            <Card className="bg-background border-border p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Our Commitment
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Every client is unique, and we believe in providing personalized security solutions that fit your specific needs and budget. Our team works closely with you to understand your challenges and deliver results that exceed expectations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With Trust Security Services, you're not just getting a vendor—you're getting a dedicated partner committed to your safety and security.
              </p>
            </Card>

            <Card className="bg-primary text-primary-foreground p-8">
              <h3 className="text-2xl font-bold mb-2">
                Emergency Support
              </h3>
              <p className="mb-4">
                Our rapid response team is always ready to assist
              </p>
              <div className="text-3xl font-bold">
                +1-800-SECURITY
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
