import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      className="fixed top-0 left-0 w-full 
      bg-gradient-to-r from-[#5a2d0c] via-[#7a3f16] to-[#3b1d0c] font-['OrbitronBold']
      shadow-md py-4 h-13 px-8 flex items-center justify-between z-50"
    >
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <img src="./logo.png" alt="Museum Logo" className="w-10 h-10" />
        <h1 className="text-[#f4e1c1] text-2xl font-serif font-bold tracking-wide">
          CyberMuseum
        </h1>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-10">
        {["Home", "Hall A", "Hall B", "Exhibits", "About"].map((link, index) => (
          <NavLink
            key={index}
            to={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-")}`}
            className={({ isActive }) =>
              `relative font-serif text-lg tracking-wide transition duration-300 
              ${
                isActive
                  ? "text-[#f9d67a] font-semibold"
                  : "text-[#f4e1c1] hover:text-[#f9d67a]"
              } 
              
              after:content-[''] after:absolute after:w-0 after:h-[2px] 
              after:bg-[#f9d67a] after:left-0 after:-bottom-1
              hover:after:w-full after:transition-all after:duration-300`
            }
          >
            {link}
          </NavLink>
        ))}
      </div>

      {/* Contact Button */}
      <NavLink
        to="/contact"
        className="px-5 py-2 rounded-md border border-[#f9d67a] text-[#f4e1c1] 
        font-serif font-medium hover:bg-[#f9d67a] hover:text-[#3b1d0c] 
        transition-all duration-300"
      >
        Contact Us
      </NavLink>
    </nav>
  );
};

export default Navbar;
