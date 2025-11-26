import express from 'express';
const router = express.Router();
import axios from 'axios';

const BASE_URL="http://api.weatherapi.com/v1/"
const API_KEY = process.env.WEATHER_API_KEY;

router.get('/current', async (req, res) => {
  const { location } = req.query;

  try {
    const response = await axios.get(`${BASE_URL}/current.json`, {
      params: {
        key: API_KEY,
        q: location,
        aqi:'no',
        lang:'fr',
      }
    });

    res.json(response.data);
  } catch (error) {
    res.send({ message_error: "cant_get_current_weather", full_error: error, status: 500 })
    }
  }
);

router.get('/search', async (req, res) => {
  const { query } = req.query;

  try {
    const response = await axios.get(`${BASE_URL}/search.json`, {
      params: {
        key: API_KEY,
        q: query,
        lang: "fr"
      }
    });

    res.json(response.data);
  } catch (error) {
    res.send({ message_error: "cant_get_current_weather", full_error: error, status: 500 })
    }
  }
);

export default router;
