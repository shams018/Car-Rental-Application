// App.jsx
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom"; // 1. Dependency
import Navbar from "./components/Navbar.jsx"; // 2. Local File

import Home from "./pages/Home.jsx"; // 3. Local File
import CarDetails from "./pages/CarDetails.jsx"; // 4. Local File
import Cars from "./pages/Cars.jsx"; // 5. Local File
import MyBooking from "./pages/MyBooking.jsx"; // 6. Local File

function App() {
  const [showLogin, setShowLogin] = React.useState(false);
  const location = useLocation();
  const isOwner = location.pathname.startsWith("/owner");

  return (
    <>
      {!isOwner && <Navbar setShowLogin={setShowLogin} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car-details/:id" element={<CarDetails />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/my-booking" element={<MyBooking />} />
      </Routes>
    </>
  );
}

export default App;
