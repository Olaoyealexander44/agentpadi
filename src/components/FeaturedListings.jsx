// src/components/FeaturedListings.jsx
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PropertyCard from "./PropertyCard";

// Import images from src/assets
import duplexImg from "../assets/duplex.svg";
import miniflatImg from "../assets/miniflat1.svg";
import house2Img from "../assets/house2.svg";

export default function FeaturedListings() {
  const scrollRef = useRef(null);

  const listings = [
    {
      img: duplexImg,
      title: "Duplex",
      rating: "4.5",
      location: "Ibadan, Nigeria",
      reviews: "1,000 reviews",
      features: ["4 Bedroom", "4 Bathroom", "Garage available"],
      price: "₦800,000 / year",
    },
    {
      img: miniflatImg,
      title: "Mini Flat",
      rating: "4.5",
      location: "Oshomogbo, Nigeria",
      reviews: "980 reviews",
      features: ["2 Bedroom", "2 Bathroom", "Garage available"],
      price: "₦600,000 / year",
    },
    {
      img: house2Img,
      title: "Room Self",
      rating: "4.2",
      location: "Lagos Island, Nigeria",
      reviews: "1,080 reviews",
      features: ["Main Room", "1 Bathroom", "No Garage"],
      price: "₦300,000 / year",
    },
    {
      img: duplexImg,
      title: "Luxury Duplex",
      rating: "4.8",
      location: "Abuja, Nigeria",
      reviews: "2,300 reviews",
      features: ["5 Bedroom", "5 Bathroom", "Garage available"],
      price: "₦1,200,000 / year",
    },
  ];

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
    <section className="bg-[#001119] text-white py-12 px-4 sm:px-6 mt-24 sm:mt-32">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 mr-8 gap-6 sm:gap-0">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-1 h-12 bg-gradient-to-b from-[#4DAA57] to-[#2d7a3a] rounded-full"></div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Featured Listings</h1>
            <p className="text-gray-300 text-sm sm:text-base">Discover your perfect home from our curated collection</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            aria-label="Scroll left"
            className="group p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="w-6 h-6 text-white group-hover:text-[#4DAA57] transition-colors" />
          </button>
          <button
            aria-label="Scroll right"
            className="group p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="w-6 h-6 text-white group-hover:text-[#4DAA57] transition-colors" />
          </button>
        </div>
      </div>

      {/* Property Cards Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {listings.map((listing, idx) => (
          <div key={idx} className="min-w-[280px] sm:min-w-[320px] lg:min-w-[360px] flex-shrink-0">
            <PropertyCard {...listing} />
          </div>
        ))}
      </div>
    </section>
  );
}
