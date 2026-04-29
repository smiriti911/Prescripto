import {
  FaHeartbeat,
  FaBaby,
  FaBrain,
  FaFire,
  FaUserMd,
  FaHandsHelping,
  FaArrowRight
} from "react-icons/fa";

import { Link } from "react-router-dom";

const services = [
  {
    title: "General Care",
    desc: "Comprehensive primary healthcare with trusted physicians and modern facilities.",
    icon: <FaUserMd />,
    index: "01",
  },
  {
    title: "Labor & Delivery",
    desc: "Safe maternity care with experienced doctors and compassionate support.",
    icon: <FaBaby />,
    index: "02",
  },
  {
    title: "Heart & Vascular",
    desc: "Advanced cardiac care with expert diagnosis and treatment solutions.",
    icon: <FaHeartbeat />,
    index: "03",
  },
  {
    title: "Mental Health",
    desc: "Confidential mental wellness support focused on long-term well-being.",
    icon: <FaHandsHelping />,
    index: "04",
  },
  {
    title: "Neurology",
    desc: "Specialized care for brain and nervous system disorders.",
    icon: <FaBrain />,
    index: "05",
  },
  {
    title: "Burn Treatment",
    desc: "Emergency and long-term burn care with expert medical attention.",
    icon: <FaFire />,
    index: "06",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-amber-50 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900">
            Our Medical Services
          </h2>
          <p className="mt-4 text-green-700">
            World-class healthcare services designed to support your health
            journey at every stage.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-14">
          {services.map((service, i) => (
            <ServiceItem key={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

const ServiceItem = ({ title, desc, icon, index }) => (
  <div className="group relative bg-lime-100 rounded-2xl p-8 shadow-md hover:scale-105 transition-all duration-300">

    {/* Index badge */}
    <span
      className="absolute right-2 text-xs font-semibold px-3 py-1 rounded-full
      bg-green-800 text-lime-100"
    >
      {index}
    </span>

    {/* Icon */}
    <div className="text-green-800 text-3xl mb-4 transition-transform duration-300 group-hover:scale-110">
      {icon}
    </div>

    {/* Title */}
    <h3 className="text-lg font-semibold text-green-900 mb-2">
      {title}
    </h3>

    {/* Description */}
    <p className="text-sm text-green-700 leading-relaxed max-w-sm">
      {desc}
    </p>

    {/* Action */}
    <Link
      to="/doctors"
      className="mt-4 w-10 h-10 rounded-full border border-green-800
      flex items-center justify-center text-green-800
      transition-all duration-300
      group-hover:bg-green-800 group-hover:text-white group-hover:scale-110"
      aria-label="View service"
    >
      <FaArrowRight />
    </Link>
  </div>
);
