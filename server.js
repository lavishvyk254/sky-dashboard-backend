require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is alive!' });
});

app.get('/api/weather', async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({ error: 'City is required' });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      return res.status(404).json({ error: data.message || 'City not found' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong fetching weather data' });
  }
});

app.get('/api/forecast', async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({ error: 'City is required' });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== '200') {
      return res.status(404).json({ error: data.message || 'City not found' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong fetching forecast data' });
  }
});

app.get('/api/air-quality', async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: 'Latitude and longitude are required' });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${process.env.OPENWEATHER_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong fetching air quality data' });
  }
});

app.get('/api/alerts', (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: 'Latitude and longitude are required' });
  }

  const mockAlerts = [
    {
      sender_name: 'Mock Weather Service',
      event: 'Heavy Rain Warning',
      description: 'Heavy rainfall expected in this area over the next 6 hours. Possible localized flooding.',
      start: Math.floor(Date.now() / 1000),
      end: Math.floor(Date.now() / 1000) + 21600,
    },
  ];

  const hasAlert = Math.random() > 0.5;
  res.json({ alerts: hasAlert ? mockAlerts : [] });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});