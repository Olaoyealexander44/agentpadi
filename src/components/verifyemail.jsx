import React from "react";

export default function VerifyEmail({ name = "User" }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-lg w-full bg-white shadow-md rounded-xl p-8 text-center">
        {/* Greeting */}
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Hi, {name}
        </h2>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          Thanks for signing up! 🎉 We are excited to have you on board. <br />
          To activate your account, please verify your email address.
        </p>

        {/* Button */}
        <a
          href="#"
          className="inline-block bg-green-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300"
        >
          Verify Email
        </a>
      </div>
    </div>
  );
}
