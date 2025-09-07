import React from "react";
import Header from "./layout/Header";
import Footer from "./layout/Footer";

export default function StatisticsOverview() {
    return (
        <div className="bg-[#5DC64F] min-h-screen text-[#001119] font-sans flex flex-col">
            <Header />
            <div className="pt-20 pb-10 flex-1">
                {/* ===== HEADER ===== */}
                <header className="flex items-center gap-3 p-4 text-white font-semibold">
                    <img src="/images/backarrow.svg" alt="Back" className="w-6" />
                    <h2 className="text-lg">My Listing</h2>
                </header>

                {/* ===== OVERVIEW ===== */}
                <section className="px-5 py-6 text-white">
                    <h1 className="text-2xl font-bold mb-2">Statistics Overview</h1>
                    <p className="text-base">
                        Get insights into your properties’ performance and activity
                    </p>
                </section>

                {/* ===== STATISTICS CARDS ===== */}
                <div className="flex flex-wrap gap-5 p-5">
                    {/* Card 1 */}
                    <div className="bg-white rounded-xl shadow-md p-5 flex-1 min-w-[250px] text-center flex flex-col items-center hover:-translate-y-1 transition-transform">
                        <div className="flex flex-col items-center gap-2 mb-3">
                            <img src="/images/lucidehome.svg" alt="Home" className="w-7 h-7" />
                            <h2 className="text-lg font-semibold">Total Listing</h2>
                        </div>
                        <p className="text-gray-600 text-sm">0 active listings</p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white rounded-xl shadow-md p-5 flex-1 min-w-[250px] text-center flex flex-col items-center hover:-translate-y-1 transition-transform">
                        <div className="flex flex-col items-center gap-2 mb-3">
                            <img src="/images/view.svg" alt="Views" className="w-7 h-7" />
                            <h2 className="text-lg font-semibold">Monthly Views</h2>
                        </div>
                        <p className="text-gray-600 text-sm">0 views this month</p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white rounded-xl shadow-md p-5 flex-1 min-w-[250px] text-center flex flex-col items-center hover:-translate-y-1 transition-transform">
                        <div className="flex flex-col items-center gap-2 mb-3">
                            <img src="/images/timeactive.svg" alt="Active Time" className="w-7 h-7" />
                            <h2 className="text-lg font-semibold">Total Active Days</h2>
                        </div>
                        <p className="text-gray-600 text-sm">0 active days</p>
                    </div>
                </div>

                {/* ===== NO LISTINGS ===== */}
                <div className="flex flex-col items-center justify-center text-center text-white px-5 py-10">
                    <img src="/images/listsearch.svg" alt="No listings" className="w-20 mb-4" />
                    <p className="text-base">No properties found</p>
                    <p className="text-base">No home has been uploaded yet. Make a listing now</p>
                </div>

                {/* ===== ADD NEW LISTING BUTTON ===== */}
                <div className="mx-auto mb-10 px-6 py-3 bg-[#4DAA57] text-white font-semibold text-center rounded-lg cursor-pointer hover:bg-[#3c8c44] transition-colors w-fit">
                    <h2 className="text-lg">Add new listing</h2>
                </div>
            </div>
            <Footer />
        </div>
    );
}
