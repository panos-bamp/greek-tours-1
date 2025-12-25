import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Shield, MapPin, Plane } from "lucide-react";

export default function AirportTransfers() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
            alt="Airport transfer"
            fill
            className="object-cover brightness-75"
            priority
          />
        </div>
        
        <div className="relative z-10 container-custom text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Airport transfers
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            With flight tracking and complimentary wait time, our airport service ensures smooth arrivals and departures
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                  <Plane className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Flight tracking</h3>
              <p className="text-gray-600">We monitor your flight status in real-time</p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                  <Clock className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Free wait time</h3>
              <p className="text-gray-600">60 minutes complimentary waiting for airport pickups</p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Meet & greet</h3>
              <p className="text-gray-600">Your chauffeur meets you at arrivals with a name sign</p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                  <Shield className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Fixed pricing</h3>
              <p className="text-gray-600">No hidden fees or surge pricing, ever</p>
            </div>
          </div>

          {/* Airport List */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">
              We serve all major Greek airports
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/airports/athens" className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-2">Athens International Airport (ATH)</h3>
                <p className="text-gray-600">Eleftherios Venizelos</p>
              </Link>
              
              <Link href="/airports/thessaloniki" className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-2">Thessaloniki Airport (SKG)</h3>
                <p className="text-gray-600">Macedonia International</p>
              </Link>
              
              <Link href="/airports/heraklion" className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-2">Heraklion Airport (HER)</h3>
                <p className="text-gray-600">Nikos Kazantzakis, Crete</p>
              </Link>
              
              <Link href="/airports/rhodes" className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-2">Rhodes Airport (RHO)</h3>
                <p className="text-gray-600">Diagoras International</p>
              </Link>
              
              <Link href="/airports/corfu" className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-2">Corfu Airport (CFU)</h3>
                <p className="text-gray-600">Ioannis Kapodistrias</p>
              </Link>
              
              <Link href="/airports/santorini" className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-2">Santorini Airport (JTR)</h3>
                <p className="text-gray-600">Thira National</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Book your airport transfer
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Start your journey stress-free with our premium airport transfer service
          </p>
          <Link href="/#booking" className="btn-secondary inline-flex items-center">
            Book now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
