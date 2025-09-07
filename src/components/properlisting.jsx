import React from "react";

const PropertyForm = () => {
  return (
    <div className="bg-green-800 min-h-screen text-gray-900">
      {/* Header */}
      <header className="flex items-center gap-3 p-4 bg-green-600 text-white">
        <img src="/images/backarrow.svg" alt="Back" className="w-6 h-6 sm:w-7 sm:h-7 cursor-pointer" />
        <h1 className="text-lg sm:text-xl font-bold">List your property</h1>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Basic Property Information */}
        <h1 className="text-2xl sm:text-3xl font-bold my-6 sm:my-8">Basic Property Information</h1>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Property Title", type: "text", placeholder: "Enter property title" },
            { label: "Property Type", type: "text", placeholder: "Enter property type" },
            { label: "Property Category", type: "text", placeholder: "Enter property category" },
            { label: "Price", type: "number", placeholder: "Enter property price" },
            { label: "Location", type: "text", placeholder: "Enter state, city, area" },
            { label: "Number of Bedrooms", type: "number", placeholder: "Enter number of bedrooms" },
            { label: "Number of Bathrooms", type: "number", placeholder: "Enter number of bathrooms" },
            { label: "Number of Parking Spaces", type: "number", placeholder: "Enter number of parking spaces" },
          ].map((field, index) => (
            <div
              key={index}
              className="bg-green-600 p-4 sm:p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h2 className="font-semibold text-sm sm:text-base">{field.label}</h2>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className="w-full mt-2 p-2 sm:p-3 rounded-lg border border-gray-300 text-gray-900 text-sm sm:text-base"
              />
            </div>
          ))}
        </div>

        {/* Wide boxes */}
        <div className="bg-green-600 p-4 sm:p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 mt-5">
          <h2 className="font-semibold text-sm sm:text-base">Property Description</h2>
          <p className="mt-1 text-gray-200 text-xs sm:text-sm">
            Enter property description (max 250 words)
          </p>
          <textarea
            placeholder="Type your description here..."
            maxLength={2000}
            className="w-full mt-2 p-2 sm:p-3 rounded-lg border border-gray-300 resize-vertical text-gray-900 h-28 sm:h-36"
          ></textarea>
        </div>

        <div className="bg-green-600 p-4 sm:p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 mt-5">
          <h2 className="font-semibold text-sm sm:text-base">Upload Documents</h2>
          <p className="mt-1 text-gray-200 text-xs sm:text-sm">
            Upload supporting documents (max size: 10MB)
          </p>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.png"
            className="mt-2 w-full"
          />
        </div>

        {/* Agent Details */}
        <h1 className="text-2xl sm:text-3xl font-bold my-6 sm:my-8">Agent Details & Information</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Full Name", type: "text", placeholder: "Enter your full name" },
            { label: "Phone Number", type: "tel", placeholder: "Enter your phone number" },
            { label: "Email Address", type: "email", placeholder: "Enter your email address" },
          ].map((field, index) => (
            <div
              key={index}
              className="bg-green-600 p-4 sm:p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h2 className="font-semibold text-sm sm:text-base">{field.label}</h2>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className="w-full mt-2 p-2 sm:p-3 rounded-lg border border-gray-300 text-gray-900 text-sm sm:text-base"
              />
            </div>
          ))}

          <div className="bg-green-600 p-4 sm:p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1">
            <h2 className="font-semibold text-sm sm:text-base">Upload Certification/Document</h2>
            <input type="file" accept=".pdf,.doc,.docx,.jpg,.png" className="mt-2 w-full" />
          </div>
        </div>

        {/* Terms & Policy */}
        <div className="bg-green-600 p-4 sm:p-5 rounded-xl shadow mt-5 flex flex-wrap items-center">
          <label className="flex items-center gap-2 text-white text-xs sm:text-sm">
            <input type="checkbox" required className="w-4 h-4 cursor-pointer" />
            I agree to the{" "}
            <a href="#" className="underline">
              Terms & Conditions
            </a>{" "}
            and{" "}
            <a href="#" className="underline">
              Privacy Policy
            </a>
            .
          </label>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
          <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg w-full sm:w-auto min-w-[200px]">
            Preview Property Listing
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg w-full sm:w-auto min-w-[200px]">
            Submit Property Listing
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyForm;
