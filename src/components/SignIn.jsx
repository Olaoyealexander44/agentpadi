import React from "react";

export default function SignIn() {
  return (
    <div className="w-[90%] max-w-6xl mx-auto p-5">
      {/* Header */}
      <header className="flex items-center gap-4 mb-10">
        <img src="/images/Logo.svg" alt="Agent Paddi Logo" className="w-16 h-auto" />
        <h1 className="font-montserrat text-xl sm:text-2xl font-semibold text-[#001119]">
          Welcome back to Agent Paddi
        </h1>
      </header>

      {/* Main Section */}
      <main>
        <div className="flex flex-col md:flex-row items-start justify-center gap-10 bg-[#F0F2F5] p-10 rounded-xl">
          {/* Left Image */}
          <img
            src="/images/image1.svg"
            alt="Illustration"
            className="w-2/5 md:w-1/3 rounded-lg mx-auto md:mx-0"
          />

          {/* Signup Form */}
          <form className="flex-1 flex flex-col gap-6">
            {/* First Name */}
            <div className="flex flex-col text-sm">
              <label htmlFor="firstname">First name</label>
              <input
                type="text"
                id="firstname"
                name="firstname"
                placeholder="Enter your first name"
                className="mt-2 p-3 border border-[#4DAA57] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4DAA57]"
              />
            </div>

            {/* Last Name */}
            <div className="flex flex-col text-sm">
              <label htmlFor="lastname">Last name</label>
              <input
                type="text"
                id="lastname"
                name="lastname"
                placeholder="Enter your last name"
                className="mt-2 p-3 border border-[#4DAA57] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4DAA57]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col text-sm">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="example@mail.com"
                className="mt-2 p-3 border border-[#4DAA57] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4DAA57]"
              />

              
            </div>

            {/* Confirm Email */}
            <div className="flex flex-col text-sm">
              <label htmlFor="confirm-email">Confirm Email</label>
              <input
                type="email"
                id="confirm-email"
                name="confirm-email"
                placeholder="example@mail.com"
                className="mt-2 p-3 border border-[#4DAA57] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4DAA57]"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#4DAA57] text-white py-4 px-6 rounded-lg font-bold text-lg mt-4 hover:bg-[#3c8a45] transition w-full"
            >
              Sign in
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 md:-mr-100 lg:-mr-100 text-center">
          <p className="mb-4">Forget password?</p>
          <p className="mb-4 text-[#001119]">
            Don't have an account?{" "}
            <span className="font-semibold text-[#4DAA57] cursor-pointer hover:underline">
              Sign in
            </span>
          </p>
          <p className="mb-4">Sign in with</p>

          <div className="flex justify-center gap-5">
            <img
              src="/images/facebook icon.png"
              alt="facebook"
              className="w-9 cursor-pointer hover:scale-110 transition"
            />
            <img
              src="/images/google icon.png"
              alt="google"
              className="w-9 cursor-pointer hover:scale-110 transition"
            />
            <img
              src="/images/twitter icon.png"
              alt="twitter"
              className="w-9 cursor-pointer hover:scale-110 transition"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
