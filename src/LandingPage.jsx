import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import "./index.css";

function LandingPageImg() {
  return (
    <div>
      <div className="absolute top-0 w-full z-0">
        <img
          src="/images/landpage.svg"
          alt="Landing Background"
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [dashOpen, setDashOpen] = useState(false);
  const navigate = useNavigate();

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const navItems = ["Home", "About Us", "Profile"];

  return (
    <motion.div initial="hidden" animate="visible" variants={headerVariants} className="fixed top-0 w-full z-50">
      <header className="flex justify-between items-center px-4 sm:px-6 py-3 bg-[#001119] shadow-md opacity-95">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/images/Logo.svg" alt="Agent Paddi Logo" className="h-8 sm:h-10 mr-8" />
        </div>

        {/* Nav (hidden on mobile) */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) =>
            item === "Profile" ? (
              <Link
                key={item}
                to="/profile"
                className="text-gray-200 font-medium relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-green-500 after:transition-all hover:after:w-full"
              >
                {item}
              </Link>
            ) : item === "About Us" ? (
              <Link
                key={item}
                to="/aboutus"
                className="text-gray-200 font-medium relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-green-500 after:transition-all hover:after:w-full"
              >
                {item}
              </Link>
            ) : (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "")}`}
                className="text-gray-200 font-medium relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-green-500 after:transition-all hover:after:w-full"
              >
                {item}
              </a>
            )
          )}

          {/* Dashboard dropdown */}
          <div className="relative">
            <button
              onClick={() => setDashOpen((v) => !v)}
              className="text-gray-200 font-medium hover:text-green-500 transition flex items-center gap-1 relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-green-500 after:transition-all hover:after:w-full"
            >
              Dashboard <ChevronDown size={16} />
            </button>
            {dashOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-md shadow-lg overflow-hidden">
                <button
                  onClick={() => { setDashOpen(false); navigate("/clientdashboard"); }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  As a user
                </button>
                <button
                  onClick={() => { setDashOpen(false); navigate("/admindashboard"); }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  As an agent
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Buttons */}
        <div className="hidden sm:flex gap-3">
          <Link
            to="/signIn"
            className="px-3 sm:px-4 py-2 border border-green-500 text-green-500 text-sm sm:text-base rounded-md hover:bg-green-500 hover:text-white transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-3 sm:px-4 py-2 bg-green-500 text-white text-sm sm:text-base rounded-md hover:opacity-90"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-16 left-0 w-full bg-[#001119] flex flex-col gap-4 p-4 md:hidden"
          >
            {navItems.map((item) =>
              item === "Profile" ? (
                <Link
                  key={item}
                  to="/profile"
                  className="text-gray-200 font-medium hover:text-green-500 transition"
                >
                  {item}
                </Link>
              ) : item === "About Us" ? (
                <Link
                  key={item}
                  to="/aboutus"
                  className="text-gray-200 font-medium hover:text-green-500 transition"
                >
                  {item}
                </Link>
              ) : (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  className="text-gray-200 font-medium hover:text-green-500 transition"
                >
                  {item}
                </a>
              )
            )}
            <div className="flex flex-col gap-2 mt-2">
              <span className="text-gray-300 uppercase text-xs tracking-wide">Dashboard</span>
              <Link to="/clientdashboard" className="text-gray-200 font-medium hover:text-green-500 transition">
                As a user
              </Link>
              <Link to="/admindashboard" className="text-gray-200 font-medium hover:text-green-500 transition">
                As an agent
              </Link>
            </div>
            <Link to="/signIn" className="px-4 py-2 border border-green-500 text-green-500 rounded-md hover:bg-green-500 hover:text-white transition">
              Login
            </Link>
            <Link to="/signup" className="px-4 py-2 bg-green-500 text-white rounded-md hover:opacity-90">
              Sign Up
            </Link>
          </motion.div>
        )}
      </header>
    </motion.div>
  );
}

export { LandingPageImg, Header };
