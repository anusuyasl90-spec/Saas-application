import React, { useState } from 'react';

// Initial state structure for all form fields
const initialSettings = {
  username: 'Name',
  notificationFrequency: 'daily',
  isTwoFactorEnabled: true,
  themePreference: 'light',
};

const SettingsEditor = () => {
  // State for all form data (Controlled Component)
  const [settingsData, setSettingsData] = useState(initialSettings);
  // State for showing the success message after submission
  const [isSaved, setIsSaved] = useState(false);

  // Universal Change Handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Logic to correctly handle different input types:
    // 1. Checkboxes/Radio buttons use 'checked'
    // 2. Text/Select inputs use 'value'
    const newValue = type === 'checkbox' ? checked : value;

    setSettingsData(prevData => ({
      ...prevData,
      [name]: newValue,
    }));
    
    // Clear any previous success message upon interaction
    if (isSaved) {
        setIsSaved(false);
    }
  };

  // Form Submission Handler
  const handleSubmit = (e) => {
    // Prevent default browser form submission
    e.preventDefault(); 
    
    // Simulate API update
    console.log("Submitting updated settings:", settingsData);

    // Conditionally render a temporary success message
    setIsSaved(true);
    setTimeout(() => {
        setIsSaved(false);
    }, 3000); // Hide message after 3 seconds
  };

  return (
    <div style={{ maxWidth: '700px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h2>👤 Account Settings</h2>

      {/* Success Feedback */}
      {isSaved && (
        <div style={{ backgroundColor: '#d4edda', color: '#155724', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #c3e6cb' }}>
          ✅ Settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        
        {/* 1. Text Input: Username */}
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="username" style={{ display: 'block', fontWeight: 'bold' }}>Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={settingsData.username}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        {/* 2. Select Dropdown: Notification Frequency */}
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="notificationFrequency" style={{ display: 'block', fontWeight: 'bold' }}>Notification Frequency:</label>
          <select
            id="notificationFrequency"
            name="notificationFrequency"
            value={settingsData.notificationFrequency}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <option value="daily">Daily Digest</option>
            <option value="weekly">Weekly Summary</option>
            <option value="never">Never</option>
          </select>
        </div>

        <hr style={{ margin: '20px 0', border: '0', borderTop: '1px solid #eee' }} />

        {/* 3. Checkbox: Two-Factor Authentication */}
        <div style={{ marginBottom: '20px' }}>
          <input
            type="checkbox"
            id="isTwoFactorEnabled"
            name="isTwoFactorEnabled"
            checked={settingsData.isTwoFactorEnabled} // Bound to 'checked'
            onChange={handleChange}
            style={{ marginRight: '10px' }}
          />
          <label htmlFor="isTwoFactorEnabled" style={{ fontWeight: 'bold' }}>Enable Two-Factor Authentication</label>
        </div>

        {/* 4. Radio Buttons: Theme Preference */}
        <fieldset style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '4px', marginBottom: '20px' }}>
          <legend style={{ fontWeight: 'bold', padding: '0 5px' }}>Theme Preference:</legend>
          <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
            
            <label>
              <input
                type="radio"
                name="themePreference" // Same name for both
                value="light"
                checked={settingsData.themePreference === 'light'}
                onChange={handleChange}
                style={{ marginRight: '5px' }}
              />
              Light Mode
            </label>
            
            <label>
              <input
                type="radio"
                name="themePreference" // Same name for both
                value="dark"
                checked={settingsData.themePreference === 'dark'}
                onChange={handleChange}
                style={{ marginRight: '5px' }}
              />
              Dark Mode
            </label>

          </div>
        </fieldset>

        {/* Submission Button */}
        <button 
          type="submit"
          style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
        >
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default SettingsEditor;