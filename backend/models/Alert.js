const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  incidentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Incident'
  },
  type: {
    type: String,
    enum: ['Emergency', 'Warning', 'Information', 'Resolved'],
    required: true
  },
  message: {
    type: String,
    required: true
  },
  location: String,
  targetAudience: {
    type: String,
    enum: ['Public', 'Emergency Services', 'Specific Zone', 'All']
  },
  deliveryStatus: {
    type: String,
    enum: ['Pending', 'Sent', 'Delivered', 'Failed'],
    default: 'Pending'
  },
  channels: [{
    type: String,
    enum: ['Push Notification', 'SMS', 'Email', 'In-App']
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Alert', alertSchema);
