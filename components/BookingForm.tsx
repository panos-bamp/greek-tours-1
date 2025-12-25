"use client";

import { useState } from "react";
import { MapPin, Calendar, Clock, Search } from "lucide-react";

export default function BookingForm() {
  const [tripType, setTripType] = useState<"oneway" | "hourly">("oneway");

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-4xl mx-auto">
      {/* Trip Type Toggle */}
      <div className="flex space-x-2 mb-6 bg-gray-100 rounded-lg p-1">
        <button
          className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
            tripType === "oneway"
              ? "bg-white shadow-md"
              : "text-gray-600 hover:text-black"
          }`}
          onClick={() => setTripType("oneway")}
        >
          One way
        </button>
        <button
          className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
            tripType === "hourly"
              ? "bg-white shadow-md"
              : "text-gray-600 hover:text-black"
          }`}
          onClick={() => setTripType("hourly")}
        >
          By the hour
        </button>
      </div>

      {tripType === "oneway" ? (
        /* One Way Form */
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="From (Address, airport, hotel...)"
                className="input-field pl-12"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="To (Address, airport, hotel...)"
                className="input-field pl-12"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="input-field pl-12"
              />
            </div>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="time"
                className="input-field pl-12"
              />
            </div>
            <button className="btn-primary flex items-center justify-center">
              <Search className="mr-2 h-5 w-5" />
              Search
            </button>
          </div>

          <p className="text-sm text-gray-600 text-center">
            Chauffeur will wait 15 minutes free of charge
          </p>
        </div>
      ) : (
        /* Hourly Form */
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="From (Address, airport, hotel...)"
                className="input-field pl-12"
              />
            </div>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select className="input-field pl-12">
                <option>2 hours</option>
                <option>3 hours</option>
                <option>4 hours</option>
                <option>6 hours</option>
                <option>8 hours</option>
                <option>Full day (10 hours)</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="input-field pl-12"
              />
            </div>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="time"
                className="input-field pl-12"
              />
            </div>
            <button className="btn-primary flex items-center justify-center">
              <Search className="mr-2 h-5 w-5" />
              Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
