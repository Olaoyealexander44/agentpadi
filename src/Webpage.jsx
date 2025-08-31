import React from "react";
import LandingPageImg from "./LandingPage"
import Header from "./LandingPage";
import "./index.css"


// ✅ Combine everything into one page
export default function LandingPage() {
  return (
    <main className="relative">
      <LandingPageImg />
      <Header />
    </main>
  );
}