import React, { useState } from "react";
import { dummyCarData } from "../../assets/assets";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([
    {
      id: 1,
      carId: dummyCarData[0]._id,
      startDate: "04/10/2025",
      endDate: "04/15/2025",
      total: 447,
      status: "Confirmed",
    },
    {
      id: 2,
      carId: dummyCarData[1]._id,
      startDate: "04/10/2025",
      endDate: "04/15/2025",
      total: 520,
      status: "Completed",
    },
    {
      id: 3,
      carId: dummyCarData[2]._id,
      startDate: "04/10/2025",
      endDate: "04/15/2025",
      total: 610,
      status: "Pending",
    },
    {
      id: 4,
      carId: dummyCarData[3]._id,
      startDate: "04/10/2025",
      endDate: "04/15/2025",
      total: 700,
      status: "Available",
    },
  ]);

  const handleCancel = (id) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );
  };

  const statusClasses = {
    Confirmed: "bg-green-100 text-green-600",
    Completed: "bg-blue-100 text-blue-600",
    Pending: "bg-yellow-100 text-yellow-600",
    Available: "bg-emerald-100 text-emerald-600",
    Cancelled: "bg-gray-100 text-gray-500",
  };

  return (
    <div className="flex-1 min-h-screen bg-[#f8fafc] px-4 md:px-10 pt-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Manage Bookings</h1>
        <p className="text-gray-500 mt-1">
          View, track, and manage all customer bookings
        </p>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-gray-600">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left">Car</th>
              <th className="px-6 py-3 text-left">Date Range</th>
              <th className="px-6 py-3 text-left">Total</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {bookings.map((booking) => {
              const car = dummyCarData.find(
                (c) => c._id === booking.carId
              );

              if (!car) return null;

              return (
                <tr key={booking.id}>
                  {/* Car */}
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="w-14 h-9 rounded object-cover border"
                    />
                    <span className="font-medium text-gray-800">
                      {car.brand} {car.model}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4">
                    {booking.startDate} – {booking.endDate}
                  </td>

                  {/* Total */}
                  <td className="px-6 py-4 font-semibold">
                    ${booking.total}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses[booking.status]}`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4 text-right">
                    {booking.status !== "Cancelled" ? (
                      <button
                        onClick={() => handleCancel(booking.id)}
                        className="px-3 py-1 text-sm border rounded-md text-gray-500 hover:text-red-600 hover:border-red-400 transition"
                      >
                        Cancel
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400">
                        Cancelled
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}

            {bookings.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="py-6 text-center text-gray-400"
                >
                  No bookings available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBookings;
