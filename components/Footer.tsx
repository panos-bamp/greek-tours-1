import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/press" className="text-gray-300 hover:text-white transition-colors">
                  Press
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-gray-300 hover:text-white transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-gray-300 hover:text-white transition-colors">
                  Become a chauffeur
                </Link>
              </li>
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h4 className="font-bold text-lg mb-4">For Business</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/business" className="text-gray-300 hover:text-white transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/corporations" className="text-gray-300 hover:text-white transition-colors">
                  Corporations
                </Link>
              </li>
              <li>
                <Link href="/travel-agencies" className="text-gray-300 hover:text-white transition-colors">
                  Travel agencies
                </Link>
              </li>
              <li>
                <Link href="/partnerships" className="text-gray-300 hover:text-white transition-colors">
                  Partnerships
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Cities */}
          <div>
            <h4 className="font-bold text-lg mb-4">Popular cities</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/cities/athens" className="text-gray-300 hover:text-white transition-colors">
                  Athens
                </Link>
              </li>
              <li>
                <Link href="/cities/thessaloniki" className="text-gray-300 hover:text-white transition-colors">
                  Thessaloniki
                </Link>
              </li>
              <li>
                <Link href="/cities/santorini" className="text-gray-300 hover:text-white transition-colors">
                  Santorini
                </Link>
              </li>
              <li>
                <Link href="/cities/mykonos" className="text-gray-300 hover:text-white transition-colors">
                  Mykonos
                </Link>
              </li>
              <li>
                <Link href="/cities/crete" className="text-gray-300 hover:text-white transition-colors">
                  Crete
                </Link>
              </li>
              <li>
                <Link href="/cities" className="text-gray-300 hover:text-white transition-colors">
                  All cities
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/services/airport-transfers" className="text-gray-300 hover:text-white transition-colors">
                  Airport transfers
                </Link>
              </li>
              <li>
                <Link href="/services/island-transfers" className="text-gray-300 hover:text-white transition-colors">
                  Island-to-island
                </Link>
              </li>
              <li>
                <Link href="/services/city-tours" className="text-gray-300 hover:text-white transition-colors">
                  City tours
                </Link>
              </li>
              <li>
                <Link href="/services/hourly" className="text-gray-300 hover:text-white transition-colors">
                  Hourly hire
                </Link>
              </li>
              <li>
                <Link href="/services/chauffeur" className="text-gray-300 hover:text-white transition-colors">
                  Chauffeur service
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Routes */}
          <div>
            <h4 className="font-bold text-lg mb-4">Popular routes</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/routes/athens-santorini" className="text-gray-300 hover:text-white transition-colors">
                  Athens - Santorini
                </Link>
              </li>
              <li>
                <Link href="/routes/athens-mykonos" className="text-gray-300 hover:text-white transition-colors">
                  Athens - Mykonos
                </Link>
              </li>
              <li>
                <Link href="/routes/athens-delphi" className="text-gray-300 hover:text-white transition-colors">
                  Athens - Delphi
                </Link>
              </li>
              <li>
                <Link href="/routes/athens-meteora" className="text-gray-300 hover:text-white transition-colors">
                  Athens - Meteora
                </Link>
              </li>
              <li>
                <Link href="/routes" className="text-gray-300 hover:text-white transition-colors">
                  All routes
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2025 Greek Luxury Transfers
            </div>
            
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy policy
              </Link>
              <Link href="/legal" className="hover:text-white transition-colors">
                Legal notice
              </Link>
              <Link href="/accessibility" className="hover:text-white transition-colors">
                Accessibility
              </Link>
            </div>

            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
