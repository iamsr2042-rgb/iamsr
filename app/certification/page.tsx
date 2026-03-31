'use client'

import Header from '@/components/header'
import CertificationSection from '@/components/certification-section'
import Footer from '@/components/footer'

export default function CertificationPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <CertificationSection />
      </div>
      <Footer />
    </main>
  )
}
