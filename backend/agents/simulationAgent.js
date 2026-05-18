// Simulation Agent
// Simulates emergency response scenarios and outcomes

async function simulationAgent(incident) {
  const type = incident.type || 'Other';
  const location = incident.location || 'Unknown';
  const actionPlan = incident.actionPlan || [];
  
  const scenarios = [];
  
  // Scenario 1: Current situation (baseline)
  scenarios.push({
    name: 'Current Situation',
    description: 'No intervention - baseline scenario',
    trafficCongestion: type === 'Traffic Blockage' || type === 'Flood' ? 95 : 70,
    strandedVehicles: type === 'Flood' ? 50 : 20,
    responseTime: 'N/A',
    casualties: type === 'Fire' || type === 'Accident' ? Math.floor(Math.random() * 5) + 1 : 0,
    economicImpact: 'High'
  });
  
  // Scenario 2: With AI-coordinated response
  const trafficReduction = type === 'Traffic Blockage' ? 55 : 
                          type === 'Flood' ? 45 : 
                          type === 'Accident' ? 40 : 30;
  
  scenarios.push({
    name: 'AI-Coordinated Response',
    description: 'Full implementation of action plan',
    trafficCongestion: 100 - trafficReduction,
    strandedVehicles: type === 'Flood' ? 5 : 2,
    responseTime: actionPlan.estimatedResponseTime || '15-20 minutes',
    casualties: 0,
    economicImpact: 'Low',
    actionsImplemented: actionPlan.actions?.length || 0,
    improvement: {
      trafficReduction: `${trafficReduction}%`,
      vehiclesRescued: type === 'Flood' ? 45 : 18,
      timeSaved: '20-30 minutes'
    }
  });
  
  // Scenario 3: Partial response
  scenarios.push({
    name: 'Partial Response',
    description: 'Limited intervention without coordination',
    trafficCongestion: 70,
    strandedVehicles: type === 'Flood' ? 25 : 10,
    responseTime: '30-45 minutes',
    casualties: type === 'Fire' || type === 'Accident' ? Math.floor(Math.random() * 3) : 0,
    economicImpact: 'Medium',
    actionsImplemented: Math.floor((actionPlan.actions?.length || 0) / 2),
    improvement: {
      trafficReduction: '25%',
      vehiclesRescued: type === 'Flood' ? 25 : 10,
      timeSaved: '10-15 minutes'
    }
  });
  
  // Generate simulation timeline
  const timeline = [
    {
      time: 'T+0',
      event: 'Incident reported',
      status: 'Completed'
    },
    {
      time: 'T+2min',
      event: 'AI agents analyze situation',
      status: 'Completed'
    },
    {
      time: 'T+5min',
      event: 'Action plan generated',
      status: 'Completed'
    },
    {
      time: 'T+10min',
      event: 'Emergency units dispatched',
      status: 'In Progress'
    },
    {
      time: 'T+20min',
      event: 'Traffic rerouting active',
      status: 'Pending'
    },
    {
      time: 'T+30min',
      event: 'Citizen alerts delivered',
      status: 'Pending'
    },
    {
      time: 'T+45min',
      event: 'Situation resolved',
      status: 'Pending'
    }
  ];
  
  return {
    scenarios,
    selectedScenario: 'AI-Coordinated Response',
    timeline,
    simulationDuration: '45 minutes',
    confidence: 85,
    reasoning: `Simulated ${scenarios.length} scenarios for ${type} incident at ${location}. AI-coordinated response shows ${trafficReduction}% traffic reduction.`,
    timestamp: new Date()
  };
}

module.exports = simulationAgent;
