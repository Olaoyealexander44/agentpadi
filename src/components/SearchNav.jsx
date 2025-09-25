import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "./searchcontext";

export default function SearchNav() {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedHousingType, setSelectedHousingType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  
  const navigate = useNavigate();
  const { updateSearchFilters, performSearch } = useSearch();

  const handleSearch = () => {
    // Update search filters in context
    const filters = {
      location: selectedLocation,
      type: selectedHousingType,
      category: selectedCategory
    };
    
    updateSearchFilters(filters);
    performSearch(filters);
    
    // Navigate to search results page
    navigate('/searchcontext');
  };

  return (
    <>
      {/* Mobile Design (Beautiful) - Only visible on mobile */}
      <div className="sm:hidden relative w-full mx-auto mt-6 px-4">
        {/* Background with gradient and decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-3xl opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-green-50/60 to-emerald-100/40 rounded-3xl backdrop-blur-sm"></div>
        
        {/* Main search container */}
        <nav className="relative bg-white/90 backdrop-blur-lg border border-green-200/50 rounded-3xl shadow-xl shadow-green-100/50 p-4">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              Find Your Dream Property
            </h2>
            <p className="text-gray-600 text-sm">Search through thousands of properties to find your perfect home</p>
          </div>

          {/* Search Form */}
          <div className="flex flex-col gap-4">
            {/* Location Dropdown */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <img src="/images/location icon.svg" alt="Location" className="w-4 h-4" />
                  Location
                </span>
              </label>
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full appearance-none bg-white/80 backdrop-blur border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-medium hover:border-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-300 cursor-pointer text-sm shadow-sm hover:shadow-md"
                >
                  <option value="" disabled>Select Location</option>
                  <option value="lagos Nigeria">Lagos, Nigeria</option>
                  <option value="Ogbomosho Nigeria">Ogbomosho, Nigeria</option>
                  <option value="Ibadan Nigeria">Ibadan, Nigeria</option>
                  <option value="Abuja Nigeria">Abuja, Nigeria</option>
                  <option value="others">Other Locations</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-green-500 transition-colors" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Housing Type Dropdown */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <img src="/images/Search icon.svg" alt="Housing type" className="w-4 h-4" />
                  Property Type
                </span>
              </label>
              <div className="relative">
                <select
                  value={selectedHousingType}
                  onChange={(e) => setSelectedHousingType(e.target.value)}
                  className="w-full appearance-none bg-white/80 backdrop-blur border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-medium hover:border-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-300 cursor-pointer text-sm shadow-sm hover:shadow-md"
                >
                  <option value="" disabled>Select Property Type</option>
                  <option value="Duplex">Duplex</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Office">Office Space</option>
                  <option value="miniflat">Mini Flat</option>
                  <option value="baungalow">Bungalow</option>
                  <option value="self-conatined">Self-contained</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-green-500 transition-colors" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Property Category Dropdown */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <img src="/images/Price range Icon.svg" alt="Property Category" className="w-4 h-4" />
                  Category
                </span>
              </label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full appearance-none bg-white/80 backdrop-blur border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-medium hover:border-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-300 cursor-pointer text-sm shadow-sm hover:shadow-md"
                >
                  <option value="" disabled>Select Category</option>
                  <option value="for rent">For Rent</option>
                  <option value="for selling">For Sale</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-green-500 transition-colors" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="w-full group relative overflow-hidden bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img src="/images/Search icon.svg" alt="Search" className="w-5 h-5 relative z-10" />
              <span className="relative z-10 text-sm">Search Properties</span>
            </button>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-green-200/30 to-emerald-300/30 rounded-full blur-xl"></div>
          <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-tr from-teal-200/30 to-green-300/30 rounded-full blur-lg"></div>
        </nav>
      </div>

      {/* Desktop/Tablet Design (Simple) - Hidden on mobile */}
      <nav className="hidden sm:flex relative flex-row justify-between items-center gap-2 lg:gap-4 w-11/12 sm:w-4/5 lg:w-3/4 xl:w-2/3 mx-auto mt-6 sm:mt-8 lg:mt-10 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 bg-gray-200 border-2 border-green-500 rounded-2xl shadow-md">
        {/* Location Dropdown */}
        <div className="flex items-center gap-2 relative w-auto min-w-0">
          <img src="/images/location icon.svg" alt="Location" className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="appearance-none bg-transparent text-gray-800 font-medium hover:text-green-600 transition focus:outline-none cursor-pointer pr-6 text-sm sm:text-base min-w-0 truncate"
          >
            <option value="" disabled>Location</option>
            <option value="lagos Nigeria">Lagos Nigeria</option>
            <option value="Ogbomosho Nigeria">Ogbomosho Nigeria</option>
            <option value="Ibadan Nigeria">Ibadan Nigeria</option>
            <option value="Abuja Nigeria">Abuja Nigeria</option>
            <option value="others">Others</option>
          </select>
          <svg className="w-3 sm:w-4 h-3 sm:h-4 absolute right-0 pointer-events-none text-gray-700 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>

        {/* Housing Type Dropdown */}
        <div className="flex items-center gap-2 relative w-auto min-w-0">
          <img src="/images/Search icon.svg" alt="Housing type" className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
          <select
            value={selectedHousingType}
            onChange={(e) => setSelectedHousingType(e.target.value)}
            className="appearance-none bg-transparent text-gray-800 font-medium hover:text-green-600 transition focus:outline-none cursor-pointer pr-6 text-sm sm:text-base min-w-0 truncate"
          >
            <option value="" disabled>Housing type</option>
            <option value="Duplex">Duplex</option>
            <option value="Apartment">Apartment</option>
            <option value="Office">Office</option>
            <option value="miniflat">Miniflat</option>
            <option value="baungalow">Bungalow</option>
            <option value="self-conatined">Self-contained</option>
          </select>
          <svg className="w-3 sm:w-4 h-3 sm:h-4 absolute right-0 pointer-events-none text-gray-700 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>

        {/* Property Category Dropdown */}
        <div className="flex items-center gap-2 relative w-auto min-w-0">
          <img src="/images/Price range Icon.svg" alt="Property Category" className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="appearance-none bg-transparent text-gray-800 font-medium hover:text-green-600 transition focus:outline-none cursor-pointer pr-6 text-sm sm:text-base min-w-0 truncate"
          >
            <option value="" disabled>Property Category</option>
            <option value="for rent">For Rent</option>
            <option value="for selling">For Selling</option>
          </select>
          <svg className="w-3 sm:w-4 h-3 sm:h-4 absolute right-0 pointer-events-none text-gray-700 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="p-2 sm:p-3 rounded-full text-green-500 hover:bg-green-100 transition-colors flex-shrink-0"
        >
          <img src="/images/Search icon.svg" alt="Search" className="w-5 sm:w-6 h-5 sm:h-6 bg-white rounded" />
        </button>
      </nav>
    </>
  );
}
