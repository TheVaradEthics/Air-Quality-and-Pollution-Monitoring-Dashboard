# IoT-Based Air Quality & Pollution Monitoring Dashboard

## 📖 Overview
This project is an industry-oriented IoT system designed to measure air quality parameters (CO₂, CO, PM2.5, temperature, humidity, etc.) in real time, transmit them to a cloud dashboard, and alert users or authorities when pollution exceeds safe limits.

## ⚠️ Problem Statement
This project solves the problem of monitoring air pollution manually. It helps users track air quality in real time and receive alerts when pollution levels become unsafe, aiding in preventive action for public health and smart city initiatives.

## Folder Structure 
IoT-Air-Quality-Pollution-Monitoring-Dashboard/
│
├── backend/                      
│   ├── node_modules/              
│   ├── package.json
│   ├── package-lock.json
│   └── server.js                  
│
├── frontend/                      
│   ├── node_modules/              
│   ├── public/
│   ├── src/
│   │   ├── App.css
│   │   ├── App.js              
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
│
├── python_simulation/        
│   ├── simulator.py      
│   └── requirements.txt           # Python dependencies 
│
├── .gitignore            
└── README.md                    

## 🔌 Components Used
**Hardware Components:**
* Microcontroller: ESP32 (Recommended for built-in Wi-Fi) or Arduino UNO.
* Sensors: 
  * MQ135 Air Quality Sensor (measures CO₂, NH₃, NOₓ).
  * MQ2 Gas Sensor (optional, for smoke/gas detection).
  * DHT11 or DHT22 Temperature & Humidity Sensor.
  * SDS011 / PMS5003 Particle Sensor (optional, for PM2.5 & PM10).
* Output Devices: OLED/LCD display (optional), Buzzer, and LED indicators.

**Software Stack:**
* Backend: Node.js & Express
* Frontend: React.js
* Simulation: Python (Requests, Random, Time)
* Cloud/Analytics (Alternative): ThingSpeak, Blynk, or Node-RED.

## 🏗️ Architecture
The system architecture follows a continuous data pipeline:
**Input:** Air quality value, gas concentration, temperature, humidity, smoke/pollution level.
**Flow:** Sensors → ESP32 → Cloud → Dashboard + Alert → Web/Mobile User.
**Processing:** Sensor reading → AQI level estimation → Threshold comparison → Pollution category classification → Alert logic → Data logging.

## ✨ Features
* **Real-time Monitoring:** Reads and transmits temperature, humidity, and MQ135 sensor values.
* **Pollution Classification:** Automatically classifies air quality as Good, Moderate, Poor, or Hazardous.
* **Dynamic Alerting:** Triggers a buzzer/LED alert or UI notification when threshold limits are crossed.
* **Cloud Dashboard:** Displays live AQI/air quality values, temperature, humidity, and graph setups.
* **Data Logging:** Generates reports stored in CSV format containing timestamp, pollution category, and alert status.

## ⚙️ Setup & Execution
*(Note: This repository contains both actual Arduino/ESP32 code and a Python virtual simulation for environments without physical hardware).*

### 1. Backend Server Setup
```bash
cd backend
npm install
node server.js
```

### 2. React Dashboard Setup
```bash
cd frontend
npm install
npm start
```

### 3. Python Virtual Simulation Setup
```bash
cd python_simulation
pip install -r requirements.txt
python simulator.py
```

## 📊 Dashboard & Sample Output
The cloud dashboard visualizes historical trends and provides live updates.

**Outputs Generated:**
* AQI status & pollution level.
* Temperature/humidity values.
* Dashboard charts & warning alerts.
* CSV/log report.

## 🚀 Future Improvements
This project can be improved further by adding multiple gas sensors, GPS-based pollution mapping, mobile app alerts, AQI calculation using standard formulas, AI-based pollution prediction, solar-powered deployment, and real-time city-level dashboard integration.

## 🎓 Learning Outcomes
This project demonstrates vital industry IoT concepts like sensor data collection, microcontroller processing, cloud dashboard integration, alert generation, and environmental monitoring.