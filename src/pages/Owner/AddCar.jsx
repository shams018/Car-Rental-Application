import React, { useState } from "react";
import { assets } from "../../assets/assets";

const AddCar = () => {
  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: "",
    pricePerDay: "",
    category: "",
    transmission: "",
    fuelType: "",
    seatingCapacity: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar({ ...car, [name]: value });
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();
    console.log(car, image);
  };

  return (
    <div className="px-4 pt-10 md:px-10 flex-1 bg-[#f8fafc] min-h-screen">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Add New Car</h1>
        <p className="text-gray-500">
          Fill in details to list a new car for booking including pricing,
          availability, and car specifications.
        </p>
      </div>

      <form
        onSubmit={onSubmitHandler}
        className="max-w-2xl flex flex-col gap-6 text-sm text-gray-600"
      >
        {/* Image Upload */}
        <div className="flex items-center gap-3">
          <label htmlFor="car-image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt="Upload"
              className="h-14 w-14 rounded border cursor-pointer object-cover"
            />
            <input
              type="file"
              id="car-image"
              hidden
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
          <p>Upload a picture of your car</p>
        </div>

        {/* Brand & Model */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-gray-700">Brand</label>
            <input
              type="text"
              name="brand"
              placeholder="e.g. BMW, Mercedes, Audi..."
              value={car.brand}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Model</label>
            <input
              type="text"
              name="model"
              placeholder="e.g. X5, E-Class, M4..."
              value={car.model}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>

        {/* Year, Price, Category */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="font-semibold text-gray-700">Year</label>
            <input
              type="number"
              name="year"
              placeholder="2025"
              value={car.year}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Daily Price ($)
            </label>
            <input
              type="number"
              name="pricePerDay"
              placeholder="100"
              value={car.pricePerDay}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Category</label>
            <input
              type="text"
              name="category"
              placeholder="Sedan"
              value={car.category}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>

        {/* Transmission, Fuel, Seating */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="font-semibold text-gray-700">Transmission</label>
            <input
              type="text"
              name="transmission"
              placeholder="Automatic"
              value={car.transmission}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Fuel Type <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fuelType"
              placeholder="Diesel"
              value={car.fuelType}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Seating Capacity
            </label>
            <input
              type="number"
              name="seatingCapacity"
              placeholder="5"
              value={car.seatingCapacity}
              onChange={handleChange}
              className="mt-2 w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="font-semibold text-gray-700">Location</label>
          <input
            type="text"
            name="location"
            placeholder="e.g. San Francisco, CA"
            value={car.location}
            onChange={handleChange}
            className="mt-2 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold text-gray-700">Description</label>
          <textarea
            name="description"
            placeholder="Describe your car, its condition, and any notable details..."
            value={car.description}
            onChange={handleChange}
            rows={5}
            className="mt-2 w-full border rounded-lg px-3 py-2 resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Add Car
        </button>
      </form>
    </div>
  );
};

export default AddCar;
