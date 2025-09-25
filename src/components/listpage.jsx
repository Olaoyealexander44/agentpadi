import React, { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import "./listpage.css";

export default function ListPage() {
    const locationHook = useLocation();
    const submitted = locationHook.state || {};
    const filterType = submitted.filterType;
    const navigate = useNavigate();

    // State for managing multiple listings with localStorage persistence
    const [listings, setListings] = useState(() => {
        const savedListings = localStorage.getItem('propertyListings');
        return savedListings ? JSON.parse(savedListings) : [];
    });
    const [expandedItems, setExpandedItems] = useState({});

    // Add new listing when navigating from property form
    useEffect(() => {
        if (submitted && Object.keys(submitted).length > 0) {
            setListings(prev => {
                // If editing, replace at index; else append with duplicate guard
                if (typeof submitted.editIndex === 'number') {
                    const replaceIndex = submitted.editIndex;
                    const newListings = [...prev];
                    // Preserve existing views count when editing
                    const updatedProperty = {
                        ...submitted,
                        views: newListings[replaceIndex]?.views || 0
                    };
                    newListings[replaceIndex] = updatedProperty;
                    localStorage.setItem('propertyListings', JSON.stringify(newListings));
                    // Dispatch custom event to notify other components
                    window.dispatchEvent(new CustomEvent('propertyListingsUpdated'));
                    return newListings;
                } else {
                    const isDuplicate = prev.some(listing =>
                        listing.type === submitted.type &&
                        listing.location === submitted.location &&
                        listing.price === submitted.price
                    );
                    if (!isDuplicate) {
                        // Initialize views to 0 for new properties
                        const newProperty = {
                            ...submitted,
                            views: 0
                        };
                        const newListings = [...prev, newProperty];
                        localStorage.setItem('propertyListings', JSON.stringify(newListings));
                        // Dispatch custom event to notify other components
                        window.dispatchEvent(new CustomEvent('propertyListingsUpdated'));
                        return newListings;
                    }
                    return prev;
                }
            });
        }
    }, [submitted]);

    // Function to delete a listing
    const deleteListing = (index) => {
        setListings(prev => {
            const newListings = prev.filter((_, i) => i !== index);
            // Update localStorage
            localStorage.setItem('propertyListings', JSON.stringify(newListings));
            // Dispatch custom event to notify other components
            window.dispatchEvent(new CustomEvent('propertyListingsUpdated'));
            return newListings;
        });
        // Also remove from expanded items if it exists
        if (expandedItems[index]) {
            const newExpandedItems = { ...expandedItems };
            delete newExpandedItems[index];
            setExpandedItems(newExpandedItems);
        }
    };

    const toggleExpand = (index) => {
        setExpandedItems(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#5DC64F] to-[#4DAA57] text-[#001119] font-sans">
            {/* HEADER */}
            <header className="flex items-center gap-3 p-4 sm:p-5 text-white font-semibold text-base sm:text-lg bg-white/10 backdrop-blur border-b border-white/20">
                <img src="/images/backarrow.svg" alt="Back" className="w-5 sm:w-6" />
                <h2 className="text-base sm:text-lg">My Listing</h2>
            </header>

            {/* OVERVIEW */}
            <section className="text-center text-white bg-white/5 m-3 sm:m-5 p-4 sm:p-6 lg:p-8 rounded-xl backdrop-blur-sm">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 drop-shadow">
                    Statistics Overview
                </h1>
                <p className="text-sm sm:text-base lg:text-lg font-light opacity-90">
                    Get insights into your properties' performance and activity
                </p>
            </section>

            {/* STATISTICS CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 p-3 sm:p-5 max-w-6xl mx-auto">
                {[
                    { icon: "lucidehome.svg", title: "Total Listing", text: `${listings.length} active listings` },
                    { icon: "view.svg", title: "Monthly Views", text: "0 views this month" },
                    { icon: "timeactive.svg", title: "Total Active Days", text: "0 active days" }
                ].map((item, idx) => (
                    <div
                        key={idx}
                        className="bg-white rounded-2xl p-4 sm:p-6 w-full flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
                    >
                        <div className="flex flex-col items-center gap-2 mb-2">
                            <img src={`/images/${item.icon}`} alt={item.title} className="w-6 sm:w-7 h-6 sm:h-7" />
                            <h2 className="text-base sm:text-lg font-semibold">{item.title}</h2>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600">{item.text}</p>
                    </div>
                ))}
            </div>

            {/* PORTFOLIO LISTINGS */}
            {/* Dynamic heading for filtered view */}
            <div className="px-3 sm:px-5">
                <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold">
                    {filterType ? `${filterType} Listings` : 'All Listings'}
                </h2>
            </div>

            <div className="flex flex-col gap-6 sm:gap-8 lg:gap-12 p-3 sm:p-5">
                {listings.length > 0 ? (
                    (filterType ? listings.filter(l => (l.type || '').toLowerCase() === String(filterType).toLowerCase()) : listings).length > 0 ? (
                        (filterType ? listings.filter(l => (l.type || '').toLowerCase() === String(filterType).toLowerCase()) : listings).map((listing, idx) => (
                            <div
                                key={idx}
                                className="relative max-w-4xl mx-auto bg-white rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col gap-3 sm:gap-4"
                            >
                                {/* Delete Button (hidden when filtering) */}
                                {!filterType && (
                                    <button
                                        onClick={() => deleteListing(idx)}
                                        className="absolute -top-8 sm:-top-10 right-0 flex items-center gap-1 sm:gap-2 text-red-600 bg-white/90 backdrop-blur px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl shadow-md text-xs sm:text-sm cursor-pointer hover:-translate-y-1 transition"
                                        aria-label="Delete listing"
                                    >
                                        <img src="/images/deletebin.svg" alt="Delete" className="w-3 sm:w-4 h-3 sm:h-4" />
                                        <p className="hidden sm:block">Delete Listing</p>
                                        <p className="sm:hidden">Delete</p>
                                    </button>
                                )}

                                {/* Two-column layout */}
                                <div className="flex flex-col lg:flex-row gap-4 sm:gap-5">
                                    {/* Left image */}
                                    <img
                                        src={listing.image || "/images/images1.svg"}
                                        alt="Property"
                                        className="w-full lg:w-1/2 h-48 sm:h-64 lg:h-72 object-cover rounded-xl shadow"
                                    />

                                    {/* Right content */}
                                    <div className="flex-1 flex flex-col justify-between gap-3 sm:gap-4">
                                        <div>
                                            <p className="bg-gradient-to-r from-green-600 to-green-500 text-white text-center rounded-lg py-2 px-3 sm:px-4 text-xs sm:text-sm font-semibold shadow-md lg:self-end w-full lg:w-40">
                                                Active
                                            </p>
                                            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 leading-snug mt-2">
                                                {listing.type || "Semi-Detached Duplex"}
                                            </p>
                                            <p className="underline text-gray-600 mt-1 text-sm sm:text-base">{listing.location || "Lekki, Lagos"}</p>
                                        </div>

                                        <div className="border-t border-gray-300 pt-3 text-sm text-gray-700 space-y-3">
                                            <p className="text-gray-700 leading-relaxed">
                                                {listing.description ||
                                                    "Discover this exceptional property situated in the prestigious Lekki County Homes, offering an unparalleled blend of comfort, style, and security. This beautifully designed home features spacious living areas with modern finishes, well-appointed bedrooms with ample natural light, and contemporary bathrooms with quality fixtures. The property includes a fully equipped kitchen, private parking space, and access to 24/7 security services. Located in a serene neighborhood with easy access to shopping centers, schools, hospitals, and major transportation routes. Perfect for families and professionals seeking a premium living experience in one of Lagos's most sought-after residential areas."}
                                            </p>

                                            {/* Property Details with icons */}
                                            <div className="flex flex-wrap items-center justify-between gap-4">
                                                <div className="flex gap-6 text-gray-700 text-sm">
                                                    <p className="flex items-center gap-2">
                                                        <img src="/images/bath.svg" alt="Bathrooms" className="w-5 h-5" />
                                                        <span>{listing.bathrooms || "N/A"} Bathrooms</span>
                                                    </p>
                                                    <p className="flex items-center gap-2">
                                                        <img src="/images/toilet.svg" alt="Toilets" className="w-5 h-5" />
                                                        <span>{listing.toilets || "N/A"} Toilets</span>
                                                    </p>
                                                    <p className="flex items-center gap-2">
                                                        <img src="/images/car.svg" alt="Parking" className="w-5 h-5" />
                                                        <span>{listing.parking || "N/A"} Parking</span>
                                                    </p>
                                                </div>

                                                {/* Price positioned well */}
                                                <p className="text-lg font-extrabold text-gray-900 whitespace-nowrap">
                                                    {listing.price ? `₦${listing.price}` : "₦850,000,000"}
                                                </p>
                                            </div>

                                            {/* Buttons */}
                                            <div className="flex flex-col sm:flex-row gap-2 justify-between">
                                                {!filterType && (
                                                    <button
                                                        onClick={() => navigate('/propertylisting', { state: { ...listing, editIndex: idx } })}
                                                        className="bg-[#001119] text-white rounded-md py-2 px-4 text-sm hover:bg-black transition w-full sm:w-auto">
                                                        Edit
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => navigate('/propertydetails', { state: { ...listing } })}
                                                    className="bg-white text-[#001119] rounded-md py-2 px-4 text-sm hover:bg-gray-100 transition w-full sm:w-auto border">
                                                    View Details
                                                </button>
                                                <button
                                                    onClick={() => toggleExpand(idx)}
                                                    className="bg-green-600 text-white rounded-md py-2 px-4 text-sm hover:bg-green-700 transition w-full sm:w-auto flex items-center justify-center gap-2"
                                                >
                                                    {expandedItems[idx] ? 'Show Less' : 'See More'}
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="16"
                                                        height="16"
                                                        fill="currentColor"
                                                        className={`transition-transform ${expandedItems[idx] ? 'rotate-180' : ''}`}
                                                        viewBox="0 0 16 16"
                                                    >
                                                        <path d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4z" />
                                                    </svg>
                                                </button>
                                            </div>

                                            {/* Expanded Details */}
                                            {expandedItems[idx] && listing.agent && (
                                                <div className="mt-4 p-3 sm:p-5 bg-white rounded-xl border border-emerald-100 shadow-sm animate-fadeIn">
                                                    <div className="flex items-center gap-3 sm:gap-4">
                                                        <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center text-base sm:text-lg font-bold">
                                                            {(listing.agent.name || 'A').slice(0, 1).toUpperCase()}
                                                        </div>
                                                        <div className="flex-1">
                                                            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Agent Information</h3>
                                                            <p className="text-xs text-gray-500">Contact the agent for more details</p>
                                                        </div>
                                                    </div>
                                                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm">
                                                        <div className="p-2 sm:p-3 rounded-lg bg-gray-50 border border-gray-200">
                                                            <p className="text-gray-500 text-xs">Name</p>
                                                            <p className="font-medium text-gray-800 text-xs sm:text-sm">{listing.agent.name || 'N/A'}</p>
                                                        </div>
                                                        <div className="p-2 sm:p-3 rounded-lg bg-gray-50 border border-gray-200">
                                                            <p className="text-gray-500 text-xs">Phone</p>
                                                            <a href={`tel:${listing.agent.phone || ''}`} className="font-medium text-emerald-700 hover:underline text-xs sm:text-sm">
                                                                {listing.agent.phone || 'N/A'}
                                                            </a>
                                                        </div>
                                                        <div className="p-2 sm:p-3 rounded-lg bg-gray-50 border border-gray-200 sm:col-span-2 lg:col-span-1">
                                                            <p className="text-gray-500 text-xs">Email</p>
                                                            <a href={`mailto:${listing.agent.email || ''}`} className="font-medium text-emerald-700 hover:underline break-all text-xs sm:text-sm">
                                                                {listing.agent.email || 'N/A'}
                                                            </a>
                                                        </div>
                                                    </div>
                                                    <div className="mt-4 flex flex-col sm:flex-row gap-2 sm:gap-3">
                                                        <a href={`tel:${listing.agent.phone || ''}`} className="px-3 sm:px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs sm:text-sm text-center">Call</a>
                                                        <a href={`mailto:${listing.agent.email || ''}`} className="px-3 sm:px-4 py-2 rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50 text-xs sm:text-sm text-center">Email</a>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-6 sm:py-10 bg-white rounded-xl shadow-md max-w-4xl mx-auto">
                            <img
                                src="/images/listsearch.svg"
                                alt="No listings"
                                className="w-24 sm:w-32 h-24 sm:h-32 mx-auto mb-3 sm:mb-4 opacity-70"
                            />
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No {filterType} Listings</h3>
                            <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6 px-4">There are currently no properties under this category.</p>
                        </div>
                    )
                ) : (
                    <div className="text-center py-6 sm:py-10 bg-white rounded-xl shadow-md max-w-4xl mx-auto">
                        <img
                            src="/images/listsearch.svg"
                            alt="No listings"
                            className="w-24 sm:w-32 h-24 sm:h-32 mx-auto mb-3 sm:mb-4 opacity-70"
                        />
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No Listings Yet</h3>
                        <p className="text-sm sm:text-base text-gray-500 mb-3 sm:mb-6 px-4">You haven't added any property listings yet.</p>
                        <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6 px-4">Click the button below to add your first listing!</p>
                    </div>
                )}

                {/* Add New Listing Button */}
                <div className="flex justify-center mt-6 sm:mt-8 mb-4 px-4">
                    <Link
                        to="/propertylisting"
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 sm:px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-sm sm:text-base w-full sm:w-auto text-center flex items-center justify-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        Add New Listing
                    </Link>
                </div>
            </div>
        </div>
    );
}
