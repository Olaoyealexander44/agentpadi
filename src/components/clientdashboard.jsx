import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function SavedHousesDashboard() {
  const [sort, setSort] = useState("recent");

  const houses = [
    {
      id: 1,
      title: "Modern Family House",
      street: "12B Willow Street",
      time: "2 days ago",
      status: "active",
      price: "₦1,850,000 / annum",
      img: "/images/houserent2.svg",
    },
    {
      id: 2,
      title: "Lakeview Apartment",
      street: "420 Market Avenue",
      time: "5 days ago",
      status: "pending",
      price: "₦1,200,000 / annum",
      img: "/images/houserent2.svg",
    },
    {
      id: 3,
      title: "Luxury Downtown Loft",
      street: "89 King Street",
      time: "1 week ago",
      status: "not-available",
      price: "₦2,600,000 / annum",
      img: "/images/houserent2.svg",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Topbar */}
      <header className="bg-[#0D0C22] text-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-4 p-4">
          <div className="flex items-center gap-3">
            <img src="/images/Logo.svg" alt="Logo" className="w-14 h-14" />
            <h1 className="text-xl font-bold">My Saved Houses</h1>
          </div>

          <form className="flex items-center gap-2">
            <input
              type="search"
              placeholder="Search address or name"
              className="bg-[#1b1a33] text-white rounded-lg px-3 py-2 w-full border border-[#2a2944] focus:outline-none"
            />
            <button type="button" className="bg-[#4DAA57] hover:brightness-105 text-white rounded-lg px-3 py-2">Search</button>
          </form>

          <div className="flex items-center gap-2 justify-end">
            <span>Hi, Alex</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        {/* Booking Notice */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#4DAA57] text-white font-semibold p-3 rounded-xl shadow"
        >
          ✅ You have <span className="font-bold">1 active booking</span>
        </motion.div>

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-4">
          <div className="text-center shadow bg-white rounded-lg">
            <div className="p-4">
              <p className="text-3xl font-bold">4</p>
              <p className="text-gray-500">Houses Saved</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-4">
          <div className="w-48">
            <select
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="recent">Most Recent</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
          <button type="button" className="bg-[#1b1a33] text-white border border-[#2a2944] rounded-lg px-3 py-2 flex items-center gap-2">
            <Search className="w-4 h-4" /> Advanced
          </button>
        </div>

        {/* Saved Houses */}
        <div className="shadow bg-white rounded-lg">
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-4">Saved Properties</h3>
            <div className="flex flex-col gap-3">
              {houses.map((house) => (
                <motion.div
                  key={house.id}
                  whileHover={{ scale: 1.02 }}
                  className="flex flex-col md:flex-row items-start md:items-center justify-between bg-gray-50 p-3 rounded-xl border"
                >
                  <div className="flex items-center gap-3">
                    <img src={house.img} alt="House" className="w-24 h-20 rounded-lg object-cover" />
                    <div>
                      <h4 className="text-lg font-medium">{house.title}</h4>
                      <p className="text-gray-500 text-sm">{house.street}</p>
                      <p className="text-gray-400 text-xs">Saved: {house.time}</p>
                    </div>
                  </div>
                  <div className="text-right md:text-right mt-2 md:mt-0">
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-bold text-white ${house.status === "active"
                        ? "bg-[#4DAA57]"
                        : house.status === "pending"
                          ? "bg-[#FFC73C] text-black"
                          : "bg-red-500"
                        }`}
                    >
                      {house.status === "not-available" ? "Not Available" : house.status.charAt(0).toUpperCase() + house.status.slice(1)}
                    </span>
                    <p className="font-semibold mt-1">{house.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-gray-500 py-6">
        © 2025 HomeFinder · <a href="#" className="hover:underline">Privacy</a> · <a href="#" className="hover:underline">Terms</a>
      </footer>
    </div>
  );
}
