import React from "react";

export default function ResetPassword() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <main className="w-full max-w-3xl bg-white rounded-xl shadow-md p-6 sm:p-10">
        {/* Headline */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Reset Password
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Enter your registered email and create a new password
          </p>
        </div>

        {/* Illustration */}
        <div className="flex justify-center mb-6">
          <img
            src="/images/RESET PASSWORD.png"
            alt="Reset Password Illustration"
            className="w-1/2 sm:w-1/3 md:w-1/4 rounded-lg"
          />
        </div>

        {/* Form */}
        <form className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="example@mail.com"
              className="mt-2 w-full px-4 py-3 border border-green-500 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="new-password"
              className="block text-sm font-medium text-gray-700"
            >
              New Password
            </label>
            <input
              type="password"
              id="new-password"
              placeholder="Enter new password"
              className="mt-2 w-full px-4 py-3 border border-green-500 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="block text-sm font-medium text-gray-700"
            >
              Confirm New Password
            </label>
            <input
              type="password"
              id="confirm-password"
              placeholder="Confirm new password"
              className="mt-2 w-full px-4 py-3 border border-green-500 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Reset your Password
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-8 space-y-4">
          <p className="text-gray-600 cursor-pointer hover:underline">
            Forgot password?
          </p>
          <p className="text-gray-900">
            Don’t have an account?{" "}
            <span className="text-green-600 font-semibold cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
          <p className="text-gray-700">Sign in with</p>

          {/* Social Icons */}
          <div className="flex justify-center space-x-10 mt-3">
            <img
              src="/images/facebook icon.png"
              alt="facebook"
              className="w-8 cursor-pointer hover:scale-110 transition"
            />
            <img
              src="/images/google icon.png"
              alt="google"
              className="w-8 cursor-pointer hover:scale-110 transition"
            />
            <img
              src="/images/twitter icon.png"
              alt="twitter"
              className="w-8 cursor-pointer hover:scale-110 transition"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
