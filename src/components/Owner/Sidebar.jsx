import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { dummyUserData, ownerMenuLinks, assets } from "../../assets/assets";

const Sidebar = () => {
  const user = dummyUserData;
  const location = useLocation();
  const [image, setImage] = useState(null);

  const updateImage = () => {
    // In a real app, you would save the image via API
    alert("Profile image updated!");
    setImage(null);
  };

  return (
    <div
      className="relative min-h-screen hidden md:flex flex-col items-center pt-8
      w-full md:max-w-60 border-r border-borderColor text-sm"
    >
      {/* Profile Image with Hover Overlay */}
      <div className="group relative">
        <label htmlFor="profileImage" className="cursor-pointer relative">
          <img
            src={
              image
                ? URL.createObjectURL(image)
                : user?.image ||
                  "https://www.vectorstock.com/royalty-free-vector/number-one-vector-2959618"
            }
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border border-borderColor"
          />

          {/* Hover overlay */}
          <div className="absolute hidden top-0 right-0 left-0 bottom-0
            bg-black/20 rounded-full group-hover:flex items-center justify-center cursor-pointer">
            <img src={assets.edit_icon} alt="Edit" />
          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            id="profileImage"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>
      </div>

      {/* Save Button */}
      {image && (
        <button
          onClick={updateImage}
          className="mt-4 flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded cursor-pointer"
        >
          Save
          <img src={assets.check_icon} width={16} alt="Save" />
        </button>
      )}

      {/* User Name */}
      <p className="mt-4 text-base">{user?.name || "Owner"}</p>

      {/* Owner Menu Links */}
      <div className=" w-full">
        {ownerMenuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={`relative flex items-center gap-2 w-full py-3 pl-4 ${
              link.path === location.pathname
                ? "bg-primary/10 text-primary"
                : "text-gray-600"
            }`}
          >
            <img
              src={link.path === location.pathname ? link.coloredIcon : link.icon}
              alt={link.name}
            />
            <span className="max-md:hidden">{link.name}</span>
            {link.path === location.pathname && (
              <div className="bg-primary w-1.5 h-8 rounded-r absolute right-0"></div>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
