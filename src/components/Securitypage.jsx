import React from "react";

const SecuritySettings = () => {
  const menuItems = [
    {
      title: "Password Management",
      desc: "Change your password regularly to keep your account secure.",
    },
    {
      title: "Multi-Factor Authentication",
      desc: "Add an extra layer of protection to your account.",
    },
    {
      title: "Login History",
      desc: "View recent locations and devices used to access your account.",
    },
    {
      title: "Account Recovery",
      desc: "Set up recovery options to secure access to your account.",
    },
    {
      title: "Biometric Authentication",
      desc: "Turn on fingerprint for quick and secure access.",
    },
  ];

  return (
    <div className="min-h-screen bg-green-500 text-gray-900">
      {/* Header */}
      <header className="flex items-center gap-3 bg-green-600 text-white px-4 py-3">
        <img
          src="/images/Vectorarrow2.svg"
          alt="Back"
          className="w-5 h-5 cursor-pointer"
        />
        <h1 className="text-xl font-semibold">Security Settings</h1>
      </header>

      {/* Intro */}
      <p className="p-4 text-sm sm:text-base text-gray-100">
        Customize and manage your security preferences to protect your account
        and ensure safe access to your information.
      </p>

      {/* Menu Items */}
      <div className="divide-y divide-gray-200 bg-white rounded-lg mx-4 shadow-md">
        {menuItems.map((item, idx) => (
          <section key={idx} className="p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-medium text-gray-800">
                {item.title}
              </h2>
              <img
                src="/images/Vectorarrow.svg"
                alt=""
                className="w-5 h-5 text-gray-500"
              />
            </div>
            <p className="mt-1 text-sm text-gray-600">{item.desc}</p>
          </section>
        ))}
      </div>

      {/* Delete Account */}
      <div className="flex justify-center">
        <div className="w-11/12 sm:w-2/3 lg:w-2/5 bg-yellow-400 text-center py-3 px-4 mt-6 rounded-lg cursor-pointer hover:bg-yellow-500 transition">
          <h2 className="text-black font-semibold text-sm sm:text-base">
            Delete Account
          </h2>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
