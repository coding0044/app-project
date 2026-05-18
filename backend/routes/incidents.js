const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');
const Log = require('../models/Log');
const { signalCollectionAgent, crisisDetectionAgent, situationAnalysisAgent, actionPlanningAgent } = require('../agents');

// Get all incidents
router.get('/', async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get active incidents
router.get('/active', async (req, res) => {
  try {
    const incidents = await Incident.find({ status: 'Active' }).sort({ createdAt: -1 });
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single incident
router.get('/:id', async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }
    res.json(incident);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new incident
router.post('/', async (req, res) => {
  try {
    const io = req.app.get('io');
    
    // Signal Collection Agent
    const signalData = await signalCollectionAgent(req.body);
    
    // Crisis Detection Agent
    const detectionData = await crisisDetectionAgent(signalData);
    
    // Situation Analysis Agent
    const analysisData = await situationAnalysisAgent(detectionData);
    
    // Create incident with AI analysis
    const incident = new Incident({
      ...req.body,
      ...detectionData,
      ...analysisData,
      aiAnalysis: {
        detectedBy: 'AI Agent System',
        reasoning: analysisData.reasoning,
        relatedSignals: signalData.extractedKeywords
      }
    });
    
    await incident.save();
    
    // Action Planning Agent
    const actionPlan = await actionPlanningAgent(incident);
    incident.actionPlan = actionPlan;
    await incident.save();
    
    // Log agent activities
    await Log.create({
      agent: 'Signal Collection',
      action: 'Processed report',
      decision: `Extracted ${signalData.extractedKeywords.length} keywords`,
      inputData: req.body,
      outputData: signalData
    });
    
    await Log.create({
      agent: 'Crisis Detection',
      action: 'Classified incident',
      decision: `Detected ${detectionData.type} with ${detectionData.confidence}% confidence`,
      inputData: signalData,
      outputData: detectionData
    });
    
    // Emit real-time update
    io.emit('new-incident', incident);
    
    res.status(201).json(incident);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update incident
router.put('/:id', async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }
    
    const io = req.app.get('io');
    io.emit('incident-updated', incident);
    
    res.json(incident);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete incident
router.delete('/:id', async (req, res) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }
    
    const io = req.app.get('io');
    io.emit('incident-deleted', incident._id);
    
    res.json({ message: 'Incident deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
