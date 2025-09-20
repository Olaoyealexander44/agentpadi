import React, { createContext, useContext, useState, useEffect } from "react";
import PropertyCard from "./PropertyCard";

// Create the Search Context
const SearchContext = createContext();

// Custom hook to use the Search Context
export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};

// Search Provider Component
export const SearchProvider = ({ children }) => {
  const [searchFilters, setSearchFilters] = useState({
    location: "",
    type: "",
    category: ""
  });
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [allProperties, setAllProperties] = useState([]);
  const [isSearchActive, setIsSearchActive] = useState(false);

  // Load properties from localStorage
  useEffect(() => {
    const loadProperties = () => {
      try {
        const saved = localStorage.getItem("propertyListings");
        const properties = saved ? JSON.parse(saved) : [];
        setAllProperties(properties);
        if (!isSearchActive) {
          setFilteredProperties(properties);
        }
      } catch (error) {
        console.error("Error loading properties:", error);
        setAllProperties([]);
        setFilteredProperties([]);
      }
    };

    loadProperties();

    // Listen for property updates
    const handlePropertyUpdate = () => {
      loadProperties();
    };

    window.addEventListener('propertyListingsUpdated', handlePropertyUpdate);
    window.addEventListener('storage', handlePropertyUpdate);

    return () => {
      window.removeEventListener('propertyListingsUpdated', handlePropertyUpdate);
      window.removeEventListener('storage', handlePropertyUpdate);
    };
  }, [isSearchActive]);

  // Filter properties based on search criteria
  const filterProperties = (filters = searchFilters) => {
    if (!filters.location && !filters.type && !filters.category) {
      setFilteredProperties(allProperties);
      setIsSearchActive(false);
      return allProperties;
    }

    const filtered = allProperties.filter((property) => {
      const locationMatch = !filters.location || 
        property.location?.toLowerCase().includes(filters.location.toLowerCase());
      
      const typeMatch = !filters.type || 
        property.type?.toLowerCase().includes(filters.type.toLowerCase());
      
      const categoryMatch = !filters.category || 
        property.category?.toLowerCase().includes(filters.category.toLowerCase());

      return locationMatch && typeMatch && categoryMatch;
    });

    setFilteredProperties(filtered);
    setIsSearchActive(true);
    return filtered;
  };

  // Update search filters
  const updateSearchFilters = (newFilters) => {
    setSearchFilters(prev => ({ ...prev, ...newFilters }));
  };

  // Perform search
  const performSearch = (filters = searchFilters) => {
    return filterProperties(filters);
  };

  // Clear search
  const clearSearch = () => {
    setSearchFilters({ location: "", type: "", category: "" });
    setFilteredProperties(allProperties);
    setIsSearchActive(false);
  };

  const value = {
    searchFilters,
    filteredProperties,
    allProperties,
    isSearchActive,
    updateSearchFilters,
    performSearch,
    clearSearch,
    filterProperties
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};

// Search Results Display Component
export default function SearchResults() {

  const { filteredProperties, isSearchActive, clearSearch } = useSearch();

  // Import images from src/assets
  const duplexImg = "/images/duplex.svg";
  const miniflatImg = "/images/miniflat1.svg";
  const house2Img = "/images/house2.svg";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#0D0C22]">
                {isSearchActive ? 'Search Results' : 'All Properties'}
              </h1>
              <p className="text-gray-600 mt-1">
                {isSearchActive 
                  ? `Found ${filteredProperties.length} matching properties`
                  : `Showing ${filteredProperties.length} properties`
                }
              </p>
            </div>
            {isSearchActive && (
              <button
                onClick={clearSearch}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((property, index) => {
              const features = [];
              if (property.bedrooms) features.push(`${property.bedrooms} Bedroom${Number(property.bedrooms) > 1 ? 's' : ''}`);
              if (property.bathrooms) features.push(`${property.bathrooms} Bathroom${Number(property.bathrooms) > 1 ? 's' : ''}`);
              if (property.toilets) features.push(`${property.toilets} Toilet${Number(property.toilets) > 1 ? 's' : ''}`);
              if (property.parking !== undefined && property.parking !== "") features.push(`${property.parking} Parking`);

              return (
                <PropertyCard
                  key={`${property.type}-${property.location}-${index}`}
                  img={property.image || duplexImg}
                  title={property.type || "Property"}
                  location={property.location || "Nigeria"}
                  features={features}
                  category={property.category}
                  price={property.price ? `₦${property.price}` : undefined}
                  description={property.description}
                  views={property.views}
                  rating={property.rating}
                  onClick={() => {
                    // Increment view count
                    const savedListings = localStorage.getItem('propertyListings');
                    if (savedListings) {
                      try {
                        const listings = JSON.parse(savedListings);
                        const updatedListings = listings.map((listing, idx) => {
                          if (idx === index) {
                            return { ...listing, views: (listing.views || 0) + 1 };
                          }
                          return listing;
                        });
                        localStorage.setItem('propertyListings', JSON.stringify(updatedListings));
                        window.dispatchEvent(new CustomEvent('propertyListingsUpdated'));
                      } catch (error) {
                        console.error('Error updating views:', error);
                      }
                    }
                  }}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <img
              src="/images/searcherror.svg"
              alt="No results"
              className="mx-auto w-48 h-48 mb-6 opacity-50"
            />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {isSearchActive ? 'No matching properties found' : 'No properties available'}
            </h3>
            <p className="text-gray-500 mb-6">
              {isSearchActive 
                ? 'Try adjusting your search criteria or filters.'
                : 'No properties have been listed yet.'
              }
            </p>
            {isSearchActive && (
              <button
                onClick={clearSearch}
                className="px-6 py-3 bg-[#4DAA57] text-white rounded-lg hover:bg-[#3C8F47] transition-colors"
              >
                View All Properties
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
