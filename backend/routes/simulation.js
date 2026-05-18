const express = require('express');
const router = express.Router();
const { simulationAgent, outcomeEvaluationAgent } = require('../agents');
const Incident = require('../models/Incident');
const Log = require('../models/Log');

// Run simulation
router.post('/', async (req, res) => {
  try {
    const { incidentId } = req.body;
    
    const incident = await Incident.findById(incidentId);
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }
    
    // Run Simulation Agent
    const simulation = await simulationAgent(incident);
    
    // Run Outcome Evaluation
    const outcome = await outcomeEvaluationAgent(incident, simulation);
    
    // Log simulation
    await Log.create({
      agent: 'Simulation',
      action: 'Ran response simulation',
      decision: `Simulated ${simulation.scenarios.length} scenarios`,
      inputData: incident,
      outputData: simulation
    });
    
    await Log.create({
      agent: 'Outcome Evaluation',
      action: 'Evaluated outcomes',
      decision: `Traffic reduced by ${outcome.trafficReduction}%`,
      inputData: simulation,
      outputData: outcome
    });
    
    res.json({
      simulation,
      outcome
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
