import React from "react";
import { FaHome, FaHeadset, FaClock } from "react-icons/fa";
const Card = ({ title, subtitle, children, blue, delay = 0, className="" }) => (
  <div
    className={`group rounded-xl p-8 shadow-md transition-all duration-300
      hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl
      ${blue 
        ? "bg-green-900 text-white hover:ring-2 hover:ring-lime-300/40"
        : "bg-lime-100 text-green-800 hover:ring-2 hover:ring-green-900"
      }
      animate-fade-slide+     ${className}
    `}
    style={{
      minHeight: 260,
      animationDelay: `${delay}ms`,
    }}
  >
    {/* Icon */}
    <div
      className={`text-3xl mb-4 transition-all duration-300
        group-hover:scale-110 group-hover:-translate-y-1
        ${blue ? "text-white" : "text-green-900"}
      `}
    >
      {children}
    </div>

    {/* Title */}
    <h3 className="text-xl font-semibold mb-2">
      {title}
    </h3>

    {/* Subtitle */}
    <div
      className={`text-sm leading-relaxed transition-colors duration-300
        ${blue ? "text-lime-100/90" : "text-green-950"}
      `}
    >
      {subtitle}
    </div>
  </div>
);

export default function FeatureCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 py-4">
      {/* Card 1 */}
      <Card
        title="Why Choose Us?"
        subtitle="Our team of specialists combines advanced medical technology with personalized attention to deliver trusted care you can rely on every day."
        blue
      >
        <img
          src="/logo6.png"
          alt="logo"
          className="h-11 w-auto object-contain"
        />
      </Card>

      {/* Card 2 */}
      <Card
        title="Appointment"
        subtitle="With digital convenience and expert medical support, we ensure faster appointments, accurate diagnoses and a smooth healthcare experience."

        className="hidden sm:block"
      
      >
        <FaHome />
      </Card>

      {/* Card 3 */}
      <Card
        title="Emergency Cases"
        subtitle="Dependable doctors, timely support, and an unwavering commitment to improving your health."
        className="hidden sm:block"
      >
        <FaHeadset />
      </Card>

      {/* Card 4 */}
      <Card
        title="Working Hours"
        subtitle={
          <>
            <div className="mb-2 text-sm text-green-900">
              Timing schedule
            </div>
            <div className="text-sm text-green-900">
              Sun - Wed : 8:00 - 17:00
              <br />
              Thu - Fri : 9:00 - 17:00
            </div>
          </>
        }
        className="hidden sm:block"
      >
        <FaClock />
      </Card>
    </div>
  );
}
