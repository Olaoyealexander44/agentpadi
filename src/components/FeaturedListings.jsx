// src/components/FeaturedListings.jsx
import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PropertyCard from "./PropertyCard";
import { useNavigate } from "react-router-dom";

// Import images from src/assets
import duplexImg from "../assets/duplex.svg";
import miniflatImg from "../assets/miniflat1.svg";
import house2Img from "../assets/house2.svg";

export default function FeaturedListings() {
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);

  // Load dynamic listings from localStorage, fallback to defaults
  useEffect(() => {
    try {
      const saved = localStorage.getItem("propertyListings");
      const parsed = saved ? JSON.parse(saved) : [];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setListings(parsed);
      } else {
        // Fallback demo data
        setListings([
          {
            image: duplexImg,
            type: "Duplex",
            location: "Ibadan, Nigeria",
            bedrooms: 4,
            bathrooms: 4,
            toilets: 4,
            parking: 2,
            category: "for rent",
            price: "800000",
            description: "Experience luxury living in this spacious 4-bedroom duplex located in a peaceful, well-secured neighborhood in Ibadan. Features include modern kitchen with granite countertops, spacious living areas with high ceilings, master bedroom with walk-in closet, and private parking for 2 vehicles. The property offers excellent ventilation, 24/7 security, and is close to shopping centers, schools, and hospitals. Perfect for families seeking comfort and tranquility.",
          },
          {
            image: miniflatImg,
            type: "Mini Flat",
            location: "Oshomogbo, Nigeria",
            bedrooms: 2,
            bathrooms: 2,
            toilets: 2,
            parking: 1,
            category: "for rent",
            price: "600000",
            description: "Discover this charming 2-bedroom mini flat designed for modern living in Oshomogbo. The property features an open-plan living area, fully fitted kitchen with modern appliances, two well-ventilated bedrooms with built-in wardrobes, and two bathrooms with contemporary fixtures. Located in a quiet residential area with easy access to public transportation, markets, and recreational facilities. Ideal for small families or young professionals.",
          },
          {
            image: house2Img,
            type: "Room Self",
            location: "Lagos Island, Nigeria",
            bedrooms: 1,
            bathrooms: 1,
            toilets: 1,
            parking: 0,
            category: "for rent",
            price: "300000",
            description: "Affordable self-contained studio apartment in the heart of Lagos Island. This compact yet functional space features a combined living/sleeping area, kitchenette with essential appliances, private bathroom, and excellent natural lighting. Located within walking distance to major business districts, banks, and transportation hubs. Perfect for young professionals, students, or anyone seeking budget-friendly accommodation in a prime location.",
          },
        ]);
      }
    } catch (_) {
      // If parsing fails, keep default fallback above
    }
  }, []);

  // Function to scroll left/right
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8; // scroll by ~80% of container width

      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-[#001119] text-white mt-6 sm:mt-8 lg:mt-12 xl:mt-16">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6 lg:mb-8 gap-3 sm:gap-4 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
            <div className="w-1 h-6 sm:h-8 lg:h-10 bg-gradient-to-b from-[#4DAA57] to-[#2d7a3a] rounded-full"></div>
            <div className="text-center sm:text-left">
              <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white">Featured Listings</h1>
              <p className="text-gray-300 text-xs sm:text-sm lg:text-base mt-1">Discover your perfect home from our curated collection</p>
            </div>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <button
              aria-label="Scroll left"
              className="group p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 text-white group-hover:text-[#4DAA57] transition-colors" />
            </button>
            <button
              aria-label="Scroll right"
              className="group p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 text-white group-hover:text-[#4DAA57] transition-colors" />
            </button>
          </div>
        </div>

        {/* Property Cards Carousel */}
        <div className="relative pb-6 sm:pb-8">
          <div ref={scrollRef} className="flex gap-3 sm:gap-4 lg:gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-4">
            {listings.map((l, idx) => {
              const features = [];
              if (l.bedrooms) features.push(`${l.bedrooms} Bedroom${Number(l.bedrooms) > 1 ? 's' : ''}`);
              if (l.bathrooms) features.push(`${l.bathrooms} Bathroom${Number(l.bathrooms) > 1 ? 's' : ''}`);
              if (l.toilets) features.push(`${l.toilets} Toilet${Number(l.toilets) > 1 ? 's' : ''}`);
              if (l.parking !== undefined && l.parking !== "") features.push(`${l.parking} Parking`);
              return (
                <div key={idx} className="min-w-[260px] sm:min-w-[300px] md:min-w-[320px] lg:min-w-[360px] xl:min-w-[380px] flex-shrink-0">
                  <PropertyCard
                    img={l.image || duplexImg}
                    title={l.type || "Property"}
                    location={l.location || "Nigeria"}
                    features={features}
                    category={l.category}
                    price={l.price ? `₦${l.price}` : undefined}
                    description={l.description}
                    views={l.views}
                    rating={l.rating}
                    onClick={() => {
                      // Increment view count
                      const savedListings = localStorage.getItem('propertyListings');
                      if (savedListings) {
                        try {
                          const listings = JSON.parse(savedListings);
                          // Find the property by matching key properties
                          const propertyIndex = listings.findIndex(listing =>
                            listing.type === l.type &&
                            listing.location === l.location &&
                            listing.price === l.price &&
                            listing.description === l.description
                          );

                          if (propertyIndex !== -1) {
                            // Increment views count
                            listings[propertyIndex].views = (listings[propertyIndex].views || 0) + 1;

                            // Update localStorage
                            localStorage.setItem('propertyListings', JSON.stringify(listings));

                            // Dispatch event to notify admin dashboard
                            window.dispatchEvent(new Event('propertyListingsUpdated'));

                            console.log(`Property view count updated: ${listings[propertyIndex].views}`);
                          }
                        } catch (error) {
                          console.error('Error updating view count:', error);
                        }
                      }

                      // Navigate to property details
                      navigate('/propertydetails', { state: { ...l } });
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
