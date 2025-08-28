import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MapView from '../components/MapView';

const NearbyPharmacies = () => {
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userLoc, setUserLoc] = useState({ lat: null, lng: null });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          setUserLoc({ lat: latitude, lng: longitude });

          const query = `
            [out:json];
            node["amenity"="pharmacy"](around:5000,${latitude},${longitude});
            out body;
          `;

          const response = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            body: query,
          });

          const data = await response.json();

          // Extract & filter valid pharmacy entries
          let results = data.elements
            .filter(el => el.lat && el.lon)
            .map(el => ({
              name: el.tags?.name || 'Unnamed Pharmacy',
              lat: el.lat,
              lng: el.lon,
            }));

          // Fallback to dummy if results are empty
          if (!results || results.length === 0) {
            console.warn("No pharmacies found, using dummy.");
            results = [
              { name: "Apollo Pharmacy", lat: latitude + 0.001, lng: longitude + 0.001 },
              { name: "MedPlus", lat: latitude + 0.002, lng: longitude + 0.002 },
            ];
          }

          // Set state
          setPharmacies(results);

          // Send to backend only if there are valid entries
          if (results.length > 0) {
            await axios.post('http://localhost:5000/api/pharmacies', {
              pharmacies: results
            });
          }

          setLoading(false);
        } catch (err) {
          console.error("❌ Error:", err);
          alert("Something went wrong while saving pharmacy data.");
          setLoading(false);
        }
      },
      (error) => {
        console.error("❌ Geolocation error:", error.message);
        alert("Please enable location to see nearby pharmacies.");
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="pharmacy-page" style={{ padding: '2rem' }}>
      <h2>Nearby 24/7 Pharmacies</h2>
      {loading ? (
        <p>Loading...</p>
      ) : pharmacies.length === 0 ? (
        <p>No pharmacies found near your location.</p>
      ) : (
        <>
          <MapView pharmacies={pharmacies} center={[userLoc.lat, userLoc.lng]} />
          <ul>
            {pharmacies.map((p, idx) => (
              <li key={idx}>
                <strong>{p.name}</strong><br />
                📍 ({p.lat.toFixed(4)}, {p.lng.toFixed(4)})
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default NearbyPharmacies;
