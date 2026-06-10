const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory data store for sensor logs
let sensorData = [];

// Helper function to classify Air Quality [cite: 181]
function classifyAQI(gasValue) {
    if (gasValue <= 50) return "Good";
    if (gasValue <= 100) return "Moderate";
    if (gasValue <= 200) return "Poor";
    return "Hazardous";
}

// POST endpoint to receive data from ESP32 or Python Simulator
app.post('/api/data', (req, res) => {
    const { temperature, humidity, gas } = req.body;

    if (temperature === undefined || humidity === undefined || gas === undefined) {
        return res.status(400).json({ error: "Missing sensor data" });
    }

    const aqiCategory = classifyAQI(gas);
    const alertTriggered = gas > 100; // Trigger alert if Moderate or worse

    const newDataPoint = {
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        temperature,
        humidity,
        gas,
        category: aqiCategory,
        alert: alertTriggered
    };

    sensorData.push(newDataPoint);

    // Keep only the last 50 readings to prevent memory overload
    if (sensorData.length > 50) {
        sensorData.shift(); 
    }

    console.log(`[DATA RECEIVED] Temp: ${temperature}°C, Hum: ${humidity}%, Gas: ${gas} (${aqiCategory})`);
    res.status(201).json({ message: "Data logged successfully", data: newDataPoint });
});

// GET endpoint to serve data to the React Dashboard
app.get('/api/data', (req, res) => {
    res.status(200).json(sensorData);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Backend Server running on http://localhost:${PORT}`);
});