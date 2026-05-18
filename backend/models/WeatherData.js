const mongoose = require('mongoose');

const weatherDataSchema = new mongoose.Schema({
  location: String,
  coordinates: {
    lat: Number,
    lng: Number
  },
  temperature: Number,
  humidity: Number,
  rainfall: Number,
  windSpeed: Number,
  conditions: String,
  alerts: [String],
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('WeatherData', weatherDataSchema);
