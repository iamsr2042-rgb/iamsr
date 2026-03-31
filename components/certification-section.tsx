'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Award, CheckCircle2 } from 'lucide-react'

export default function CertificationSection() {
  return (
    <section id="certification" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Award className="w-4 h-4" />
            <span className="text-sm font-medium">Quality Assured</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ISO 9001:2015 Certified
          </h2>
          <p className="text-muted-foreground text-lg">
            Our commitment to excellence is backed by international quality standards
          </p>
        </div>

        {/* Certification Details */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          {/* Left - Certification Info */}
          <Card className="bg-card border-border p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              International Quality Management
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              ISO 9001:2015 certification demonstrates our dedication to maintaining the highest quality standards in all aspects of our security operations. This certification covers:
            </p>
            <ul className="space-y-3">
              {[
                'Quality management systems and processes',
                'Customer satisfaction and service delivery',
                'Continuous improvement methodologies',
                'Risk assessment and mitigation',
                'Personnel training and development',
                'Documentation and compliance procedures',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Right - Benefits */}
          <div className="space-y-4">
            <Card className="bg-primary/10 border-primary/20 p-6">
              <h4 className="font-semibold text-foreground mb-2">
                What This Means for You
              </h4>
              <p className="text-foreground">
                When you choose Trust Security Services, you're selecting a company that's been independently verified to meet rigorous international standards for quality and reliability.
              </p>
            </Card>

            <Card className="bg-card border-border p-6">
              <h4 className="font-semibold text-foreground mb-3">
                Key Assurances
              </h4>
              <div className="space-y-2">
                {[
                  '✓ Systematic quality management',
                  '✓ Consistent service excellence',
                  '✓ Transparent operations',
                  '✓ Regular audits and assessments',
                  '✓ Dedicated customer support',
                  '✓ Continuous innovation',
                ].map((assurance, index) => (
                  <p key={index} className="text-foreground text-sm">
                    {assurance}
                  </p>
                ))}
              </div>
            </Card>

            <Card className="bg-secondary text-secondary-foreground p-6">
              <h4 className="font-semibold mb-2">
                Industry Recognition
              </h4>
              <p className="text-sm">
                Our ISO certification is regularly reviewed and maintained through annual audits and continuous improvement initiatives.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
