'use client'

import Header from '@/components/header'
import ServicesSection from '@/components/services-section'
import Footer from '@/components/footer'

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <ServicesSection />
      </div>
      <Footer />
    </main>
  )
}
