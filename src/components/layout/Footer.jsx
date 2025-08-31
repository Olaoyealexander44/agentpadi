import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0D0C22] text-gray-300 py-10 px-6">
      <div className="flex flex-wrap justify-between gap-12 mb-6">
        {[
          { title: "Quick Links", items: ["About Us", "Contact Us", "Privacy & Policy", "Terms and Conditions"] },
          { title: "Support", items: ["How it Works", "Report an Issue"] },
          { title: "Discover", items: ["Featured Listings", "Secured Payment Options"] },
        ].map((section, i) => (
          <div key={i}>
            <h1 className="text-white text-lg mb-3">{section.title}</h1>
            <ul className="space-y-2">
              {section.items.map((item, idx) => (
                <li key={idx} className="hover:text-green-400 cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
        <p>Techempery Team provides user-centric house rental platform</p>
        <p>Copyright © 2025 Techempery Real-Tech</p>
      </div>
    </footer>
  );
}

