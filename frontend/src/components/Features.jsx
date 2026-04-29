import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt } from "react-icons/fa";

export default function Features() {
  return (
    <section className="bg-linear-to-b from-amber-50 to-lime-50 py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Content */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-6">
              Find Trusted Doctors,
  <br /> Near You.
            </h2>
<ul className="space-y-4 text-green-800 mb-8">
  <li className="flex gap-3">
    <span className="font-semibold text-green-700">1.</span>
    Discover nearby doctors based on specialty, location, and availability.
  </li>
  <li className="flex gap-3">
    <span className="font-semibold text-green-700">2.</span>
    View doctor profiles, experience, and patient reviews before booking.
  </li>
  <li className="flex gap-3">
    <span className="font-semibold text-green-700">3.</span>
    Book in-clinic or online consultations at your preferred time.
  </li>
</ul>


            <Link
              to="/doctors"
              className="inline-flex items-center px-7 py-3 rounded-full
              bg-green-800 text-white font-semibold
              shadow-md transition-all duration-300
              hover:bg-green-700 hover:scale-105 hover:shadow-xl"
            >
               Find Doctors
            </Link>
          </div>

          {/* Right Image Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              className="relative rounded-3xl
              shadow-xl transition-all duration-500
              hover:scale-[1.02] hover:shadow-2xl"
            >
              <img
                src="/doctor.jpg" // replace with your image
                alt="Doctor"
                className="w-full h-80 sm:h-120  max-w-md object-cover rounded-3xl"
              />

              {/* Floating Info */}
              <div
  className="absolute z-20 top-60 sm:top-30 -left-8 sm:-left-20
  bg-green-800 backdrop-blur
  px-2 py-2 rounded-xl shadow-lg
  border border-green-100
  transition-all duration-300
  hover:shadow-xl hover:-translate-y-1"
>
  <div className="flex items-start gap-3">
    
    {/* Calendar Icon */}
    <div className="shrink-0 w-10 h-10 rounded-full
      bg-lime-100 text-green-800
      flex items-center justify-center">
      <FaCalendarAlt className="text-lg" />
    </div>

    {/* Appointment Info */}
    <div>
      <p className="text-xs text-lime-200 font-medium">
        Upcoming Appointment
      </p>

      <p className="text-sm font-semibold text-lime-50 leading-tight">
        Dr. Smiriti Kapoor
      </p>

      <p className="text-xs text-lime-100 hidden sm:block">
        Tue, 24 Sep · 10:30 AM
      </p>
    </div>
  </div>
</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
