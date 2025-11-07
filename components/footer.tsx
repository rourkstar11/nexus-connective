import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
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
              <li>
                <Link href="/" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services#chatbots" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  AI Chatbots
                </Link>
              </li>
              <li>
                <Link href="/services#automation" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Automation
                </Link>
              </li>
              <li>
                <Link href="/services#analytics" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Predictive Analytics
                </Link>
              </li>
              <li>
                <Link href="/services#document" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Document Processing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-slate-600 mt-0.5 flex-shrink-0" />
                <a href="mailto:support@nexusconnective.co.uk" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  support@nexusconnective.co.uk
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-slate-600 mt-0.5 flex-shrink-0" />
                <a href="tel:+441773308511" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  +44 (0)1773 308511
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-600">
                  Nottingham, UK
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 pt-8">
          <p className="text-center text-sm text-slate-600">
            © 2025 Nexus Connective. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
