// Weather Service
// Integrates with OpenWeather API for weather data

const axios = require('axios');

class WeatherService {
  constructor() {
    this.apiKey = process.env.OPENWEATHER_API_KEY;
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
  }

  async getCurrentWeather(lat, lng) {
    try {
      if (!this.apiKey) {
        // Return simulated data if no API key
        return this.getSimulatedWeather();
      }

      const response = await axios.get(
        `${this.baseUrl}/weather?lat=${lat}&lon=${lng}&appid=${this.apiKey}&units=metric`
      );

      return {
        location: response.data.name,
        temperature: response.data.main.temp,
        humidity: response.data.main.humidity,
        rainfall: response.data.rain?.['1h'] || 0,
        windSpeed: response.data.wind.speed,
        conditions: response.data.weather[0].description,
        alerts: []
      };
    } catch (error) {
      console.error('Weather API Error:', error.message);
      return this.getSimulatedWeather();
    }
  }

  async getWeatherForecast(lat, lng) {
    try {
      if (!this.apiKey) {
        return this.getSimulatedForecast();
      }

      const response = await axios.get(
        `${this.baseUrl}/forecast?lat=${lat}&lon=${lng}&appid=${this.apiKey}&units=metric`
      );

      return response.data.list.slice(0, 8).map(item => ({
        datetime: item.dt * 1000,
        temperature: item.main.temp,
        rainfall: item.rain?.['3h'] || 0,
        conditions: item.weather[0].description
      }));
    } catch (error) {
      console.error('Weather Forecast API Error:', error.message);
      return this.getSimulatedForecast();
    }
  }

  getSimulatedWeather() {
    return {
      location: 'Islamabad',
      temperature: 28 + Math.random() * 10,
      humidity: 60 + Math.random() * 20,
      rainfall: Math.random() * 30,
      windSpeed: Math.random() * 20,
      conditions: ['Clear', 'Cloudy', 'Light Rain', 'Heavy Rain'][Math.floor(Math.random() * 4)],
      alerts: []
    };
  }

  getSimulatedForecast() {
    const forecast = [];
    for (let i = 0; i < 8; i++) {
      forecast.push({
        datetime: Date.now() + i * 3 * 60 * 60 * 1000,
        temperature: 25 + Math.random() * 10,
        rainfall: Math.random() * 20,
        conditions: ['Clear', 'Cloudy', 'Light Rain'][Math.floor(Math.random() * 3)]
      });
    }
    return forecast;
  }
}

module.exports = new WeatherService();
