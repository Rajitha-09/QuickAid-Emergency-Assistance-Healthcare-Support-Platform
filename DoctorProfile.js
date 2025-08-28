import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const DoctorProfile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    axios.get(`/api/doctors/${id}`)
      .then(res => setDoctor(res.data))
      .catch(err => console.error('Error loading doctor:', err));
  }, [id]);

  if (!doctor) return <div>Loading doctor profile...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>{doctor.name} ⭐ {doctor.rating || '4.5'}</h2>
      <p><strong>Specialty:</strong> {doctor.specialty}</p>
      <p><strong>Contact:</strong> {doctor.contact}</p>
      <p><strong>Availability:</strong> {doctor.availability || '10 AM – 4 PM'}</p>
      <p><strong>Location:</strong> Lat {doctor.latitude}, Long {doctor.longitude}</p>
      <a
        href={`https://www.google.com/maps?q=${doctor.latitude},${doctor.longitude}`}
        target="_blank"
        rel="noreferrer"
      >
        📍 View on Map
      </a>
    </div>
  );
};

export default DoctorProfile;