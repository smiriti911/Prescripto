import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { CiMenuKebab } from "react-icons/ci";
import { VscChromeClose } from "react-icons/vsc";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);


  const { user, logout } = useAuth();

  const navigate = useNavigate();
const [showDropdown, setShowDropdown] = useState(false);
const dropdownRef = useRef(null);





useEffect(() => {
  const handleClickOutside = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setShowDropdown(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

const handleLogout = () => {
  logout();            // 🔥 context handles state + storage
  setShowDropdown(false);
  navigate("/login");
};



  const navItems = [
    { name: "Home", path: "/" },
    { name: "Doctors", path: "/doctors" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 z-50 shadow-lg bg-lime-50/75 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-1 px-5 sm:px-10 ">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <img src={"/logo5.png"} alt="logo" className="h-11 w-auto object-contain" />
          <span className="text-2xl font-semibold text-green-700 hidden lg:block mt-2">Swasthya</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden sm:flex gap-6 md:gap-8 items-center ">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="relative group text-green-700 hover:text-green-600 font-semibold transition text-lg md:text-xl  mt-1"
            >
              {item.name}

              {/* Hover underline */}
      <span
        className="absolute left-0 -bottom-1 h-0.5 w-full
        bg-green-700
        scale-x-0 origin-left
        transition-transform duration-300
        group-hover:scale-x-100"
      />
            </Link>

            
          ))}
          
        </nav>
<div className="flex items-center gap-3 relative" ref={dropdownRef}>

  {user ? (
    <>
      {/* Profile Avatar */}
      <img
        src={user.photo || "/default-avatar.png"}
        alt="profile"
        onClick={() => setShowDropdown(!showDropdown)}
        className="w-10 h-10 rounded-full object-cover border-2 border-green-700
        cursor-pointer hover:scale-105 transition"
      />
      <span className="text-green-800 font-light">
        {user.name}
      </span>
      {/* Dropdown */}
      {showDropdown && (
        <div
          className="absolute right-0 top-14 w-44 bg-white rounded-xl shadow-lg
          border border-green-100 py-2 z-50"
        >

          {user.role === "patient" && (
            <Link
            to="/profile"
            onClick={() => setShowDropdown(false)}
            className="block px-4 py-2 text-green-800 hover:bg-green-50"
          >
            Profile
          </Link>
          )}
         

          {user.role === "doctor" && (
           <>
             <Link
            to="/doctor/profile"
            onClick={() => setShowDropdown(false)}
            className="block px-4 py-2 text-green-800 hover:bg-green-50"
          >
            Profile
          </Link>
            <Link
              to="/doctor/dashboard"
              onClick={() => setShowDropdown(false)}
              className="block px-4 py-2 text-green-800 hover:bg-green-50"
            >
              Dashboard
            </Link>
            </>
          )}

          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      )}
    </>
  ) : (
    <>
      <Link
        to="/login"
        className="px-4 py-1 bg-green-800/90 text-white rounded-md
        hover:bg-green-700 transition"
      >
        Login
      </Link>

      <Link
        to="/sign-up"
        className="px-2 py-1 text-green-800 rounded-md
        hover:bg-green-800/90 hover:text-white transition
        border-green-800 border-2"
      >
        Sign Up
      </Link>
    </>
  )}

  {/* Mobile Hamburger */}
  <button
    className="sm:hidden text-3xl text-green-800"
    onClick={() => setIsOpen(!isOpen)}
  >
    {isOpen ? <VscChromeClose /> : <CiMenuKebab />}
  </button>
</div>
</div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden bg-lime-50/75 backdrop-blur-sm absolute left-0 w-full shadow-lg py-6 px-6 flex flex-col gap-3 z-30">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="text-green-800 text-lg font-semibold hover:text-green-700"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}   

           {user.role === "patient" && (
            <Link
            to="/profile"
            onClick={() => setShowDropdown(false)}
            className="block font-semibold text-lg text-green-800 hover:text-green-700"
          >
            Profile
          </Link>
          )}    

          {user.role === "doctor" && (
           <>
             <Link
            to="/doctor/profile"
            onClick={() => setShowDropdown(false)}
            className="block font-semibold text-lg text-green-800 hover:text-green-700"
          >
            Profile
          </Link>
            <Link
              to="/doctor/dashboard"
              onClick={() => setShowDropdown(false)}
              className="block text-green-800 hover:bg-green-50"
            >
              Dashboard
            </Link>
            </>
          )}
          <button
            onClick={handleLogout}
            className="w-1/6 text-left px-2 py-2 bg-rose-100 text-rose-700 hover:bg-red-50 rounded-lg"
          >
            Logout
          </button>

          
         

          

        </div>
      )}
    </header>
  );
};

export default Navbar;
