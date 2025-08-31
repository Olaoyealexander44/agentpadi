import React from "react";

export default function PasswordResetSuccess() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white w-full max-w-sm p-8 rounded-2xl shadow-lg text-center flex flex-col items-center">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#001119] mb-4">
          Password reset successful
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-lg text-gray-800 mb-6">
          Your account is safe. Please keep your password secure
        </p>

        {/* Image */}
        <img
          src="/images/padlock 1.svg"
          alt="Padlock"
          className="w-3/5 sm:w-2/5 mb-6"
        />

        {/* Sign in Button */}
        <button className="bg-[#4DAA57] hover:bg-[#3c8a45] text-white font-semibold py-3 px-6 rounded-lg transition">
          Sign in
        </button>
      </div>
    </div>
  );
}
