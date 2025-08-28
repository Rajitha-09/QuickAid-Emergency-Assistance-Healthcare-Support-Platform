import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorSuggestions = () => {
  const [doctors, setDoctors] = useState([]);
  const [filter, setFilter] = useState('All');
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [showAISuggest, setShowAISuggest] = useState(false);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/doctors');
      setDoctors(res.data);
    } catch (error) {
      alert('❌ Failed to fetch doctors');
    }
  };

  const filteredDoctors = filter === 'All'
    ? doctors
    : doctors.filter(doc => doc.specialty === filter);

  const handleBook = (doc) => {
    setBookingDoctor(doc);
  };

  const confirmBooking = async () => {
    if (!patientName || !appointmentDate || !appointmentTime) {
      alert('⚠️ Please fill all fields');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/appointments', {
        doctorId: bookingDoctor.id,
        patientName,
        date: appointmentDate,
        time: appointmentTime,
      });
      alert('✅ Appointment booked successfully!');
      setBookingDoctor(null);
      setPatientName('');
      setAppointmentDate('');
      setAppointmentTime('');
    } catch (error) {
      console.error(error);
      alert('❌ Failed to book appointment');
    }
  };

  const suggestSpecialty = () => {
    const symptom = symptoms.toLowerCase();
    let specialty = 'General Physician';

    if (symptom.includes('skin')) specialty = 'Dermatologist';
    else if (symptom.includes('heart') || symptom.includes('chest')) specialty = 'Cardiologist';
    else if (symptom.includes('child') || symptom.includes('fever')) specialty = 'Pediatrician';
    else if (symptom.includes('eye') || symptom.includes('vision')) specialty = 'Ophthalmologist';
    else if (symptom.includes('bone') || symptom.includes('joint')) specialty = 'Orthopedic';
    else if (symptom.includes('stomach') || symptom.includes('digestion')) specialty = 'Gastroenterologist';

    setFilter(specialty);
    alert(`🧠 AI Suggestion: Based on your symptoms, we recommend a ${specialty}.`);
    setShowAISuggest(false);
    setSymptoms('');
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>👨‍⚕️ Nearby Doctors</h2>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
        <button onClick={fetchDoctors}>🔄 Refresh</button>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Specialties</option>
          <option value="Cardiologist">Cardiologist</option>
          <option value="Pediatrician">Pediatrician</option>
          <option value="Dermatologist">Dermatologist</option>
          <option value="Ophthalmologist">Ophthalmologist</option>
          <option value="Orthopedic">Orthopedic</option>
          <option value="Gastroenterologist">Gastroenterologist</option>
        </select>

        <button onClick={() => setShowAISuggest(true)}>🧠 AI Suggest</button>
      </div>

      {showAISuggest && (
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            value={symptoms}
            placeholder="Enter your symptoms"
            onChange={(e) => setSymptoms(e.target.value)}
            style={{ width: '300px', marginRight: '10px' }}
          />
          <button onClick={suggestSpecialty}>Suggest</button>
          <button onClick={() => setShowAISuggest(false)} style={{ marginLeft: '5px' }}>Cancel</button>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {filteredDoctors.map((doc, index) => (
          <div key={index} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '1rem',
            width: '250px'
          }}>
            <h3>{doc.name} ⭐ {doc.rating || '4.5'}</h3>
            <p>🩺 {doc.specialty}</p>
            <p>🕒 Available: {doc.availability || '10 AM – 4 PM'}</p>
            <div style={{ marginTop: '10px' }}>
              <a href={`tel:${doc.contact}`}><button>📞 Call</button></a>
              <a
                href={`https://www.google.com/maps?q=${doc.latitude},${doc.longitude}`}
                target="_blank"
                rel="noreferrer"
              >
                <button style={{ marginLeft: '8px' }}>📍 Directions</button>
              </a>
              <button style={{ marginLeft: '8px' }} onClick={() => handleBook(doc)}>📅 Book</button>
            </div>
          </div>
        ))}
      </div>

      {bookingDoctor && (
        <div style={{
          position: 'fixed', top: '30%', left: '35%', background: '#fff', padding: '1rem',
          border: '1px solid #ccc', borderRadius: '8px', zIndex: 1000
        }}>
          <h3>Book Appointment with {bookingDoctor.name}</h3>
          <input
            type="text"
            value={patientName}
            placeholder="Your Name"
            onChange={(e) => setPatientName(e.target.value)}
          /><br /><br />
          <input
            type="date"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
          /><br /><br />
          <input
            type="time"
            value={appointmentTime}
            onChange={(e) => setAppointmentTime(e.target.value)}
          /><br /><br />
          <button onClick={confirmBooking}>✅ Confirm</button>
          <button onClick={() => setBookingDoctor(null)} style={{ marginLeft: '1rem' }}>❌ Cancel</button>
        </div>
      )}
    </div>
  );
};

export default DoctorSuggestions;
