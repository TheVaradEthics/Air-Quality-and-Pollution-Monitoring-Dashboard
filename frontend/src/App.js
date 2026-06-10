import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import './App.css'; // Add basic styling here later

function App() {
  const [data, setData] = useState([]);
  const [latestData, setLatestData] = useState(null);

  useEffect(() => {
    // Fetch data every 3 seconds to create a live dashboard
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/data');
        setData(response.data);
        if (response.data.length > 0) {
          setLatestData(response.data[response.data.length - 1]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>IoT Air Quality & Pollution Dashboard</h1>

      {/* Alert Generation [cite: 134] */}
      {latestData && latestData.alert ? (
        <div style={{ background: '#ffcccc', padding: '15px', borderRadius: '5px', display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <AlertTriangle color="red" style={{ marginRight: '10px' }} />
          <strong>Warning! Air Quality Alert: Pollution Level High! Category: {latestData.category}</strong>
        </div>
      ) : (
        <div style={{ background: '#ccffcc', padding: '15px', borderRadius: '5px', display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <CheckCircle color="green" style={{ marginRight: '10px' }} />
          <strong>Air Quality is {latestData ? latestData.category : "Loading..."}</strong>
        </div>
      )}

      {/* Sensor Explanation & Output [cite: 19, 115] */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={cardStyle}>
          <h3>PM/Gas Level (AQI)</h3>
          <p style={{ fontSize: '24px' }}>{latestData ? latestData.gas : "--"}</p>
        </div>
        <div style={cardStyle}>
          <h3>Temperature</h3>
          <p style={{ fontSize: '24px' }}>{latestData ? `${latestData.temperature}°C` : "--"}</p>
        </div>
        <div style={cardStyle}>
          <h3>Humidity</h3>
          <p style={{ fontSize: '24px' }}>{latestData ? `${latestData.humidity}%` : "--"}</p>
        </div>
      </div>

      {/* Dashboard charts [cite: 119] */}
      <h2>Live Pollution Trends</h2>
      <div style={{ width: '100%', height: 400, background: '#f9f9f9', padding: '10px', borderRadius: '8px' }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" hide />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="gas" stroke="#ff7300" name="Air Quality (Gas)" strokeWidth={2} />
            <Line type="monotone" dataKey="temperature" stroke="#387908" name="Temperature (°C)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const cardStyle = {
  flex: 1,
  padding: '20px',
  background: '#e0e0e0',
  borderRadius: '8px',
  textAlign: 'center',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

export default App;