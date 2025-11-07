import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="flex-1 py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6">
              AI Solutions for Small Businesses
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-4 italic font-medium">
              This AI automates your workflows, analyzes your data, and works 24/7 — even when you're closed.
            </p>
            <p className="text-lg text-slate-600 mb-8">
              Transform your business with intelligent automation and data-driven insights. We make enterprise-level AI accessible and affordable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full text-base bg-green-600 hover:bg-green-700 font-semibold">
                <Link href="/contact">
                  Yes, Show Me How to Grow My Business <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full text-base">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
            
            {/* Trust Signals */}
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-slate-600 text-sm">
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>No long-term contracts</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>Expert support team</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
              Why Choose Nexus Connective?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We specialize in delivering AI solutions tailored for small businesses worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: "Intelligent Automation", desc: "Automate repetitive tasks and free up your team" },
              { title: "Data-Driven Insights", desc: "Make smarter decisions with AI-powered analytics" },
              { title: "Rapid Implementation", desc: "Get up and running quickly with our streamlined process" },
              { title: "Secure & Compliant", desc: "Enterprise-grade security with data protection" },
              { title: "Dedicated Support", desc: "Expert team providing ongoing support and training" },
              { title: "Custom Solutions", desc: "Tailored AI implementations for your business needs" },
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-white rounded-lg border border-[rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A1F44] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 text-slate-200">
            Join small businesses already leveraging AI to grow faster and work smarter
          </p>
          <Button asChild size="lg" className="rounded-full text-base bg-green-600 hover:bg-green-700 font-semibold">
            <Link href="/contact">
              Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Nexus Connective</h3>
              <p className="text-sm text-slate-600">
                Empowering small businesses with cutting-edge AI solutions. Transform your operations and unlock new possibilities.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-sm text-slate-600 hover:text-slate-900">Home</Link></li>
                <li><Link href="/services" className="text-sm text-slate-600 hover:text-slate-900">Services</Link></li>
                <li><Link href="/about" className="text-sm text-slate-600 hover:text-slate-900">About</Link></li>
                <li><Link href="/case-studies" className="text-sm text-slate-600 hover:text-slate-900">Case Studies</Link></li>
                <li><Link href="/contact" className="text-sm text-slate-600 hover:text-slate-900">Contact</Link></li>
                <li><Link href="/demo" className="text-sm text-slate-600 hover:text-slate-900">Demo</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Services</h4>
              <ul className="space-y-2">
                <li><Link href="/services" className="text-sm text-slate-600 hover:text-slate-900">AI Chatbots</Link></li>
                <li><Link href="/services" className="text-sm text-slate-600 hover:text-slate-900">Automation</Link></li>
                <li><Link href="/services" className="text-sm text-slate-600 hover:text-slate-900">Predictive Analytics</Link></li>
                <li><Link href="/services" className="text-sm text-slate-600 hover:text-slate-900">Document Processing</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-600" />
                  <a href="mailto:support@nexusconnective.co.uk" className="text-sm text-slate-600 hover:text-slate-900">
                    support@nexusconnective.co.uk
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-slate-600" />
                  <a href="tel:+441773308511" className="text-sm text-slate-600 hover:text-slate-900">
                    +44 (0)1773 308511
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-600" />
                  <span className="text-sm text-slate-600">Nottingham, UK</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 text-center text-sm text-slate-600">
            <p>© 2025 Nexus Connective. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
