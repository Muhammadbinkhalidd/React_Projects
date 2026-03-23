import { useState } from 'react';

// --- Sub-Components for each Tab ---

const Profile = () => (
  <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
    <h2>User Profile</h2>
    <p><strong>Name:</strong> John Doe</p>
    <p><strong>Email:</strong> john@example.com</p>
    <p><strong>Member Since:</strong> January 2024</p>
  </div>
);

const Orders = () => (
  <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
    <h2>Your Orders</h2>
    <ul>
      <li>Order #101 - Delivered ($50.00)</li>
      <li>Order #105 - Processing ($120.00)</li>
      <li>Order #110 - Shipped ($30.00)</li>
    </ul>
  </div>
);

const Settings = () => (
  <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
    <h2>Account Settings</h2>
    <label>
      <input type="checkbox" /> Enable Notifications
    </label>
    <br /><br />
    <label>
      Theme: 
      <select>
        <option>Light</option>
        <option>Dark</option>
      </select>
    </label>
  </div>
);

// --- Main Dashboard ---

export default function App() {
  const [activeTab, setActiveTab] = useState('Profile');

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', maxWidth: '600px', margin: '0 auto' }}>
      <h1>User Dashboard</h1>

      {/* Tab Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {['Profile', 'Orders', 'Settings'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              cursor: 'pointer',
              backgroundColor: activeTab === tab ? '#007bff' : '#f0f0f0',
              color: activeTab === tab ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '5px',
              fontWeight: activeTab === tab ? 'bold' : 'normal'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Dynamic Content Area */}
      <div className="tab-content">
        {activeTab === 'Profile' && <Profile />}
        {activeTab === 'Orders' && <Orders />}
        {activeTab === 'Settings' && <Settings />}
      </div>
    </div>
  );
}