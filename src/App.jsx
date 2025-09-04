import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

import "./App.css";
import Navbar from "./components/Navbar";
import HallA from "./pages/HallA";
import HallB from "./pages/HallB";
import Exhibits from "./pages/Exhibits";

import LandingPage from "./pages/LandingPage";

function App() {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      const locomotive = new LocomotiveScroll({
        el: scrollRef.current,
        smooth: true,
        lerp: 0.08, // smoothness
        multiplier: 1.1, // scroll speed
      });

      return () => {
        locomotive.destroy();
      };
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#f6d6b8] font-['Orbitron']">
        <Navbar />

        {/* Scroll container */}
        <div ref={scrollRef} data-scroll-container>
          <div className="p-6" data-scroll-section>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/hall-a" element={<HallA />} />
              <Route path="/hall-b" element={<HallB />} />
               <Route path="/exhibits" element={<Exhibits />} />
              
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
