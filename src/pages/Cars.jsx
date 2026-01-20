import React from "react";
import { dummyCarData, assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

function Cars() {
  const navigate = useNavigate();

  return (
    <div className="px-6 md:px-16 lg:px-24 xk:px-32 py-10">

      {/* Page Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-3">
        Available Cars
      </h1>

      {/* Subtitle */}
      <p className="text-gray-500 text-center mb-10">
        Browse our selection of premium vehicles available for your next adventure
      </p>

      {/* Search Bar */}
      <div className="flex justify-center mb-12">
        <div className="w-full md:w-2/3 flex items-center bg-white border rounded-full px-4 py-3 shadow-sm">
          <img src={assets.search_icon} alt="search" className="h-5 opacity-60" />
          <input
            type="text"
            placeholder="Search by make, model, or features"
            className="flex-1 outline-none px-3"
          />
          <img src={assets.filter_icon} alt="filter" className="h-5 opacity-70 cursor-pointer" />
        </div>
      </div>

      {/* Showing Count */}
      <p className="text-gray-600 mb-4">
        Showing {dummyCarData.length} Cars
      </p>

      {/* Car Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {dummyCarData.map((car) => (
          
          <div
            key={car._id}
            onClick={() => navigate(`/cars/${car._id}`)}
            className="bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden"
          >

            {/* Image + Price Badge */}
            <div className="relative">
              <img src={car.image} alt={car.model} className="w-full h-48 object-cover" />

              <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                Available Now
              </span>

              <span className="absolute bottom-3 right-3 bg-black text-white text-xs px-3 py-1 rounded-md">
                $100/day
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-lg font-semibold">{car.brand} {car.model}</h3>
              <p className="text-sm text-gray-500">{car.category} {car.year}</p>

              <div className="grid grid-cols-2 gap-3 mt-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <img src={assets.users_icon_icon} className="h-4" />
                  {car.seating_capacity} Seats
                </div>

                <div className="flex items-center gap-2">
                  <img src={assets.fuel_icon} className="h-4" />
                  {car.fuel_type}
                </div>

                <div className="flex items-center gap-2">
                  <img src={assets.car_icon} className="h-4" />
                  {car.transmission}
                </div>

                <div className="flex items-center gap-2">
                  <img src={assets.location_icon} className="h-4" />
                  {car.location}
                </div>
              </div>
            </div>

          </div>

        ))}
      </div>

    </div>
  );
}

export default Cars;
