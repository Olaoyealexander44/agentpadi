// src/components/FeaturedListings.jsx
import { useRef } from "react";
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
    <section className="bg-[#001119] text-white py-12 px-4 sm:px-6 mt-8 ">
      {/* Section Header */}
      <div className="flex flex-col  sm:flex-row justify-between items-center mb-3 mr-8 gap-4 sm:gap-0">
        <h1 className="text-2xl sm:text-3xl font-bold m1-8">Featured Listings</h1>
        <div className="flex gap-3">
          <img
            src="/images/arrowfunction2.png"
            alt="left"
            className="w-6 cursor-pointer"
            onClick={() => scroll("left")}
          />
          <img
            src="/images/arrowfunction1.png"
            alt="right"
            className="w-6 cursor-pointer"
            onClick={() => scroll("right")}
          />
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
