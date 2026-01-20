import React, { useState } from "react";
import Title from "../../components/Owner/Title";
import { dummyCarData } from "../../assets/assets";

const ManageCars = () => {
  const [cars, setCars] = useState(dummyCarData);

  const handleDelete = (id) => {
    setCars((prev) => prev.filter((car) => car._id !== id));
  };

  return (
    <div className="flex-1 px-4 py-10 md:px-10 bg-[#f8fafc] min-h-screen">
      <Title
        title="Manage Cars"
        subtitle="View all listed cars, update their details, or remove them from the platform"
      />

      <div className="mt-6 overflow-x-auto bg-white border rounded-lg">
        <table className="min-w-full text-sm text-gray-600">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left font-medium">Car</th>
              <th className="px-6 py-3 text-left font-medium">Category</th>
              <th className="px-6 py-3 text-left font-medium">Price</th>
              <th className="px-6 py-3 text-left font-medium">Transmission</th>
              <th className="px-6 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {cars.map((car) => (
              <tr key={car._id} className="hover:bg-gray-50">
                {/* Car */}
                <td className="px-6 py-4 flex items-center gap-3">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-14 h-10 rounded object-cover border"
                  />
                  <div>
                    <p className="font-medium text-gray-800">
                      {car.brand} {car.model}
                    </p>
                    <p className="text-xs text-gray-400">
                      {car.seating_capacity} Seats • {car.year}
                    </p>
                  </div>
                </td>

                {/* Category */}
                <td className="px-6 py-4">{car.category}</td>

                {/* Price */}
                <td className="px-6 py-4 font-semibold">
                  ${car.price_per_day || 100}/day
                </td>

                {/* Transmission */}
                <td className="px-6 py-4">{car.transmission}</td>

                {/* Actions */}
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() =>
                      alert(`Viewing ${car.brand} ${car.model}`)
                    }
                    className="mr-3 text-gray-500 hover:text-gray-800"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleDelete(car._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {cars.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="py-6 text-center text-gray-400"
                >
                  No cars available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
