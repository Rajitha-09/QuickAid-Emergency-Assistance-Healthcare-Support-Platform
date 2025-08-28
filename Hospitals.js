// client/src/pages/Hospitals.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const Hospitals = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      setLocation({ lat: latitude, lng: longitude });

      const query = `
        [out:json];
        node["amenity"="hospital"](around:5000,${latitude},${longitude});
        out body;
      `;

      try {
        const response = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          body: query,
        });

        const data = await response.json();
        const hospitalsData = data.elements.map(el => ({
          name: el.tags.name || 'Unnamed Hospital',
          lat: el.lat,
          lng: el.lon
        }));

        setHospitals(hospitalsData);
        setLoading(false);

        // Save to backend
        await axios.post('http://localhost:5000/api/hospitals', {
          hospitals: hospitalsData,
        });

      } catch (err) {
        console.error('❌ Hospital fetch error:', err);
        setError('Failed to load hospitals');
        setLoading(false);
      }

    }, (err) => {
      console.error("❌ Location Error:", err);
      setError("Location permission denied");
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <h2>Nearby Hospitals</h2>

      {loading && <p>Loading hospitals...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && hospitals.length === 0 && <p>No hospitals found.</p>}

      {!loading && hospitals.length > 0 && location && (
        <>
          <ul>
            {hospitals.map((h, i) => (
              <li key={i}>{h.name} ({h.lat.toFixed(4)}, {h.lng.toFixed(4)})</li>
            ))}
          </ul>

          <MapContainer center={[location.lat, location.lng]} zoom={13} style={{ height: "400px" }}>
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[location.lat, location.lng]}>
              <Popup>You are here</Popup>
            </Marker>
            {hospitals.map((h, i) => (
              <Marker key={i} position={[h.lat, h.lng]}>
                <Popup>{h.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </>
      )}
    </div>
  );
};

export default Hospitals;
