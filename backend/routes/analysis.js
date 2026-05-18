const express = require('express');
const router = express.Router();
const { situationAnalysisAgent, actionPlanningAgent } = require('../agents');
const Incident = require('../models/Incident');
const Log = require('../models/Log');

// Run AI analysis on incident
router.post('/', async (req, res) => {
  try {
    const { incidentId } = req.body;
    
    const incident = await Incident.findById(incidentId);
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }
    
    // Run Situation Analysis
    const analysis = await situationAnalysisAgent(incident);
    
    // Run Action Planning
    const actionPlan = await actionPlanningAgent(incident);
    
    // Update incident
    incident.aiAnalysis = {
      ...incident.aiAnalysis,
      reasoning: analysis.reasoning
    };
    incident.actionPlan = actionPlan;
    incident.riskLevel = analysis.riskLevel;
    incident.affectedZones = analysis.affectedZones;
    await incident.save();
    
    // Log analysis
    await Log.create({
      agent: 'Situation Analysis',
      action: 'Analyzed incident',
      decision: `Risk level: ${analysis.riskLevel}`,
      inputData: incident,
      outputData: analysis
    });
    
    await Log.create({
      agent: 'Action Planning',
      action: 'Generated response plan',
      decision: `Created ${actionPlan.length} actions`,
      inputData: incident,
      outputData: actionPlan
    });
    
    res.json({
      analysis,
      actionPlan,
      incident
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get agent logs
router.get('/logs', async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 }).limit(100);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
