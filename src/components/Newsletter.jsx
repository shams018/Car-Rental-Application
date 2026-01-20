import React from "react";

const Newsletter = () => {
  return (
    <div className="w-full py-16 flex flex-col items-center text-center px-4">
      {/* Heading */}
      <h2 className="text-3xl font-semibold text-gray-800">
        Never Miss a Deal!
      </h2>

      {/* Sub Text */}
      <p className="text-gray-500 mt-3 max-w-xl">
        Subscribe to get the latest offers, new collections, and exclusive discounts.
      </p>

      {/* Input + Button */}
      <div className="flex w-full max-w-xl mt-8">
        <input
          type="email"
          placeholder="Enter your email address"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none"
        />
        <button className="bg-blue-600 text-white px-6 py-3 rounded-r-lg hover:bg-blue-700 transition-all">
          Subscribe Now
        </button>
      </div>
    </div>
  );
};

export default Newsletter;
