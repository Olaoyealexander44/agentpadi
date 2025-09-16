import { useState } from "react";
import { Menu, X } from "lucide-react"; // tailwind icon lib
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full flex justify-between items-center px-4 sm:px-6 py-3 bg-[#001119] shadow-md opacity-95 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src="/images/Logo.svg" alt="Agent Paddi Logo" className="h-8 sm:h-10 mr-8" />
        {/* <h1 className="text-base sm:text-lg font-semibold text-gray-200">Agent Paddi</h1> */}
      </div>

      {/* Nav (hidden on mobile) */}
      <nav className="hidden md:flex gap-8">
        {["Home", "About Us", "Properties", "Services", "Contact"].map((item) => (
          <a key={item} href={`#${item.toLowerCase().replace(" ", "")}`} className="text-gray-200 font-medium hover:text-green-500 transition">
            {item}
          </a>
        ))}
      </nav>

      {/* Buttons */}
      <div className="hidden sm:flex gap-3">
        <Link to="/signIn" className="px-3 sm:px-4 py-2 border border-green-500 text-green-500 text-sm sm:text-base rounded-md hover:bg-green-500 hover:text-white transition">
          Login
        </Link>
        <Link to="/signup" className="px-3 sm:px-4 py-2 bg-green-500 text-white text-sm sm:text-base rounded-md hover:opacity-90">
          Sign Up
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button onClick={() => setOpen(!open)} className="md:hidden text-white">
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-[#001119] flex flex-col gap-4 p-4 md:hidden">
          {["Home", "About Us", "Profile", "Services", "Contact", "Dashboard"].map((item) => (
            item === "Dashboard" ? (
              <Link key={item} to="/clientdashboard" className="text-gray-200 font-medium hover:text-green-500 transition">
                {item}
              </Link>
            ) : item === "Profile" ? (
              <Link key={item} to="/profile" className="text-gray-200 font-medium hover:text-green-500 transition">
                {item}
              </Link>
            ) : item === "About Us" ? (
              <Link key={item} to="/aboutus" className="text-gray-200 font-medium hover:text-green-500 transition">
                {item}
              </Link>
            ) : (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "")}`} className="text-gray-200 font-medium hover:text-green-500 transition">
                {item}
              </a>
            )
          ))}
          <Link to="/signIn" className="px-4 py-2 border border-green-500 text-green-500 rounded-md hover:bg-green-500 hover:text-white transition">
            Login
          </Link>
          <Link to="/signup" className="px-4 py-2 bg-green-500 text-white rounded-md hover:opacity-90">
            Sign Up
          </Link>
        </div>
      )}
    </header>
  );
}
