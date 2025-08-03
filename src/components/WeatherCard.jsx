import React from 'react';
import {
  Card, CardContent, Typography, Grid
} from '@mui/material';

const WeatherCard = ({ data, unit }) => {
  const weather = data;

  return (
    <Card sx={{ mt: 3, backgroundColor: '#e3f2fd' }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          📍 {weather.name}, {weather.sys.country}
        </Typography>

        <Typography variant="subtitle1" gutterBottom>
          {weather.weather[0].description.toUpperCase()}
        </Typography>

        <Typography variant="h6">
          🌡 Temp: {weather.main.temp}°{unit === 'metric' ? 'C' : 'F'}
        </Typography>

        <Grid container spacing={2} mt={1}>
          <Grid item xs={6}>
            <Typography>🤒 Feels Like: {weather.main.feels_like}°</Typography>
            <Typography>🔼 Max: {weather.main.temp_max}°</Typography>
            <Typography>🔽 Min: {weather.main.temp_min}°</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography>💧 Humidity: {weather.main.humidity}%</Typography>
            <Typography>💨 Wind: {weather.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</Typography>
            <Typography>📊 Pressure: {weather.main.pressure} hPa</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography>👁️ Visibility: {weather.visibility / 1000} km</Typography>
            <Typography>☁️ Clouds: {weather.clouds.all}%</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography>🌅 Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</Typography>
            <Typography>🌇 Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography>
              🌍 Lat: {weather.coord.lat}, Lon: {weather.coord.lon}
            </Typography>
            <Typography>
              🕒 Timezone: GMT {weather.timezone >= 0 ? '+' : ''}{weather.timezone / 3600}
            </Typography>
            <Typography>
              📅 Updated: {new Date(weather.dt * 1000).toLocaleString()}
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
