import React from "react";

export default function OtpDisplay({ code = "65257" }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-400 p-5">
      <div className="bg-slate-100 p-8 sm:p-10 rounded-2xl shadow-lg w-full max-w-sm text-center">
        {/* Title */}
        <h2 className="text-xl font-semibold mb-2 text-slate-800">
          Enter Verification Code
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          We sent a 5-digit code to your email
        </p>

        {/* OTP container */}
        <div className="py-3 px-6 bg-white rounded-lg tracking-widest text-2xl font-mono text-slate-800 mb-6">
          {code}
        </div>

        {/* Continue Button */}
        <button className="w-full py-3 bg-[#4DAA57] text-white font-semibold rounded-xl text-base hover:bg-[#3d8b46] transition">
          Continue
        </button>

        {/* Resend */}
        <h2 className="text-xs text-slate-800 font-normal mt-5">
          Don't receive a code?{" "}
          <span className="text-[#4DAA57] cursor-pointer hover:underline">
            Resend mail
          </span>
        </h2>
      </div>
    </div>
  );
}
