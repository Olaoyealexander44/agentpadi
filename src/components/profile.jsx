import React from "react";
import { useAuth } from "./context/AuthContext";
import { useNavigate } from "react-router-dom";

const ProfileDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between bg-green-600 px-5 py-4">
        {/* Profile */}
        <img
          src="/images/profileimage.svg"
          alt="Profile"
          className="w-20 h-20 rounded-full border-4 border-yellow-400 object-cover"
        />

        {/* User Info */}
        <div className="flex-1 mx-4 overflow-hidden">
          <h1 className="text-xl text-white font-semibold truncate">
            Hi Alexander
          </h1>
          <p className="text-sm text-gray-900 truncate">
            olaoyealexander44@gmail.com
          </p>
        </div>

        {/* Icons */}
        <div className="flex gap-4">
          <img
            src="/images/bell.svg"
            alt="Notifications"
            className="w-8 h-8 cursor-pointer"
          />
          <img
            src="/images/nofticationbar.svg"
            alt="Messages"
            className="w-8 h-8 cursor-pointer"
          />
        </div>
      </div>

      {/* Profile Update */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-yellow-400 p-6">
        <div className="md:max-w-[60%] mb-4 md:mb-0 text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Update your profile
          </h1>
          <p className="text-lg text-gray-700 mb-4">
            Keep your information up-to-date for a seamless experience
          </p>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
            Update now
          </button>
        </div>
        <img src="/images/illustrator.svg" alt="Illustration" className="w-36 md:w-48" />
      </div>

      {/* Reusable Section */}
      <Section
        title="Manage your Account"
        items={[
          { icon: "/images/personal.svg", label: "Personal Information" },
          { icon: "/images/security.svg", label: "Security Settings" },
        ]}
      />

      <Section
        title="Property Management"
        items={[
          { icon: "/images/favourite.svg", label: "My Favorites" },
          { icon: "/images/listing.svg", label: "My Listings" },
        ]}
      />

      <Section
        title="My Activity"
        items={[
          { icon: "/images/transaction.svg", label: "Transactions" },
          { icon: "/images/review.svg", label: "My Reviews" },
        ]}
      />

      <Section
        title="Preferences"
        items={[
          { icon: "/images/notification.svg", label: "Notification Settings" },
          { icon: "images/Globe.svg", label: "Language & Currency" },
        ]}
      />

      <Section
        title="Support and Information"
        items={[
          { icon: "images/help.svg", label: "Help Center" },
          { icon: "images/contact.svg", label: "Contact Support" },
          { icon: "images/about.svg", label: "About Us" },
        ]}
      />

      {/* Sign Out */}
      <div className="text-center my-6">
            {/* Sign Out */}
            <div className="text-center my-6">
        <button onClick={handleSignOut} type="button" className="bg-[#FFC73C] text-white px-6 py-3 rounded-lg text-lg hover:bg-red-600 transition">
          Sign Out
        </button>
      </div>
      </div>
    </div>
  );
};

// ✅ Reusable Section Component
const Section = ({ title, items }) => (
  <div className="bg-green-500 rounded-lg p-5 mt-4">
    <h1 className="text-lg font-bold text-gray-900 mb-3">{title}</h1>
    {items.map((item, index) => (
      <div
        key={index}
        className="flex items-center gap-3 py-3 px-2 rounded-md hover:bg-gray-200 cursor-pointer transition"
      >
        <img src={item.icon} alt={item.label} className="w-6 h-6" />
        <h2 className="text-gray-800 font-medium">{item.label}</h2>
      </div>
    ))}
  </div>
);

export default ProfileDashboard;
