import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Welcome to Your QuickAid Dashboard</h1>
      <p className="dashboard-subtext">Select a feature to proceed:</p>

      <div className="feature-links">
        <Link to="/pharmacies">Nearby 24/7 Pharmacies</Link>
        <Link to="/doctors">Doctor Suggestions</Link>
        <Link to="/health-profile">Health Profile</Link>
        <Link to="/patient-history">Patient History</Link>
      </div>
    </div>
  );
};

export default Dashboard;
