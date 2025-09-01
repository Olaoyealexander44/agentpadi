import React from "react";

export default function VerifiedEmail() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-[#D9DAD9] w-full max-w-sm p-8 rounded-2xl shadow-lg text-center flex flex-col items-center">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#001119] mb-4">
          You're all set
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-lg text-gray-800 mb-6">
          Your email has been verified
        </p>

        {/* Image */}
        <img
          src="/images/dashboard.svg"
          alt="Dashboard"
          className="w-3/5 sm:w-2/5 mb-6"
        />

        {/* Return Button */}
        <button className="bg-[#4DAA57] hover:bg-[#3c8a45] text-white font-semibold py-3 px-6 rounded-lg transition">
          Return to dashboard
        </button>
      </div>
    </div>
  );
}
