const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Quote API
app.get('/api/quote', async (req, res) => {
  try {
    const response = await axios.get('https://zenquotes.io/api/random');
    const quote = response.data[0];
    res.json({ text: quote.q, author: quote.a });
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch quote data.' });
  }
});

// Weather API
app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || 'London';
    const apiKey = process.env.WEATHER_API_KEY;
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );
    const { temp, humidity, pressure, feels_like } = response.data.main;
    const condition = response.data.weather[0].description;
    const windSpeed = response.data.wind.speed;
    res.json({ city: response.data.name, temp, humidity, pressure, feels_like, condition, windSpeed });
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch weather data.' });
  }
});

// Currency API
app.get('/api/currency', async (req, res) => {
  try {
    const amount = parseFloat(req.query.amount) || 100;
    const response = await axios.get(
      'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json'
    );
    const rates = response.data.inr;
    res.json({
      amount,
      usd: (amount * rates.usd).toFixed(2),
      eur: (amount * rates.eur).toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch currency data.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
