// src/pages/SOSAlert.js
import React from 'react';

const SOSAlert = () => {
  const handleSOS = () => {
    alert("🚨 SOS Alert Sent to Emergency Contacts!");
    // Later, integrate with Twilio backend
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Emergency SOS Alert</h2>
      <p>Click the button below to send an instant alert to your emergency contacts.</p>
      <button onClick={handleSOS} style={{ padding: '10px 20px', backgroundColor: 'red', color: 'white', fontWeight: 'bold' }}>
        Send SOS Alert 🚨
      </button>
    </div>
  );
};

export default SOSAlert;
