import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "./searchcontext";
import { motion } from "framer-motion";

export default function SearchNav() {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedHousingType, setSelectedHousingType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  
  const navigate = useNavigate();
  const { updateSearchFilters, performSearch } = useSearch();

  const handleSearch = () => {
    const filters = {
      location: selectedLocation,
      type: selectedHousingType,
      category: selectedCategory,
    };
    
    updateSearchFilters(filters);
    performSearch(filters);
    navigate('/searchcontext');
  };

  // Animation variants
  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const buttonVariants = {
    hover: { scale: 1.1, transition: { type: "spring", stiffness: 300 } }
  };

  return (
    <motion.nav
      className="relative flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-2 w-11/12 sm:w-4/5 mx-auto mt-10 sm:mt-50 px-4 sm:px-6 py-4 bg-gray-200 border-2 border-green-500 rounded-2xl shadow-md"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Location Dropdown */}
      <div className="flex items-center gap-2 relative">
        <img src="/images/location icon.svg" alt="Location" className="w-5 h-5" />
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="appearance-none bg-transparent text-gray-800 font-medium hover:text-green-600 transition focus:outline-none cursor-pointer pr-6"
        >
          <option value="" disabled>Location</option>
          <option value="Lagos Nigeria">Lagos Nigeria</option>
          <option value="Ogbomosho Nigeria">Ogbomosho Nigeria</option>
          <option value="Ibadan Nigeria">Ibadan Nigeria</option>
          <option value="Abuja Nigeria">Abuja Nigeria</option>
          <option value="Others">Others</option>
        </select>
        <svg className="w-4 h-4 absolute right-0 pointer-events-none text-gray-700" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>

      {/* Housing Type Dropdown */}
      <div className="flex items-center gap-2 relative">
        <img src="/images/Search icon.svg" alt="Housing type" className="w-5 h-5" />
        <select
          value={selectedHousingType}
          onChange={(e) => setSelectedHousingType(e.target.value)}
          className="appearance-none bg-transparent text-gray-800 font-medium hover:text-green-600 transition focus:outline-none cursor-pointer pr-6"
        >
          <option value="" disabled>Housing type</option>
          <option value="Duplex">Duplex</option>
          <option value="Apartment">Apartment</option>
          <option value="Office">Office</option>
          <option value="Miniflat">Miniflat</option>
          <option value="Bungalow">Bungalow</option>
          <option value="Self-contained">Self-contained</option>
        </select>
        <svg className="w-4 h-4 absolute right-0 pointer-events-none text-gray-700" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>

      {/* Property Category Dropdown */}
      <div className="flex items-center gap-2 relative">
        <img src="/images/Price range Icon.svg" alt="Property Category" className="w-5 h-5" />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="appearance-none bg-transparent text-gray-800 font-medium hover:text-green-600 transition focus:outline-none cursor-pointer pr-6"
        >
          <option value="" disabled>Property Category</option>
          <option value="for rent">For Rent</option>
          <option value="for selling">For Selling</option>
        </select>
        <svg className="w-4 h-4 absolute right-0 pointer-events-none text-gray-700" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>

      {/* Search Button */}
      <motion.button
        onClick={handleSearch}
        variants={buttonVariants}
        whileHover="hover"
        className="p-2 rounded-full text-green-500 hover:bg-green-100 transition-colors"
      >
        <img src="/images/Search icon.svg" alt="Search" className="w-6 h-6" /> {/* Removed background */}
      </motion.button>
    </motion.nav>
  );
}
