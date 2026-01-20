import React from "react";
import { assets } from "../assets/assets"; // ✅ FIXED (required import)
import { useNavigate } from "react-router-dom";


const carcards = ({ car }) => {
  // Make sure currency and price are numbers and show correctly
  const currency = import.meta.env.VITE_CURRENCY || "$";
  const price = car.price || 0; // fallback if price is missing
  const navigate = useNavigate(); // Placeholder for navigate function if needed

  // Ensure image exists, fallback if missing
  const carImg = car.image ? car.image : assets.default_car; // add a default car image in your assets

  return (
<div
  onClick={() => {
    navigate(`/cars/${car._id}`);
    scrollTo(0, 0);
  }}
  className="group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-500 cursor-pointer"
>      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={carImg}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Availability */}
        {car.isAvailable && (
          <p className="absolute top-4 left-4 bg-green-700 text-white text-xs px-2.5 py-1 rounded-md">
            Available Now
          </p>
        )}

        {/* Price */}
        <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg">
          <span className="font-semibold">
            {currency}
            {price}
          </span>
          <span className="text-sm text-white/80"> / day</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">

        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-medium">
              {car.brand} {car.model}
            </h3>
            <p className="text-gray-500 text-sm">
              {car.category}. {car.year}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-y-2 text-gray-600">

          <div className="flex items-center gap-2">
            <img src={assets.user_icon} className="h-4" alt="user icon" />
            <span>{car.seating_capacity} Seats</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.fuel_icon} className="h-4" alt="fuel icon" />
            <span>{car.fuel_type}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.car_icon} className="h-4" alt="transmission icon" />
            <span>{car.transmission}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.location_icon} className="h-4" alt="location icon" />
            <span>{car.location}</span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default carcards;
