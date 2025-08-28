import React, { useState, useEffect } from 'react';
import './HealthProfile.css';
import {
  FaTint, FaRulerVertical, FaWeight, FaHeartbeat, FaNotesMedical,
  FaMedkit, FaPills, FaRunning, FaPhoneAlt, FaFileMedical, FaFileUpload, FaMoon, FaSun
} from 'react-icons/fa';

const HealthProfile = () => {
  const [formData, setFormData] = useState({
    blood_group: '',
    height_cm: '',
    weight_kg: '',
    bmi: '',
    allergies: '',
    chronic_conditions: '',
    current_medications: '',
    lifestyle: '',
    emergency_contact: '',
    insurance_details: '',
    file: null
  });

  const [theme, setTheme] = useState('light');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <button onClick={toggleTheme} className="toggle-btn">
        {theme === 'light' ? <FaMoon /> : <FaSun />}
      </button>

      <div className="health-profile-container">
        <img
          src="/avatar-placeholder.png"
          alt="Profile"
          className="health-profile-avatar"
        />
        <h2 className="health-profile-title">Health Profile</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label><FaTint className="icon" /> Blood Group</label>
              <input type="text" name="blood_group" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label><FaRulerVertical className="icon" /> Height (cm)</label>
              <input type="number" name="height_cm" onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label><FaWeight className="icon" /> Weight (kg)</label>
              <input type="number" name="weight_kg" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label><FaHeartbeat className="icon" /> BMI</label>
              <input type="text" name="bmi" onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label><FaNotesMedical className="icon" /> Allergies</label>
            <input type="text" name="allergies" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label><FaMedkit className="icon" /> Chronic Conditions</label>
            <input type="text" name="chronic_conditions" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label><FaPills className="icon" /> Current Medications</label>
            <input type="text" name="current_medications" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label><FaRunning className="icon" /> Lifestyle</label>
            <select name="lifestyle" onChange={handleChange}>
              <option value="">Select</option>
              <option value="sedentary">Sedentary</option>
              <option value="active">Active</option>
              <option value="athlete">Athlete</option>
            </select>
          </div>

          <div className="form-group">
            <label><FaPhoneAlt className="icon" /> Emergency Contact</label>
            <input type="text" name="emergency_contact" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label><FaFileMedical className="icon" /> Insurance Details</label>
            <input type="text" name="insurance_details" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label><FaFileUpload className="icon" /> Upload Medical File</label>
            <input type="file" name="file" onChange={handleChange} />
          </div>

          <button type="submit" className="save-button">Save</button>
        </form>
      </div>
    </>
  );
};

export default HealthProfile;
