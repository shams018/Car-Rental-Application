import React, { useEffect, useState } from "react";
import { assets, dummyDashboardData } from "../../assets/assets";
import Title from "../../components/Owner/Title";

const Dashbord = () => {
  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });

  useEffect(() => {
    setData(dummyDashboardData);
  }, []);

  const DashboardCards = [
    { title: "Total Cars", value: data.totalCars, icon: assets.carIconColored },
    { title: "Total Bookings", value: data.totalBookings, icon: assets.listIconColored },
    { title: "Pending Bookings", value: data.pendingBookings, icon: assets.cautionIconColored },
    { title: "Completed Bookings", value: data.completedBookings, icon: assets.listIconColored },
  ];

  return (
    <div className="px-4 pt-10 md:px-10 flex-1 bg-[#f8fafc] min-h-screen">
  {/* Title Section */}
  <div className="text-left mb-6">
    <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
    <p className="text-gray-500 text-base leading-relaxed">
      Monitor overall platform performance including total cars, bookings, revenue,
      and recent activities. 
    </p>
  </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {DashboardCards.map((card) => (
          <div
            key={card.title} // ✅ Unique key
            className="bg-white rounded-xl border p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-gray-500 text-sm">{card.title}</p>
              <h2 className="text-2xl font-bold mt-1">{card.value}</h2>
            </div>
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-50">
              <img src={card.icon} alt={card.title} className="w-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-white rounded-xl border p-6">
          <h3 className="text-lg font-semibold">Recent Bookings</h3>
          <p className="text-sm text-gray-500 mb-4">Latest customer bookings</p>

          <div className="space-y-4">
            {data.recentBookings.map((item, index) => (
              <div
                key={item._id || index} // ✅ Unique key
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                    <img src={assets.listIconColored} alt="booking" className="w-4" />
                  </div>
                  <div>
                    {/* Ensure car is rendered as string */}
                    <p className="font-medium">
                      {item.car.brand} {item.car.model}
                    </p>
                    <p className="text-xs text-gray-400">{item.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <p className="text-sm text-gray-600">${item.amount}</p>

                  <span
                    className={`px-3 py-1 text-xs rounded-full border ${
                      item.status === "Confirmed"
                        ? "text-blue-600 border-blue-200 bg-blue-50"
                        : item.status === "Completed"
                        ? "text-green-600 border-green-200 bg-green-50"
                        : "text-orange-600 border-orange-200 bg-orange-50"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="bg-white rounded-xl border p-6">
          <h3 className="text-lg font-semibold">Monthly Revenue</h3>
          <p className="text-sm text-gray-500 mb-6">Revenue for current month</p>
          <h1 className="text-4xl font-bold text-blue-600">${data.monthlyRevenue}</h1>
        </div>

      </div>
    </div>
  );
};

export default Dashbord;
