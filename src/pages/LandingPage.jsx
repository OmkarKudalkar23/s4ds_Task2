import React from "react";
import { NavLink } from "react-router-dom";

import { ArrowRight, Info } from "lucide-react"; // add this at the top
import About from "./About";
import Infon from "./Infon";

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
       data-scroll
      data-scroll-speed="-8"   
      data-scroll-section 
      
      
      className="relative h-screen w-full overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="./museum.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#f4e1c1] drop-shadow-lg animate-fadeInDown">
            Welcome to CyberMuseum
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[#f9d67a] max-w-2xl animate-fadeInUp">
            A digital journey through history, culture, and art. Explore the world’s treasures from anywhere.
          </p>
          <NavLink
          style={{PaddingRight:"20px"}}
  to="/hall-a"
  className="mt-8 inline-flex items-center gap-2 px-8 py-3 rounded-xl 
             bg-[#f9d67a] text-[#3b1d0c] font-serif font-semibold shadow-lg 
             hover:bg-[#e6c05c] transition-all duration-300 transform hover:scale-105 
             animate-fadeInUp"
>
  Start Exploring
  <ArrowRight className="w-5 h-5" />
</NavLink>
        </div>
      </section>

      {/* Featured Halls */}
      <About/>
      {/* About Section */}
      <Infon/>

      {/* Footer */}
      <footer className="bg-[#3b1d0c] text-[#f4e1c1] py-8 text-center">
        <p className="font-serif">&copy; {new Date().getFullYear()} CyberMuseum. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
