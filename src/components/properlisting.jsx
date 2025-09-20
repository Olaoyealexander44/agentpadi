import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const PropertyForm = () => {
  const navigate = useNavigate();
  const locationHook = useLocation();
  const incoming = locationHook.state || {};

  const [propertyType, setPropertyType] = useState("");
  const [propertyCategory, setPropertyCategory] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [toilets, setToilets] = useState("");
  const [parkingSpaces, setParkingSpaces] = useState("");
  const [price, setPrice] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [otherLocation, setOtherLocation] = useState("");
  const [description, setDescription] = useState("");
  
  // Function to count words in description
  const getWordCount = (text) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  // Handle description change with word limit
  const handleDescriptionChange = (e) => {
    const text = e.target.value;
    const wordCount = getWordCount(text);
    
    if (wordCount <= 250) {
      setDescription(text);
    }
  };
  const [agentName, setAgentName] = useState("");
  const [agentPhone, setAgentPhone] = useState("");
  const [agentEmail, setAgentEmail] = useState("");
  const [housingImage, setHousingImage] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Prefill when editing
  useEffect(() => {
    if (incoming && Object.keys(incoming).length > 0) {
      setPropertyType(incoming.type || "");
      setPropertyCategory(incoming.category || "");
      setBedrooms(incoming.bedrooms || "");
      setBathrooms(incoming.bathrooms || "");
      setToilets(incoming.toilets || "");
      setParkingSpaces(incoming.parking || "");
      setPrice(incoming.price || "");
      setDescription(incoming.description || "");
      setHousingImage(incoming.image || "");
      setEditIndex(typeof incoming.editIndex === 'number' ? incoming.editIndex : null);
      const loc = incoming.location || "";
      if (loc && ["lagos Nigeria", "Ogbomosho Nigeria", "Ibadan Nigeria", "Abuja Nigeria"].includes(loc)) {
        setSelectedLocation(loc);
        setOtherLocation("");
      } else if (loc) {
        setSelectedLocation("others");
        setOtherLocation(loc);
      }
      if (incoming.agent) {
        setAgentName(incoming.agent.name || "");
        setAgentPhone(incoming.agent.phone || "");
        setAgentEmail(incoming.agent.email || "");
      }
    }
  }, [incoming]);

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/listpage", {
      state: {
        type: propertyType,
        category: propertyCategory,
        bedrooms,
        description,
        bathrooms,
        toilets,
        parking: parkingSpaces,
        price,
        location: selectedLocation === "others" ? otherLocation : selectedLocation,
        agent: {
          name: agentName,
          phone: agentPhone,
          email: agentEmail,
        },
        image: housingImage,
        editIndex,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 py-4">
            <button type="button" className="p-2 rounded-full bg-emerald-100 hover:bg-emerald-200 transition-colors">
              <img src="/images/backarrow.svg" alt="Back" className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                {editIndex !== null ? 'Edit Property' : 'List Your Property'}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {editIndex !== null ? 'Update your property listing details' : 'Create a stunning property listing'}
              </p>
            </div>
            <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white">
              🏠
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Progress */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-800">Progress</h2>
              <span className="text-sm text-emerald-600 font-medium">Step 1 of 3</span>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-gradient-to-r from-emerald-500 to-teal-500" />
            </div>
          </div>

          {/* Basic Property Information */}
          <section className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">🏢</div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Basic Property Information</h3>
                  <p className="text-emerald-100 text-sm mt-1">Tell us about your property</p>
                </div>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-700">Property Type</label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                >
                  <option value="" disabled>
                    Select property type
                  </option>
                  <option value="Duplex">Duplex</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Office">Office</option>
                  <option value="miniflat">miniflat</option>
                  <option value="baungalow">baungalow</option>
                  <option value="self-conatined">self-conatined</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Property Category</label>
                <select
                  value={propertyCategory}
                  onChange={(e) => setPropertyCategory(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  <option value="for rent">for rent</option>
                  <option value="for selling">for selling</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Price</label>
                <div className="mt-2 relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₦</span>
                  <input
                    type="number"
                    placeholder="Enter property price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full pl-8 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                >
                  <option value="" disabled>
                    Select location
                  </option>
                  <option value="lagos Nigeria">lagos Nigeria</option>
                  <option value="Ogbomosho Nigeria">Ogbomosho Nigeria</option>
                  <option value="Ibadan Nigeria">Ibadan Nigeria</option>
                  <option value="Abuja Nigeria">Abuja Nigeria</option>
                  <option value="others">Others (please specify)</option>
                </select>
                {selectedLocation === "others" && (
                  <input
                    type="text"
                    placeholder="Please specify location"
                    value={otherLocation}
                    onChange={(e) => setOtherLocation(e.target.value)}
                    className="w-full mt-3 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                  />
                )}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Number of Bedrooms</label>
                <input
                  type="number"
                  placeholder="Enter number of bedrooms"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Number of Bathrooms</label>
                <input
                  type="number"
                  placeholder="Enter number of bathrooms"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Number of Toilets</label>
                <input
                  type="number"
                  placeholder="Enter number of toilets"
                  value={toilets}
                  onChange={(e) => setToilets(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Number of Parking Spaces</label>
                <input
                  type="number"
                  placeholder="Enter number of parking spaces"
                  value={parkingSpaces}
                  onChange={(e) => setParkingSpaces(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                />
              </div>
            </div>
          </section>

          {/* Description */}
          <section className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Property Description</h3>
              <span className={`text-sm font-medium ${getWordCount(description) > 240 ? 'text-red-500' : 'text-gray-500'}`}>
                {getWordCount(description)}/250 words
              </span>
            </div>
            <p className="mt-1 text-gray-500 text-sm">
              Provide a detailed description of your property including key features, amenities, and location benefits (max 250 words)
            </p>
            <textarea
              placeholder="Describe your property in detail. Include features like modern kitchen, spacious rooms, parking availability, security, nearby amenities, and what makes this property special..."
              value={description}
              onChange={handleDescriptionChange}
              className="w-full mt-3 p-4 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm min-h-[140px]"
            />
            {getWordCount(description) > 240 && (
              <p className="text-red-500 text-xs mt-1">
                You're approaching the 250-word limit. Consider condensing your description.
              </p>
            )}
          </section>

          {/* Uploads */}
          <section className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800">Housing Image</h3>
            <p className="mt-1 text-gray-500 text-sm">Upload a clear front view image (JPG/PNG, max 10MB)</p>
            <input
              type="file"
              accept="image/*"
              className="mt-3 w-full"
              onChange={(e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => setHousingImage(reader.result || "");
                reader.readAsDataURL(file);
              }}
            />
            {housingImage && (
              <div className="mt-4">
                <img src={housingImage} alt="Preview" className="w-full max-h-64 object-cover rounded-xl border border-emerald-100 shadow-sm" />
              </div>
            )}
          </section>

          {/* Agent Details */}
          <section className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">👤</div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Agent Details & Information</h3>
                  <p className="text-emerald-100 text-sm mt-1">How can clients reach you?</p>
                </div>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={agentPhone}
                  onChange={(e) => setAgentPhone(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={agentEmail}
                  onChange={(e) => setAgentEmail(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-emerald-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 shadow-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Upload Certification/Document</label>
                <input type="file" accept=".pdf,.doc,.docx,.jpg,.png" className="mt-2 w-full" />
              </div>
            </div>
          </section>

          {/* Terms & Actions */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
              <span>
                I agree to the <a href="#" className="text-emerald-600 underline">Terms & Conditions</a> and
                {" "}
                <a href="#" className="text-emerald-600 underline">Privacy Policy</a>.
              </span>
            </label>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
              <button type="button" className="px-6 py-3 rounded-xl border border-emerald-300 text-emerald-700 hover:bg-emerald-50 transition-colors w-full sm:w-auto min-w-[200px]">
                Preview Property Listing
              </button>
              <button type="submit" className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md w-full sm:w-auto min-w-[200px]">
                Submit Property Listing
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PropertyForm;
