import time
import random
import requests

# The URL of your local Node.js backend
BACKEND_URL = "http://localhost:5000/api/data"

def simulate_data():
    """
    Generates virtual sensor readings simulating normal air quality, 
    moderate pollution, and hazardous pollution levels[cite: 217, 218, 220].
    """
    print("Starting IoT Air Quality Virtual Simulator...")
    
    while True:
        # Simulate Temperature (20°C to 35°C) and Humidity (30% to 70%)
        temperature = round(random.uniform(20.0, 35.0), 1)
        humidity = round(random.uniform(30.0, 70.0), 1)
        
        # Simulate Gas/AQI value (0 to 250)
        # Occasionally spike the data to simulate smoke/gas leakage [cite: 219]
        if random.random() > 0.85:
            gas_value = random.randint(150, 250) # Hazardous
        else:
            gas_value = random.randint(20, 90)   # Good/Moderate
            
        payload = {
            "temperature": temperature,
            "humidity": humidity,
            "gas": gas_value
        }
        
        try:
            response = requests.post(BACKEND_URL, json=payload)
            if response.status_code == 201:
                print(f"[SUCCESS] Sent -> Temp: {temperature}C | Hum: {humidity}% | Gas: {gas_value}")
            else:
                print(f"[ERROR] Server responded with status: {response.status_code}")
        except requests.exceptions.RequestException as e:
            print(f"[CONNECTION ERROR] Ensure your Node.js server is running! Details: {e}")
            
        # Wait 3 seconds before sending the next reading
        time.sleep(3)

if __name__ == "__main__":
    simulate_data()