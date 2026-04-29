import React from "react";
import FeatureCards from "./FeatureCards";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      
      {/* Hero Background */}
      <div
        className="w-full bg-cover bg-center"
        style={{
          backgroundImage: `url('/hero.jpg')`,
          backgroundAttachment: "fixed",
        }}
      >
        {/* Soft overlay */}
        <div className="bg-linear-to-r from-lime-50/70 via-lime-50/40 to-transparent backdrop-blur-xs">
          
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              {/* Left Content */}
              <div className="lg:col-span-6 animate-fade-right">

                <p
                  className="text-sm text-green-900 tracking-widest mb-3 uppercase opacity-0 animate-fade-up"
                  style={{ animationDelay: "100ms" }}
                >
                  Total Health Care Solution
                </p>

                <h1
  className="text-4xl sm:text-5xl lg:text-[56px] leading-tight font-extrabold mb-6 
  bg-linear-to-r from-green-900 via-lime-700/70 to-green-900
  bg-clip-text text-transparent
  opacity-0 animate-fade-up"
  style={{ animationDelay: "200ms" }}
>
  Your Most Trusted
  <br />
  <span className="block">
    Health Partner
  </span>
</h1>


                <p
                  className="text-green-900 max-w-xl mb-10 opacity-0 animate-fade-up"
                  style={{ animationDelay: "350ms" }}
                >
                  From scheduling appointments to receiving care, we make every
                  step easy, transparent, and centered around your comfort and
                  health needs.
                </p>

                {/* CTA Buttons */}
                <div
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 opacity-0 animate-fade-up"
                  style={{ animationDelay: "500ms" }}
                >
                  <Link
                    to="/sign-up"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-full 
                    bg-green-800 text-white font-semibold shadow-lg
                    hover:bg-green-700 hover:scale-105 hover:shadow-xl
                    transition-all duration-300"
                  >
                    Get Started
                  </Link>

                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-full 
                    bg-white border-2 border-green-800 text-green-800 font-semibold
                    hover:bg-green-100 hover:scale-105
                    transition-all duration-300"
                  >
                    Track Appointment
                  </Link>
                </div>
              </div>

              {/* Right Side Empty (Doctor image visible via background) */}
              <div className="hidden lg:block lg:col-span-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Feature Cards */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 -mt-14 md:-mt-20 relative z-20 animate-fade-up">
        <FeatureCards />
      </div>
    </section>
  );
}
