import React from 'react';
import './Home.css';

const Home = () => (
  <div className="home-wrapper">
    <header className="hero">
      <div className="hero-content">
        <h1>Instant Medical Help Delivered</h1>
        <p>24/7 pharmacies 🔍 · Symptom‑based doctor suggestions · Emergency SOS</p>
        <button className="btn-primary">Get Started</button>
      </div>
    </header>

    <section className="features">
      <div className="feature">
        <h3>SOS Alert System</h3>
        <p>Send emergency alerts to loved ones instantly.</p>
      </div>
      <div className="feature">
        <h3>Nearby Pharmacies</h3>
        <p>Locate 24/7 pharmacies based on your location.</p>
      </div>
      <div className="feature">
        <h3>Doctor Suggestions</h3>
        <p>Get matched with the right specialists nearby.</p>
      </div>
    </section>

    <section className="testimonials">
      <h3>What Our Users Say</h3>
      <p>"QuickAid helped me in seconds—truly a lifesaver!"</p>
    </section>
  </div>
);

export default Home;
