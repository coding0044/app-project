const mongoose = require('mongoose');

const trafficDataSchema = new mongoose.Schema({
  location: String,
  coordinates: {
    lat: Number,
    lng: Number
  },
  congestionLevel: {
    type: Number,
    min: 0,
    max: 100
  },
  averageSpeed: Number,
  incidentCount: Number,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TrafficData', trafficDataSchema);
