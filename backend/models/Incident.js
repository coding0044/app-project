const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['Flood', 'Heatwave', 'Accident', 'Fire', 'Traffic Blockage', 'Earthquake', 'Other'],
    required: true
  },
  location: {
    type: String,
    required: true
  },
  coordinates: {
    lat: { type: Number },
    lng: { type: Number }
  },
  severity: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  confidence: {
    type: Number,
    min: 0,
    max: 100,
    default: 50
  },
  status: {
    type: String,
    enum: ['Active', 'Resolved', 'Monitoring'],
    default: 'Active'
  },
  description: String,
  source: {
    type: String,
    enum: ['Social Media', 'Weather API', 'Traffic API', 'Citizen Report', 'System Detected'],
    default: 'Citizen Report'
  },
  reportedBy: String,
  images: [String],
  affectedZones: [String],
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  aiAnalysis: {
    detectedBy: String,
    reasoning: String,
    relatedSignals: [String]
  },
  actionPlan: [{
    action: String,
    priority: String,
    status: String,
    assignedTo: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Incident', incidentSchema);
