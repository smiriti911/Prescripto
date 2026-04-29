import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-linear-to-b from-green-900 to-green-950 text-lime-50">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Swasthya
            </h3>
            <p className="text-sm text-lime-200 leading-relaxed mb-6">
              Discover trusted doctors near you and book appointments
              effortlessly — online or in-clinic.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 flex items-center justify-center
                    rounded-full bg-green-800 text-lime-100
                    hover:bg-lime-300 hover:text-green-900
                    transition-all duration-300"
                  >
                    <Icon />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "Find Doctors", to: "/doctors" },
                { label: "Services", to: "/services" },
                { label: "Contact Us", to: "/contact" },
              ].map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.to}
                    className="text-lime-200 hover:text-white
                    transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-3 text-sm text-lime-200">
              <li>Doctor Consultation</li>
              <li>Online Appointments</li>
              <li>Emergency Assistance</li>
              <li>Health Checkups</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm text-lime-200">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-lime-300" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-lime-300" />
                support@medicare.com
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-lime-300 mt-1" />
                Meerut, Uttar Pradesh, India
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-800">
        <div
          className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16
          py-5 flex flex-col sm:flex-row justify-between items-center
          text-xs text-lime-300"
        >
          <p>
            © {new Date().getFullYear()} MediCare+. All rights reserved.
          </p>
          <div className="flex gap-4 mt-3 sm:mt-0">
            <span className="hover:text-white cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-white cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
}
