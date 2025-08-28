import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icon issues
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const Pharmacies = () => {
  const [pharmacies, setPharmacies] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Step 1: Get user location
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        try {
          // Step 2: Get pharmacies from backend
          const res = await axios.get('http://localhost:5000/api/pharmacies');
          setPharmacies(res.data);
        } catch (err) {
          console.error('❌ Failed to fetch pharmacy data:', err.message);
          setError('Could not load pharmacy data.');
        }

        setLoading(false);
      },
      (geoErr) => {
        console.error('❌ Location access denied:', geoErr.message);
        setError('Location access denied. Please allow location.');
        setLoading(false);
      }
    );
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>Nearby 24/7 Pharmacies</h2>

      {pharmacies.length === 0 && <p>No pharmacies found.</p>}

      <ul>
        {pharmacies.map((p) => (
          <li key={p.id}>
            {p.name} ({p.latitude.toFixed(5)}, {p.longitude.toFixed(5)})
          </li>
        ))}
      </ul>

      {userLocation && (
        <MapContainer
          center={[userLocation.lat, userLocation.lng]}
          zoom={14}
          scrollWheelZoom={true}
          style={{ height: '400px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
          />

          {/* User Location Marker */}
          <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>You are here</Popup>
          </Marker>

          {/* Pharmacy Markers */}
          {pharmacies.map((p) => (
            <Marker key={p.id} position={[p.latitude, p.longitude]}>
              <Popup>
                <strong>{p.name}</strong>
                <br />
                📍 ({p.latitude.toFixed(4)}, {p.longitude.toFixed(4)})
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
};

export default Pharmacies;
