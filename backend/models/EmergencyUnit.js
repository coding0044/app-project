const mongoose = require('mongoose');

const emergencyUnitSchema = new mongoose.Schema({
  unitId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['Ambulance', 'Fire Truck', 'Rescue Team', 'Police', 'Traffic Control'],
    required: true
  },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  status: {
    type: String,
    enum: ['Available', 'Dispatched', 'On Scene', 'Returning'],
    default: 'Available'
  },
  currentIncident: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Incident'
  },
  assignedZone: String,
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('EmergencyUnit', emergencyUnitSchema);
