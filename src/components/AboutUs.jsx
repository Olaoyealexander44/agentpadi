import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AboutUs() {
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const teamMembers = [
    { name: "Wole Soyinka", role: "C.E.O", color: "bg-gradient-to-r from-blue-500 to-purple-600" },
    { name: "Wole Soyinka", role: "Digital Marketer", color: "bg-gradient-to-r from-green-500 to-teal-600" },
    { name: "Wole Soyinka", role: "HR", color: "bg-gradient-to-r from-pink-500 to-rose-600" },
    { name: "Wole Soyinka", role: "UI/UX Designer", color: "bg-gradient-to-r from-orange-500 to-red-600" },
    { name: "Wole Soyinka", role: "Software Engineer", color: "bg-gradient-to-r from-indigo-500 to-blue-600" },
    { name: "Wole Soyinka", role: "Ass. General Sec", color: "bg-gradient-to-r from-yellow-500 to-orange-600" },
  ];

  const handleBackClick = () => {
    navigate('/');
  };

  const handleGetStartedClick = () => {
    navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 w-full h-[60px] bg-gradient-to-r from-[#4DAA57] to-[#3d8b47] backdrop-blur-md bg-opacity-95 flex items-center justify-between px-6 text-white z-50 shadow-lg"
      >
        <motion.button 
          onClick={handleBackClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-all duration-200"
        >
          <img src="/images/arrow.svg" alt="Back" className="w-6 h-6" />
        </motion.button>
        <h1 className="text-xl font-bold tracking-wide">
          About Us
        </h1>
        <div className="w-10"></div> {/* Spacer for centering */}
      </motion.header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Welcome to <span className="text-[#4DAA57]">AgentPaddi</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Revolutionizing the rental experience in Nigeria through innovation, transparency, and trust.
            </p>
          </motion.div>

          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex justify-center mb-16"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#4DAA57] to-[#FFC73C] rounded-3xl blur-2xl opacity-20 scale-110"></div>
              <img
                src="/images/about-us.svg"
                alt="About Us"
                className="relative w-full max-w-[500px] h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            {...fadeInUp}
            className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16"
          >
            Our Purpose
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission Card */}
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4DAA57] to-[#3d8b47] p-8 text-white shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-10 rounded-full translate-y-12 -translate-x-12"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold">Our Mission</h3>
                  </div>
                  <p className="text-lg leading-relaxed opacity-95">
                    To simplify renting in Nigeria through transparency, cost savings, and community-driven trust. We're committed to making every rental experience seamless, secure, and satisfying for both tenants and landlords.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Vision Card */}
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFC73C] to-[#f0b429] p-8 text-gray-800 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-20 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-20 rounded-full translate-y-12 -translate-x-12"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-white bg-opacity-30 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold">Our Vision</h3>
                  </div>
                  <p className="text-lg leading-relaxed">
                    To make renting stress-free for every Nigerian by building trust and access into every step. We envision a future where finding and securing rental properties is as easy as a few clicks.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Meet Our Amazing Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind AgentPaddi, working tirelessly to transform your rental experience.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#4DAA57] to-[#FFC73C] rounded-full blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                        <img
                          src="./images/teampic.svg"
                          alt={member.name}
                          className="relative w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#4DAA57] transition-colors duration-200">
                          {member.name}
                        </h3>
                        <div className={`inline-block mt-2 px-3 py-1 rounded-full text-white text-sm font-medium ${member.color} shadow-md`}>
                          {member.role}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-[#4DAA57] to-[#FFC73C] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#4DAA57] to-[#3d8b47] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Rental Experience?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied users who trust AgentPaddi for their rental needs.
            </p>
            <motion.button 
              onClick={handleGetStartedClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#4DAA57] px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
