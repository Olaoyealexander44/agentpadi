import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function PropertyDetails() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { state: listing = {} } = useLocation();

    return (
        <div className="bg-[#4DAA57] min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-[#0D0C22] text-white text-center py-4 text-2xl font-bold">
                Property Details
            </header>

            {/* Main Container */}
            <main className="max-w-5xl w-full mx-auto px-4 py-6 flex flex-col gap-6">
                {/* Property Card */}
                <section className="bg-white rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6 p-6 transition-transform hover:-translate-y-1 hover:shadow-xl">
                    {/* Property Image */}
                    <div>
                        <img
                            src={listing.image || "house2.svg"}
                            alt={listing.type || "Property"}
                            className="rounded-xl w-full h-full object-cover"
                        />
                        <button className="mt-3 bg-[#0D0C22] hover:bg-[#4DAA57] text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                            See More Pictures
                        </button>
                    </div>

                    {/* Property Info */}
                    <div className="flex flex-col">
                        <h2 className="text-2xl font-bold text-[#0D0C22] mb-2">
                            {listing.type || "Property"}
                        </h2>

                        <div className="flex flex-wrap gap-2 mb-3">
                            {listing.category && (
                                <span className="bg-[#4DAA57] text-white text-xs px-3 py-1 rounded-full">🏷 {listing.category}</span>
                            )}
                            {listing.type && (
                                <span className="bg-[#4DAA57] text-white text-xs px-3 py-1 rounded-full">🏠 {listing.type}</span>
                            )}
                            {listing.location && (
                                <span className="bg-[#4DAA57] text-white text-xs px-3 py-1 rounded-full">📍 {listing.location}</span>
                            )}
                        </div>

                        {listing.price && (
                            <p className="bg-[#FFC73C] inline-block text-[#0D0C22] font-bold text-lg px-3 py-1 rounded-lg mb-4">
                                ₦{listing.price}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-4 font-semibold text-sm mb-4">
                            {listing.bedrooms && <span>🛏 {listing.bedrooms} Bedrooms</span>}
                            {listing.bathrooms && <span>🛁 {listing.bathrooms} Bathrooms</span>}
                            {listing.toilets && <span>🚽 {listing.toilets} Toilets</span>}
                            {listing.parking && <span>🚗 {listing.parking} Parking Spaces</span>}
                        </div>

                        {listing.description && (
                            <p className="bg-gray-100 p-3 rounded-lg text-sm mb-4">
                                {listing.description}
                            </p>
                        )}

                        {/* Proceed to Payment Button */}
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-[#0D0C22] hover:bg-[#4DAA57] text-white rounded-xl py-3 font-bold transition-transform hover:scale-105"
                        >
                            Proceed to Payment
                        </button>
                    </div>
                </section>

                {/* Agent Card */}
                <section className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-[#0D0C22] mb-4">Agent Information</h3>
                    <p className="mb-1"><strong>Name:</strong> {listing.agent?.name || 'N/A'}</p>
                    <p className="mb-1"><strong>Phone:</strong> {listing.agent?.phone || 'N/A'}</p>
                    <p className="mb-3"><strong>Email:</strong> {listing.agent?.email || 'N/A'}</p>

                    <label className="font-semibold block mb-2">
                        Upload Agency Certificate:
                    </label>
                    <input
                        type="file"
                        className="block w-full border border-gray-300 rounded-lg p-2"
                    />
                </section>
            </main>

            {/* Payment Modal */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setIsModalOpen(false);
                    }}
                >
                    <div className="bg-white rounded-2xl shadow-xl p-6 w-11/12 max-w-md animate-[scaleIn_0.3s_ease] relative">
                        {/* Close Button */}
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-3 right-4 text-2xl font-bold text-[#0D0C22] hover:text-[#4DAA57]"
                        >
                            &times;
                        </button>

                        <h2 className="text-xl font-bold mb-3 text-[#0D0C22]">
                            Proceed to Payment
                        </h2>
                        <p className="mb-3 text-gray-700 text-sm">
                            Choose your preferred payment method:
                        </p>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("✅ Payment Successful!");
                                setIsModalOpen(false);
                            }}
                        >
                            <label className="block mb-2">
                                <input type="radio" name="payment" value="card" defaultChecked />{" "}
                                💳 Credit/Debit Card
                            </label>
                            <label className="block mb-2">
                                <input type="radio" name="payment" value="bank" /> 🏦 Bank
                                Transfer
                            </label>
                            <label className="block mb-4">
                                <input type="radio" name="payment" value="wallet" /> 📱 Mobile
                                Wallet
                            </label>

                            <button
                                type="submit"
                                className="bg-[#4DAA57] hover:bg-[#3b8b45] text-white w-full rounded-xl py-3 font-bold transition-colors"
                            >
                                Confirm & Pay
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
