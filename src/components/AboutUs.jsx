import React from "react";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full h-[50px] bg-[#4DAA57] flex items-center justify-between px-4 text-white z-50">
        <a href="#">
          <img src="/images/arrow.svg" alt="Back" className="w-6 h-6 cursor-pointer" />
        </a>
        <h1 className="absolute left-1/2 -translate-x-1/2 text-lg font-semibold">
          About Us
        </h1>
      </header>

      {/* Spacer so content isn’t hidden under fixed header */}
      <div className="h-[60px]" />

      {/* About Image */}
      <div className="flex justify-center mt-5">
        <img
          src="/images/about-us.svg"
          alt="About Us"
          className="w-[70%] max-w-[600px] h-auto"
        />
      </div>

      {/* Mission & Vision Cards */}
      <div className="relative w-[92%] max-w-[900px] mx-auto my-14 min-h-[260px]">
        {/* Mission */}
        <div className="bg-[#4DAA57] text-white rounded-2xl shadow-lg p-6 w-[clamp(260px,55%,500px)] relative right-[10%] z-10 max-md:static max-md:w-full max-md:mb-4">
          <h2 className="text-xl font-bold mb-2">Our Mission</h2>
          <p className="mb-2">
            To simplify renting in Nigeria through transparency, cost savings,
            and community-driven trust.
          </p>
          <p className="mb-2">
            To simplify renting in Nigeria through transparency, cost savings,
            and community-driven trust.
          </p>
          <p>
            To simplify renting in Nigeria through transparency, cost savings,
            and community-driven trust.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-[#FFC73C] text-[#1a1a1a] rounded-2xl shadow-lg p-6 w-[clamp(240px,55%,480px)] absolute top-[200px] left-1/2 z-0 max-md:static max-md:w-full">
          <h2 className="text-xl font-bold mb-2">Our Vision</h2>
          <p className="mb-2">
            To make renting stress-free for every Nigerian by building trust and
            access into every step.
          </p>
          <p className="mb-2">
            To simplify renting in Nigeria through transparency, cost savings,
            and community-driven trust.
          </p>
          <p>
            To simplify renting in Nigeria through transparency, cost savings,
            and community-driven trust.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <section className="min-h-screen bg-[#f8faff] flex flex-col items-center justify-center py-18 px-10">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#001119] mb-20 mt-40">
          Meet the Team
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1200px]">
          {[
            { name: "Wole Soyinka", role: "C.E.O" },
            { name: "Wole Soyinka", role: "Digital Marketer" },
            { name: "Wole Soyinka", role: "HR" },
            { name: "Wole Soyinka", role: "UI/UX Designer" },
            { name: "Wole Soyinka", role: "Software Engineer" },
            { name: "Wole Soyinka", role: "Ass. General Sec" },
          ].map((member, idx) => (
            <div
              key={idx}
              className="flex items-center bg-[#E3EBFD] rounded-xl shadow-md p-4 transition-transform hover:-translate-y-1"
            >
              <img
                src="./images/teampic.svg"
                alt="TEAM"
                className="w-30 h-30 rounded-full object-cover mr-4"
              />
              <div>
                <h1 className="text-lg font-semibold">{member.name}</h1>
                <h2 className="mt-1 text-sm bg-[#4DAA57] text-white px-2 py-1 rounded">
                  {member.role}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
