// src/App.js
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import SOSAlert from './pages/SOSAlert';
import Contact from './pages/Contact';
import Blogs from './pages/Blogs';
import Dashboard from './pages/Dashboard';
import Login from './auth/Login';
import Pharmacies from './pages/Pharmacies';
import DoctorSuggestions from './pages/DoctorSuggestions';
import Hospitals from './pages/Hospitals';
import DoctorProfile from './pages/DoctorProfile';
import HealthProfile from './pages/HealthProfile';
import PatientHistory from './pages/PatientHistory';




function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData); // Save user to state (you can use it later for dashboard or auth)
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/sos" element={<SOSAlert />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/pharmacies" element={<Pharmacies />} />
        <Route path="/doctors" element={<DoctorSuggestions />} />
        <Route path="/hospitals" element={<Hospitals />} />
        <Route path="/doctors" element={<DoctorSuggestions />} />
        <Route path="/doctors/:id" element={<DoctorProfile />} />
        <Route path="/health-profile" element={<HealthProfile userId={user?.id} />} />
        <Route path="/patient-history" element={<PatientHistory />} />





      </Routes>
    </>
  );
}

export default App;
