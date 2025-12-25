import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Car, Leaf, Clock, Star, Users } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import ServiceCard from "@/components/ServiceCard";
import RouteCard from "@/components/RouteCard";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1920&q=80"
            alt="Luxury car in Greece"
            fill
            className="object-cover brightness-75"
            priority
          />
        </div>
        
        <div className="relative z-10 container-custom text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The premium chauffeur
            <br />
            service in Greece
          </h1>
          
          {/* Booking Form */}
          <div className="mt-12">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-secondary py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Shield className="h-10 w-10 mb-3" />
              <h3 className="font-bold text-lg">Safety First</h3>
            </div>
            <div className="flex flex-col items-center">
              <Car className="h-10 w-10 mb-3" />
              <h3 className="font-bold text-lg">Premium Fleet</h3>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-10 w-10 mb-3" />
              <h3 className="font-bold text-lg">Always On Time</h3>
            </div>
            <div className="flex flex-col items-center">
              <Leaf className="h-10 w-10 mb-3" />
              <h3 className="font-bold text-lg">Eco-Friendly</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Our services
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard
              image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
              title="Island-to-island transfers"
              description="Your stress-free solution for seamless travel between Greek islands with professional chauffeurs."
              link="/services/island-transfers"
            />
            
            <ServiceCard
              image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
              title="Airport transfers"
              description="With flight tracking and complimentary wait time, our airport service ensures smooth arrivals and departures."
              link="/services/airport-transfers"
            />
            
            <ServiceCard
              image="https://images.unsplash.com/photo-1503457574462-bd27054394c1?w=800&q=80"
              title="City tours"
              description="Explore Athens, Thessaloniki, and other Greek cities with our knowledgeable chauffeurs and luxury vehicles."
              link="/services/city-tours"
            />
            
            <ServiceCard
              image="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80"
              title="Hourly hire"
              description="For by-the-hour bookings or full-day chauffeur hire, enjoy total flexibility, reliability and comfort."
              link="/services/hourly"
            />
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">
              Popular routes
            </h2>
            <Link 
              href="/routes" 
              className="text-lg font-semibold hover:underline hidden md:block"
            >
              See all routes
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <RouteCard
              from="Athens"
              to="Santorini"
              duration="4h 30m"
              distance="380 km"
            />
            <RouteCard
              from="Athens"
              to="Mykonos"
              duration="3h 45m"
              distance="320 km"
            />
            <RouteCard
              from="Thessaloniki"
              to="Halkidiki"
              duration="1h 30m"
              distance="85 km"
            />
            <RouteCard
              from="Athens"
              to="Delphi"
              duration="2h 30m"
              distance="180 km"
            />
            <RouteCard
              from="Athens"
              to="Meteora"
              duration="4h 15m"
              distance="350 km"
            />
            <RouteCard
              from="Crete (Heraklion)"
              to="Chania"
              duration="2h"
              distance="145 km"
            />
            <RouteCard
              from="Athens"
              to="Nafplio"
              duration="2h"
              distance="140 km"
            />
            <RouteCard
              from="Rhodes"
              to="Lindos"
              duration="1h"
              distance="50 km"
            />
          </div>
          
          <div className="text-center mt-8 md:hidden">
            <Link 
              href="/routes" 
              className="text-lg font-semibold hover:underline"
            >
              See all routes
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                  <Shield className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Safety first</h3>
              <p className="text-gray-600 leading-relaxed">
                Travel confidently knowing your safety is our top priority. We handle every detail with care to ensure your journey is exceptional.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                  <Car className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium fleet</h3>
              <p className="text-gray-600 leading-relaxed">
                Experience luxury travel in our meticulously maintained Mercedes-Benz and BMW vehicles, perfect for any occasion.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                  <Leaf className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Sustainable travel</h3>
              <p className="text-gray-600 leading-relaxed">
                All our rides support carbon offset programs, helping preserve Greece's natural beauty for future generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready for your journey?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Book your premium chauffeur service and experience the best of Greece in comfort and style.
          </p>
          <Link href="#booking" className="btn-secondary inline-flex items-center">
            Book now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
