import React from "react";
import { Link } from "react-router-dom";

export default function ListProperty() {
    return (
        <div className="bg-[#5BC24D] min-h-screen text-[#333] font-sans pt-20">
            <h1 className="text-center text-[#001119] py-10 px-4 text-4xl font-bold">
                List your property on <span className="text-white">Agent Paddi</span>
            </h1>

            <div className="flex flex-wrap justify-center gap-6 p-6">
                {/* Card 1 */}
                <div className="bg-[#E6FDC9] flex flex-col items-center gap-5 p-6 rounded-xl shadow-md max-w-sm flex-1">
                    <img
                        src="/images/houserent2.svg"
                        alt="House rent illustration"
                        className="w-full h-56 object-cover rounded-lg"
                    />
                    <h2 className="text-lg text-center leading-relaxed">
                        List your home for rent effortlessly and connect with potential
                        tenants. Start now!
                    </h2>
                    <Link to="/propertylisting" className="bg-[#5BC24D] text-white font-bold py-3 px-6 rounded-lg transition hover:bg-[#49A83D]">
                        List your property
                    </Link>
                </div>

                {/* Card 2 */}
                <div className="bg-[#E6FDC9] flex flex-col items-center gap-5 p-6 rounded-xl shadow-md max-w-sm flex-1">
                    <img
                        src="/images/houserent2.svg"
                        alt="House rent illustration"
                        className="w-full h-56 object-cover rounded-lg"
                    />
                    <h2 className="text-lg text-center leading-relaxed">
                        List your home for rent effortlessly and connect with potential
                        tenants. Start now!
                    </h2>
                    <Link to="/propertylisting" className="bg-[#5BC24D] text-white font-bold py-3 px-6 rounded-lg transition hover:bg-[#49A83D]">
                        List your property
                    </Link>
                </div>
            </div>
        </div>
    );
}
