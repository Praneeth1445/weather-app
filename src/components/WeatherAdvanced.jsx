import React, { useState } from 'react';
import {
  TextField, Button, Card, CardContent, Typography, CircularProgress
} from '@mui/material';

const WeatherAdvanced = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState('metric');

  const API_KEY = '62f71c85bc4c3ebe3cf671cdf81648cc'; // Replace with your actual OpenWeatherMap API key

  const fetchWeather = async () => {
    if (!city.trim()) return alert("Enter a city name");

    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`
      );
      const data = await res.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        alert(data.message);
        setWeather(null);
      }
    } catch (err) {
      alert("Failed to fetch weather.");
    }
    setLoading(false);
  };

  return (
    <Card style={{ maxWidth: 500, margin: 'auto', marginTop: 30 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          🌤 Advanced Weather Search
        </Typography>
        <TextField
          label="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          fullWidth
        />
        <Button variant="contained" sx={{ mt: 2 }} onClick={fetchWeather}>
          Get Weather
        </Button>

        {loading && <CircularProgress sx={{ mt: 3 }} />}

        {weather && (
          <div style={{ marginTop: 20 }}>
            <Typography variant="h6">
              📍 {weather.name}, {weather.sys.country}
            </Typography>
            <Typography>
              🌡 Temp: {weather.main.temp}°{unit === 'metric' ? 'C' : 'F'}<br />
              🤒 Feels Like: {weather.main.feels_like}°<br />
              🔼 Max: {weather.main.temp_max}°, 🔽 Min: {weather.main.temp_min}°<br />
              💧 Humidity: {weather.main.humidity}%<br />
              💨 Wind: {weather.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}<br />
              📊 Pressure: {weather.main.pressure} hPa<br />
              👁️ Visibility: {weather.visibility / 1000} km<br />
              ☁️ Clouds: {weather.clouds.all}%<br />
              🌅 Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}<br />
              🌇 Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}<br />
            </Typography>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WeatherAdvanced;
