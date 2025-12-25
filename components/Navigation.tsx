"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-black">
              GREEK TRANSFERS
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="relative group">
              <button 
                className="flex items-center space-x-1 text-gray-700 hover:text-black font-medium"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <span>Our services</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              
              {servicesOpen && (
                <div 
                  className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link href="/services/airport-transfers" className="block px-4 py-3 hover:bg-gray-50">
                    Airport transfers
                  </Link>
                  <Link href="/services/island-transfers" className="block px-4 py-3 hover:bg-gray-50">
                    Island-to-island
                  </Link>
                  <Link href="/services/city-tours" className="block px-4 py-3 hover:bg-gray-50">
                    City tours
                  </Link>
                  <Link href="/services/hourly" className="block px-4 py-3 hover:bg-gray-50">
                    Hourly hire
                  </Link>
                </div>
              )}
            </div>
            
            <Link href="/business" className="text-gray-700 hover:text-black font-medium">
              For business
            </Link>
            
            <Link href="/about" className="text-gray-700 hover:text-black font-medium">
              About us
            </Link>
            
            <Link href="/help" className="text-gray-700 hover:text-black font-medium">
              Help
            </Link>
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center space-x-6">
            <button className="text-gray-700 hover:text-black font-medium">
              English
            </button>
            <Link href="/signin" className="text-gray-700 hover:text-black font-medium">
              Sign in
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-4">
            <Link 
              href="/services" 
              className="block py-2 text-gray-700 hover:text-black font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Our services
            </Link>
            <Link 
              href="/business" 
              className="block py-2 text-gray-700 hover:text-black font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              For business
            </Link>
            <Link 
              href="/about" 
              className="block py-2 text-gray-700 hover:text-black font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              About us
            </Link>
            <Link 
              href="/help" 
              className="block py-2 text-gray-700 hover:text-black font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Help
            </Link>
            <hr />
            <Link 
              href="/signin" 
              className="block py-2 text-gray-700 hover:text-black font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign in
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
