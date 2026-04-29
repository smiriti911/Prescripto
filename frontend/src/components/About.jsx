import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="bg-linear-to-b from-lime-100 to-amber-50 py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-16 items-center">
          
          {/* Image */}
          <div className="lg:col-span-4 group">
            <div className="overflow-hidden rounded-3xl shadow-lg transition-all duration-500 
                            group-hover:shadow-2xl">
              <img
                src="/About.jpg" // replace with your image
                alt="About us"
                className="w-full h-96 sm:h-96 object-cover 
                           transition-transform duration-500 
                           group-hover:scale-105"
              />
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7 group transition-transform duration-300 hover:-translate-y-1">
            
            <p className="text-sm uppercase tracking-widest text-green-700 mb-3">
              About Us
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-green-900 mb-6">
              Compassionate Care, <br className="hidden sm:block" />
              Built on Trust & Technology
            </h2>

            <p className="text-green-800 leading-relaxed mb-4 max-w-2xl">
              We are committed to making healthcare accessible, transparent,
              and stress-free. Our platform connects patients with trusted,
              verified doctors while simplifying appointment booking and care
              management.
            </p>

            <p className="text-green-800 leading-relaxed mb-8 max-w-2xl">
              By combining modern technology with a patient-first approach,
              we ensure that your healthcare journey is smooth, informed,
              and focused entirely on your well-being.
            </p>

            {/* CTA */}
            <Link
              to="/doctors"
              className="inline-flex items-center px-8 py-3 rounded-full 
                         bg-green-800 text-white font-semibold
                         shadow-md transition-all duration-300
                         hover:bg-green-700 hover:scale-105 hover:shadow-xl"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
