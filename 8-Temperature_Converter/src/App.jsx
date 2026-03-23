import { useState } from 'react';

export default function App() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  const [history, setHistory] = useState([]);

  // Handle Celsius Input
  const handleCelsiusChange = (e) => {
    const value = e.target.value;
    setCelsius(value);
    if (value !== '') {
      const converted = (parseFloat(value) * 9/5 + 32).toFixed(2);
      setFahrenheit(converted);
    } else {
      setFahrenheit('');
    }
  };

  // Handle Fahrenheit Input
  const handleFahrenheitChange = (e) => {
    const value = e.target.value;
    setFahrenheit(value);
    if (value !== '') {
      const converted = ((parseFloat(value) - 32) * 5/9).toFixed(2);
      setCelsius(converted);
    } else {
      setCelsius('');
    }
  };

  // Save to History
  const saveToLog = () => {
    if (celsius !== '' && fahrenheit !== '') {
      const entry = `${celsius}°C = ${fahrenheit}°F`;
      setHistory([entry, ...history]); // Add new conversion to top of list
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', maxWidth: '400px' }}>
      <h1>Temp Converter</h1>

      <div style={{ marginBottom: '20px' }}>
        <label>Celsius: </label>
        <input 
          type="number" 
          value={celsius} 
          onChange={handleCelsiusChange} 
          placeholder="0"
          style={{ padding: '8px', width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>Fahrenheit: </label>
        <input 
          type="number" 
          value={fahrenheit} 
          onChange={handleFahrenheitChange} 
          placeholder="32"
          style={{ padding: '8px', width: '100%' }}
        />
      </div>

      <button onClick={saveToLog} style={{ padding: '10px 20px', cursor: 'pointer', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>
        Save to History Log
      </button>

      <div style={{ marginTop: '30px' }}>
        <h3>History Log</h3>
        <ul style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px' }}>
          {history.length === 0 ? <li>No conversions yet</li> : 
            history.map((item, index) => <li key={index}>{item}</li>)
          }
        </ul>
      </div>
    </div>
  );
}