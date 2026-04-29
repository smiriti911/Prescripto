import {
  FaUserMd,
  FaAllergies,
  FaBaby,
} from "react-icons/fa";

import { GiStomach, GiBrain } from "react-icons/gi";
import { FaPersonPregnant, FaHeartPulse } from "react-icons/fa6";
const specialties = [
  { name: "General Physician", icon: <FaUserMd /> },
  { name: "Gynecologist", icon: <FaPersonPregnant /> },
  { name: "Cardiologist", icon: <FaHeartPulse /> },
  { name: "Pediatrician", icon: <FaBaby /> },
  { name: "Neurologist", icon: <GiBrain /> },
  { name: "Gastroenterologist", icon: <GiStomach /> },
];

export default function FindBySpeciality() {
  return (
    <section className="bg-green-900 py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-lime-100">
            Find by Speciality
          </h2>
          <p className="mt-4 text-lime-200/80">
            Simply browse through our extensive list of trusted doctors and
            schedule your appointment hassle-free.
          </p>
        </div>

        {/* Specialities */}
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-6 place-items-center ">
          {specialties.map((item, index) => (
            <SpecialityItem key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

const SpecialityItem = ({ icon, name }) => (
  <div className="group flex flex-col items-center cursor-pointer transition-transform duration-300 hover:-translate-y-2">
    
    {/* Icon Circle */}
    <div
      className="w-24 h-24 rounded-full bg-linear-to-br from-lime-100 to-green-100
      flex items-center justify-center text-green-800 text-6xl
      shadow-md group-hover:shadow-xl
      group-hover:ring-4 group-hover:ring-green-200/50
      transition-all duration-300"
    >
      <div className="group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
    </div>

    {/* Label */}
    <p className="mt-4 text-sm font-medium text-lime-100 text-center group-hover:text-green-100 transition-colors">
      {name}
    </p>
  </div>
);
