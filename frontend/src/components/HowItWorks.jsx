import { FaCheckCircle, FaSearchLocation, FaCalendarCheck, FaUserMd, FaHeadset } from "react-icons/fa";

export default function HowItWorksSteps() {
  return (
    <section className="bg-lime-50 py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900">
            How It Works
          </h2>
          <p className="mt-4 text-green-700 max-w-xl mx-auto">
            A simple, guided process to help you find the right doctor and get care with confidence.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Connecting Line */}
          <div className="hidden md:block absolute top-7 left-0 right-0 h-2 rounded-2xl bg-lime-200" />

          <Step
            icon={<FaSearchLocation />}
            title="Discover Doctors"
            
          />

          <Step
            icon={<FaCalendarCheck />}
            title="Book Appointment"
          
          />

          <Step
            icon={<FaUserMd />}
            title="Get Care"
           
          />

        </div>
      </div>
    </section>
  );
}

const Step = ({ icon, title, text }) => (
  <div className="group relative text-center transition-transform duration-300 hover:scale-105">
    
    {/* Tick */}
    <div className="flex justify-center mb-4">
      <FaCheckCircle className="text-green-700 text-2xl group-hover:scale-110 transition-transform" />
    </div>

    {/* Icon */}
    <div className="flex justify-center mb-4">
      <div className="bg-white p-4 rounded-full shadow-md text-green-800 text-2xl
        group-hover:shadow-lg group-hover:bg-lime-50 transition-all">
        {icon}
      </div>
    </div>

    {/* Text */}
    <h3 className="text-lg font-semibold text-green-900 mb-2">
      {title}
    </h3>
    <p className="text-sm text-green-700 leading-relaxed">
      {text}
    </p>
  </div>
);
