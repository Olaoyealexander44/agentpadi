import { useState } from 'react';

export default function SearchNav() {
  const [location, setLocation] = useState('');
  const [housingType, setHousingType] = useState('');
  const [propertyCategory, setPropertyCategory] = useState('');

  const handleSearch = () => {
    console.log('Search filters:', { location, housingType, propertyCategory });
    // Add search functionality here
  };

  return (
    <nav className="relative flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-2 w-11/12 sm:w-4/5 mx-auto mt-10 sm:mt-50 px-4 sm:px-6 py-4 bg-gray-200 border-2 border-green-500 rounded-2xl shadow-md">
      
      {/* Location Dropdown */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <img src="/images/location icon.svg" alt="Location" className="w-5 h-5 flex-shrink-0" />
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="flex-1 bg-transparent text-gray-800 font-medium focus:outline-none focus:text-green-600 cursor-pointer min-w-0"
        >
          <option value="">Location</option>
          <option value="lagos Nigeria">Lagos Nigeria</option>
          <option value="Ogbomosho Nigeria">Ogbomosho Nigeria</option>
          <option value="Ibadan Nigeria">Ibadan Nigeria</option>
          <option value="Abuja Nigeria">Abuja Nigeria</option>
          <option value="others">Others</option>
        </select>
        <img src="/images/ARROW1.svg" alt="arrow" className="w-4 h-4 hidden sm:inline flex-shrink-0" />
      </div>

      {/* Housing Type Dropdown */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <img src="/images/Search icon.svg" alt="Housing type" className="w-5 h-5 flex-shrink-0" />
        <select
          value={housingType}
          onChange={(e) => setHousingType(e.target.value)}
          className="flex-1 bg-transparent text-gray-800 font-medium focus:outline-none focus:text-green-600 cursor-pointer min-w-0"
        >
          <option value="">Housing type</option>
          <option value="Duplex">Duplex</option>
          <option value="Apartment">Apartment</option>
          <option value="Office">Office</option>
          <option value="miniflat">Miniflat</option>
          <option value="baungalow">Bungalow</option>
          <option value="self-conatined">Self-contained</option>
        </select>
        <img src="/images/ARROW1.svg" alt="arrow" className="w-4 h-4 hidden sm:inline flex-shrink-0" />
      </div>

      {/* Property Category Dropdown */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <img src="/images/Price range Icon.svg" alt="Property Category" className="w-5 h-5 flex-shrink-0" />
        <select
          value={propertyCategory}
          onChange={(e) => setPropertyCategory(e.target.value)}
          className="flex-1 bg-transparent text-gray-800 font-medium focus:outline-none focus:text-green-600 cursor-pointer min-w-0"
        >
          <option value="">Property Category</option>
          <option value="for rent">For Rent</option>
          <option value="for selling">For Selling</option>
        </select>
        <img src="/images/ARROW1.svg" alt="arrow" className="w-4 h-4 hidden sm:inline flex-shrink-0" />
      </div>

      {/* Search Button */}
      <button 
        onClick={handleSearch}
        className="p-2 rounded-full text-green-500 hover:bg-green-50 transition-colors flex-shrink-0"
      >
        <img src="/images/Search icon.svg" alt="Search" className="w-6 h-6 bg-white rounded" />
      </button>
    </nav>
  );
}
