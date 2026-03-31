import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Award, Users, Target, Heart } from 'lucide-react'

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About <span className="bg-gradient-to-r from-primary via-blue-600 to-blue-800 bg-clip-text text-transparent">TRUST</span> Security Services
            </h1>
            <p className="text-lg text-muted-foreground">
              Leading the security industry with innovation, integrity, and excellence for over two decades
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              Our Company
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p>
                Trust Security Services LTD (TSSL) is a premier security solutions provider dedicated to protecting 
                businesses, institutions, and individuals with comprehensive, cutting-edge security services. Since our 
                establishment, we have been committed to delivering excellence in every aspect of our operations.
              </p>
              <p>
                With over 20 years of industry experience, TSSL has built a sterling reputation as a trusted partner 
                for organizations seeking world-class security solutions. Our ISO 9001:2015 certification reflects our 
                unwavering commitment to quality and continuous improvement.
              </p>
              <p>
                We combine advanced technology with expert personnel to deliver customized security solutions that 
                meet the unique needs of our clients. Our team of highly trained professionals works 24/7 to ensure 
                the safety and security of those we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Award, title: 'Excellence', description: 'Delivering superior quality in every service we provide' },
              { icon: Heart, title: 'Trust', description: 'Building lasting relationships through integrity and transparency' },
              { icon: Users, title: 'Partnership', description: 'Working collaboratively with clients as true partners' },
              { icon: Target, title: 'Innovation', description: 'Embracing advanced technology and modern solutions' },
            ].map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Managing Director */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Leadership
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="flex justify-center">
                <div className="relative w-64 h-80 rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/managing-director.png"
                    alt="Managing Director - Trust Security Services"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Managing Director
                </h3>
                <p className="text-lg font-semibold text-primary mb-6">
                  Trust Security Services LTD
                </p>
                <div className="prose prose-lg max-w-none space-y-4 text-muted-foreground">
                  <p>
                    Our Managing Director brings decades of expertise in the security industry and a passionate 
                    commitment to excellence. Under their visionary leadership, TSSL has grown to become a trusted 
                    name in comprehensive security solutions.
                  </p>
                  <p>
                    With a deep understanding of modern security challenges and a forward-thinking approach, our 
                    Managing Director has successfully navigated the company through industry evolution while 
                    maintaining the highest standards of service quality and client satisfaction.
                  </p>
                  <p>
                    Their commitment to innovation, continuous improvement, and employee development has shaped 
                    TSSL's culture of excellence and made us the preferred security partner for organizations across 
                    various sectors.
                  </p>
                </div>

                {/* Key Achievements */}
                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="font-bold text-foreground mb-4">Key Achievements</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span>ISO 9001:2015 Certification - Ensuring quality excellence</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span>5000+ Satisfied Clients - Across multiple sectors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span>24/7 Operations - Round-the-clock security coverage</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span>Advanced Technology - State-of-the-art security systems</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide comprehensive, innovative, and reliable security solutions that protect our clients' 
                assets, people, and interests. We are committed to exceeding expectations through cutting-edge 
                technology, highly trained personnel, and unwavering dedication to excellence.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted and respected security services provider, recognized for innovation, integrity, 
                and excellence. We aspire to set industry standards that prioritize client safety, continuous improvement, 
                and the development of a skilled, committed workforce.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
