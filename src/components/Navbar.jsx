// Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets, menuLinks } from "../assets/assets"; // ⬅️ CHECK THIS!

function Navbar({ setShowLogin }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor transition-all ${
        location.pathname === "/" ? "bg-light" : "bg-white"
      }`}
    >
      {/* LOGO */}
      <Link to="/">
        <img src={assets.logo} alt="logo" className="h-8" />
      </Link>

      {/* MENU */}
      <div
        className={`max-sm:fixed max-sm:h-screen max-sm:w-60 max-sm:top-16 
          max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row 
          items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all 
          duration-300 z-50 ${
            location.pathname === "/" ? "bg-light" : "bg-white"
          } ${open ? "max-sm:translate-x-0" : "max-sm:-translate-x-full"}`}
      >
        {menuLinks.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="text-black text-lg font-normal cursor-pointer"
            onClick={() => setOpen(false)}
          >
            {item.name}
          </Link>
        ))}

        {/* SEARCH BAR */}
        <div className="hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56">
          <input
            type="text"
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            placeholder="search products"
          />
          <img src={assets.search_icon} alt="search icon" />
        </div>

        {/* BUTTONS */}
        <div className="flex max-sm:flex-col items-start sm:items-center gap-6">
          <button
            onClick={() => navigate("/owner")}
            className="cursor-pointer"
          >
            Dashboard
          </button>

          {/* LOGIN BUTTON */}
          <button
            onClick={() => setShowLogin(true)}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg"
          >
            Login
          </button>
        </div>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="sm:hidden cursor-pointer ml-4"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <img
          src={open ? assets.close_icon : assets.menu_icon}
          alt="menu icon"
        />
      </button>
    </div>
  );
}

export default Navbar;
