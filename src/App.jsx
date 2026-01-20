// App.jsx
import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import CarDetails from "./pages/CarDetails.jsx";
import Cars from "./pages/Cars.jsx";
import MyBooking from "./pages/MyBooking.jsx";

// Owner Pages
import Layout from "./pages/Owner/Layout.jsx";
import Dashbord from "./pages/Owner/Dashbord.jsx";
import AddCar from "./pages/Owner/AddCar.jsx";
import MangeCar from "./pages/Owner/MangeCar.jsx";
import ManageBooking from "./pages/Owner/ManageBooking.jsx";

import Login from "./components/login.jsx"; // ✅ Uppercase component

function App() {
  const [showLogin, setShowLogin] = useState(false); // ✅ Only one state
  const location = useLocation();

  // Hide Navbar & Footer on Owner pages
  const isOwner = location.pathname.startsWith("/owner");

  return (
    <>
      {/* Navbar (hidden on owner pages) */}
      {!isOwner && <Navbar setShowLogin={setShowLogin} />}

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:id" element={<CarDetails />} />
        <Route path="/my-booking" element={<MyBooking />} />

        {/* Owner Routes */}
        <Route path="/owner" element={<Layout />}>
          <Route index element={<Dashbord />} />
          <Route path="add-car" element={<AddCar />} />
          <Route path="mange-car/*" element={<MangeCar />} />
          <Route path="manage-bookings/*" element={<ManageBooking />} />
        </Route>
      </Routes>

      {/* Footer (hidden on owner pages) */}
      {!isOwner && <Footer />}

      {/* Login Modal */}
      {showLogin && <Login setShowLogin={setShowLogin} />}
    </>
  );
}

export default App;
