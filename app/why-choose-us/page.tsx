'use client'

import Header from '@/components/header'
import WhyChooseUs from '@/components/why-choose-us'
import Footer from '@/components/footer'

export default function WhyChooseUsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <WhyChooseUs />
      </div>
      <Footer />
    </main>
  )
}
