import React, { useState } from "react";

export default function OtpInput() {
  const [otp, setOtp] = useState(["", "", "", "", ""]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto focus next input
      if (value && index < otp.length - 1) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Entered OTP: " + otp.join(""));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-400 p-5">
      <div className="bg-gray-100 p-8 sm:p-10 rounded-2xl shadow-lg w-full max-w-sm text-center">
        {/* Title */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Enter Verification Code
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          We sent a 5-digit code to your email
        </p>

        {/* OTP Inputs */}
        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-3 mb-6 flex-wrap">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target.value, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className="w-14 h-16 sm:w-12 sm:h-14 text-xl text-center border-2 border-gray-300 rounded-xl bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition"
              />
            ))}
          </div>

          {/* Continue Button */}
          <button
            type="submit"
            className="w-full py-3 bg-[#4DAA57] text-white font-semibold rounded-xl text-base hover:bg-[#3d8b46] transition"
          >
            Continue
          </button>
        </form>

        {/* Resend */}
        <p className="text-xs text-gray-800 font-light mt-5">
          Don’t receive a code?{" "}
          <span className="text-[#4DAA57] font-medium cursor-pointer hover:underline">
            Resend mail
          </span>
        </p>
      </div>
    </div>
  );
}
