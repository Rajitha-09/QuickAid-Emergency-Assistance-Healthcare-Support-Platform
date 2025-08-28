import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaNotesMedical } from 'react-icons/fa';

const PatientHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/patient-history/6'); // hardcoded user_id = 6
        console.log('Fetched history:', response.data);
        setHistory(response.data);
      } catch (error) {
        console.error('Error fetching patient history:', error);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen px-4 py-8 bg-gradient-to-br from-gray-100 to-gray-300">
      <h2 className="text-2xl font-bold mb-4 flex items-center">
        <FaNotesMedical className="text-blue-600 mr-2" /> Patient History
      </h2>
      {history.length === 0 ? (
        <p>No history found.</p>
      ) : (
        <div className="space-y-4">
          {history.map((item, index) => (
            <div key={index} className="bg-white p-4 rounded shadow-md">
              <p><strong>Date:</strong> {new Date(item.visit_date).toLocaleDateString()}</p>
              <p><strong>Diagnosis:</strong> {item.diagnosis}</p>
              <p><strong>Treatment:</strong> {item.treatment}</p>
              <p><strong>Doctor:</strong> {item.doctor_name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientHistory;
