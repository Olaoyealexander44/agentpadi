import React from "react";

export default function ListPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#5DC64F] to-[#4DAA57] text-[#001119] font-sans">
            {/* HEADER */}
            <header className="flex items-center gap-3 p-5 text-white font-semibold text-lg bg-white/10 backdrop-blur border-b border-white/20">
                <img src="/images/backarrow.svg" alt="Back" className="w-6" />
                <h2>My Listing</h2>
            </header>

            {/* OVERVIEW */}
            <section className="text-center text-white bg-white/5 m-5 p-8 rounded-xl backdrop-blur-sm">
                <h1 className="text-2xl md:text-3xl font-bold mb-3 drop-shadow">
                    Statistics Overview
                </h1>
                <p className="text-lg font-light opacity-90">
                    Get insights into your properties’ performance and activity
                </p>
            </section>

            {/* STATISTICS CARDS */}
            <div className="flex flex-wrap gap-5 p-5 justify-center">
                {[
                    { icon: "lucidehome.svg", title: "Total Listing", text: "0 active listings" },
                    { icon: "view.svg", title: "Monthly Views", text: "0 views this month" },
                    { icon: "timeactive.svg", title: "Total Active Days", text: "0 active days" }
                ].map((item, idx) => (
                    <div
                        key={idx}
                        className="bg-white rounded-2xl p-6 w-60 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
                    >
                        <div className="flex flex-col items-center gap-2 mb-2">
                            <img src={`/images/${item.icon}`} alt={item.title} className="w-7 h-7" />
                            <h2 className="text-lg font-semibold">{item.title}</h2>
                        </div>
                        <p className="text-sm text-gray-600">{item.text}</p>
                    </div>
                ))}
            </div>

            {/* PORTFOLIO LISTINGS */}
            <div className="flex flex-col gap-12 p-5">
                {[1, 2, 3].map((_, idx) => (
                    <div
                        key={idx}
                        className="relative max-w-4xl mx-auto bg-white rounded-2xl p-6 shadow-xl flex flex-col gap-4"
                    >
                        {/* Delete Button */}
                        <div className="absolute -top-10 right-0 flex items-center gap-2 text-red-600 bg-white/90 backdrop-blur px-3 py-2 rounded-xl shadow-md text-sm cursor-pointer hover:-translate-y-1 transition">
                            <img src="/images/deletebin.svg" alt="Delete" className="w-4 h-4" />
                            <p>Delete Listing</p>
                        </div>

                        {/* Two-column layout */}
                        <div className="flex flex-col md:flex-row gap-5">
                            {/* Left image */}
                            <img
                                src="/images/images1.svg"
                                alt="Property"
                                className="w-full md:w-1/2 h-64 md:h-72 object-cover rounded-xl shadow"
                            />

                            {/* Right content */}
                            <div className="flex-1 flex flex-col justify-between gap-4">
                                <div>
                                    <p className="bg-gradient-to-r from-green-600 to-green-500 text-white text-center rounded-lg py-2 px-4 text-sm font-semibold shadow-md md:self-end w-full md:w-40">
                                        Active
                                    </p>
                                    <p className="text-2xl font-bold text-gray-800 leading-snug mt-2">
                                        4-Bedroom Semi-Detached Duplex
                                    </p>
                                    <p className="underline text-gray-600 mt-1">Lekki, Lagos</p>
                                </div>

                                <div className="border-t border-gray-300 pt-3 text-sm text-gray-700 space-y-2">
                                    <p>
                                        Situated in the prestigious Lekki County Homes, this home offers a perfect blend of comfort, style, and security.
                                    </p>
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                        <p className="text-lg font-extrabold">₦850,000,000</p>
                                        <p className="text-gray-600">Includes taxes | Agency Fee: 5%</p>
                                        <button className="bg-[#001119] text-white rounded-md py-2 px-4 text-sm hover:bg-black transition">
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
