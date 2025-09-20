// src/components/BrowseOptions.jsx
import { useNavigate } from "react-router-dom";

// Import images from src/assets
import apartmentImg from "../assets/apartment.jpg";
import duplexImg from "../assets/duplex.svg";
import miniflatImg from "../assets/miniflat1.svg";
import house2Img from "../assets/house2.svg";
import bungalowImg from "../assets/bungalow.jpg";
import officeImg from "../assets/office.webp";

export default function BrowseOptions() {
  const navigate = useNavigate();
  const options = [
    {
      img: apartmentImg,
      title: "Apartments",
      typeValue: "Apartment",
    },
    {
      img: duplexImg,
      title: "Duplexes",
      typeValue: "Duplex",
    },
    {
      img: miniflatImg,
      title: "Mini Flats",
      typeValue: "miniflat",
    },
    {
      img: house2Img,
      title: "Self-Contained",
      // Map to the current value used in properlisting select
      typeValue: "self-conatined",
    },
    {
      img: bungalowImg,
      title: "Bungalows",
      // Map to the current value used in properlisting select
      typeValue: "baungalow",
    },
    {
      img: officeImg,
      title: "Offices",
      typeValue: "Office",
    },
  ];

  return (
    <section className="bg-green-600 text-white py-10 px-4 sm:px-6 rounded-lg mt-10">
      <h1 className="text-xl sm:text-2xl font-bold mb-6 text-center sm:text-left">
        Browse by Options
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
        {options.map((opt, idx) => (
          <div
            key={idx}
            onClick={() => navigate('/listpage', { state: { filterType: opt.typeValue } })}
            className="bg-green-700 rounded-lg p-4 text-center w-full sm:w-60 shadow-md hover:scale-105 transition cursor-pointer"
          >
            <img
              src={opt.img}
              alt={opt.title}
              className="w-full rounded-md mb-3"
            />
            <h2 className="text-lg font-semibold">{opt.title}</h2>
          </div>
        ))}
      </div>
    </section>
  );
}
