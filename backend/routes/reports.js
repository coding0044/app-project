const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// Submit crisis report
router.post('/', async (req, res) => {
  try {
    const io = req.app.get('io');
    
    const incident = new Incident({
      ...req.body,
      source: 'Citizen Report',
      status: 'Active',
      createdAt: new Date()
    });
    
    await incident.save();
    
    io.emit('new-report', incident);
    
    res.status(201).json(incident);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get reports by location
router.get('/location/:location', async (req, res) => {
  try {
    const incidents = await Incident.find({
      location: { $regex: req.params.location, $options: 'i' }
    }).sort({ createdAt: -1 });
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
