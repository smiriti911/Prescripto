import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    q: "What does this medical platform offer?",
    a: "Our platform helps you discover nearby verified doctors, view their profiles, and book appointments instantly—both online and in-clinic.",
  },
  {
    q: "How do I book an appointment?",
    a: "Search for doctors by specialty or location, choose a suitable time slot, and confirm your appointment in just a few clicks.",
  },
  {
    q: "Can I consult doctors online?",
    a: "Yes, many doctors on our platform offer secure online consultations in addition to in-person visits.",
  },
  {
    q: "Are the doctors verified?",
    a: "All doctors listed on our platform are verified professionals with valid credentials and experience.",
  },
  {
    q: "Do you provide emergency care?",
    a: "While we don’t replace emergency services, we help you quickly connect with available doctors for urgent consultations.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-linear-to-b from-lime-50 via-white to-lime-50 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left Image */}
          <div className="lg:col-span-5 flex justify-center group">
            <div className="relative rounded-3xl overflow-hidden shadow-xl transition-all duration-500 group-hover:shadow-2xl">
              <img
                src="/doctor.jpg"
                alt="Doctor"
                className="w-full max-w-md object-cover
                transition-transform duration-500 group-hover:scale-105"
              />
              {/* Soft glow */}
              <div className="absolute inset-0 bg-green-200/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Right FAQs */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-4xl font-extrabold text-green-900 mb-10 leading-tight">
              Most questions by our <br /> beloved patients
            </h2>

            <div className="space-y-5">
              {faqs.map((faq, index) => {
                const isOpen = index === openIndex;

                return (
                  <div
                    key={index}
                    className={`group rounded-2xl border
                    transition-all duration-300
                    ${
                      isOpen
                        ? "bg-linear-to-r from-lime-100/60 to-white border-green-300 shadow-md"
                        : "bg-white border-green-100 hover:border-green-300 hover:shadow-md"
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="w-full flex justify-between items-center
                      px-6 pt-1 text-left"
                    >
                      <span
                        className={`font-medium transition-colors duration-300
                        ${
                          isOpen
                            ? "text-green-900"
                            : "text-green-800 group-hover:text-green-900"
                        } pt-1`}
                      >
                        {faq.q}
                      </span>

                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center
                        transition-all duration-300
                        ${
                          isOpen
                            ? "bg-green-800 text-white rotate-180"
                            : "bg-green-100 text-green-800 group-hover:bg-green-800 group-hover:text-white"
                        }`}
                      >
                        {isOpen ? <FaMinus /> : <FaPlus />}
                      </span>
                    </button>

                    {/* Answer */}
                    <div
                      className={`grid transition-all duration-300 ease-out
                      ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden px-6 pb-1 text-sm text-green-800 leading-relaxed">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
