const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  agent: {
    type: String,
    enum: ['Signal Collection', 'Crisis Detection', 'Situation Analysis', 'Action Planning', 'Simulation', 'Outcome Evaluation'],
    required: true
  },
  action: String,
  decision: String,
  reasoning: String,
  inputData: mongoose.Schema.Types.Mixed,
  outputData: mongoose.Schema.Types.Mixed,
  confidence: Number,
  timestamp: {
    type: Date,
    default: Date.now
  },
  incidentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Incident'
  }
});

module.exports = mongoose.model('Log', logSchema);
