import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Dummy dataset
const dummyCarData = [
  {
    _id: "1", // ID as string to match useParams
    brand: "BMW",
    model: "M4 COMPETITION",
    year: 2022,
    category: "SUV",
    seating_capacity: 5,
    fuel_type: "Gasoline",
    transmission: "Automatic",
    location: "Los Angeles",
    img: "https://i.ibb.co/QDJ0qYN/bmw-m4.jpg", // example image
    price: 299,
    description:
      "The BMW X5 is a mid-size luxury SUV produced by BMW. The X5 made its debut in 1999 as the first SUV ever produced by BMW.",
    features: ["Leather Seats", "Wireless Charging", "Panoramic Sunroof", "360 Camera"],
  },
  {
    _id: "2",
    brand: "Audi",
    model: "RS7",
    year: 2023,
    category: "Sedan",
    seating_capacity: 5,
    fuel_type: "Gasoline",
    transmission: "Automatic",
    location: "New York",
    img: "https://i.ibb.co/3F4j8mC/audi-rs7.jpg",
    price: 350,
    description: "Audi RS7 is a high-performance luxury sedan with sporty features.",
    features: ["Leather Seats", "Wireless Charging", "Sunroof", "GPS Navigation"],
  },
];

// Dummy assets for icons (replace with actual imports)
const assets = {
  arrow_icon: "https://i.ibb.co/7V3Tt57/arrow-icon.png",
  users_icon_icon: "https://i.ibb.co/6RVKdpd/users-icon.png",
  fuel_icon: "https://i.ibb.co/Kr6k0hX/fuel-icon.png",
  car_icon: "https://i.ibb.co/9w7TJqP/car-icon.png",
  location_icon: "https://i.ibb.co/wJ5q6bD/location-icon.png",
  check_icon: "https://i.ibb.co/HY6z3Z3/check-icon.png",
};

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Find car by string ID
    const foundCar = dummyCarData.find((c) => c._id === id);
    setCar(foundCar);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <p className="text-center mt-20 text-lg text-gray-500">Loading...</p>
    );
  }

  if (!car) {
    return (
      <p className="text-center mt-20 text-lg text-red-500">Car not found!</p>
    );
  }

  return (
    <div className="px-6 md:px-16 lg:px-24 mt-16">
      {/* Back Button */}
      <button
        onClick={() => navigate("/cars")}
        className="flex items-center gap-2 mb-6 text-gray-500 hover:text-gray-700"
      >
        <img
          src={assets.arrow_icon}
          alt="Back"
          className="h-4 w-4 rotate-180 opacity-70"
        />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          {/* Car Image */}
          {car.img ? (
            <img
              src={car.img}
              alt={car.model}
              className="w-full h-auto object-cover rounded-xl shadow-md"
            />
          ) : (
            <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-xl">
              <span className="text-gray-500">No Image Available</span>
            </div>
          )}

          {/* Title & Info */}
          <div>
            <h1 className="text-3xl font-bold">{car.brand} {car.model}</h1>
            <p className="text-gray-500 text-lg">{car.year} • {car.category}</p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {[
              { icon: assets.users_icon_icon, text: `${car.seating_capacity} Seats` },
              { icon: assets.fuel_icon, text: car.fuel_type },
              { icon: assets.car_icon, text: car.transmission },
              { icon: assets.location_icon, text: car.location },
            ].map(({ icon, text }) => (
              <div
                key={text}
                className="flex flex-col items-center bg-gray-100 p-4 rounded-lg"
              >
                <img src={icon} alt={text} className="h-5 mb-2" />
                <span className="text-gray-700 text-sm">{text}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-medium mb-2">Description</h2>
            <p className="text-gray-500">{car.description}</p>
          </div>

          {/* Features List */}
          <div>
            <h2 className="text-xl font-medium mb-2">Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {car.features.map((feature) => (
                <div key={feature} className="flex items-center text-gray-500">
                  <img src={assets.check_icon} alt="" className="h-4 mr-2" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Booking Form */}
        <div>
          <div className="border p-6 rounded-xl shadow bg-white space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold">${car.price}</span>
              <span className="text-gray-500 text-sm">per day</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-gray-500 text-sm">Pickup Date</label>
                <input
                  type="date"
                  className="w-full mt-1 border rounded-md p-2"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm">Return Date</label>
                <input
                  type="date"
                  className="w-full mt-1 border rounded-md p-2"
                />
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
              Book Now
            </button>
            <p className="text-gray-400 text-xs text-center mt-2">
              No credit card required to reserve
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetails;
