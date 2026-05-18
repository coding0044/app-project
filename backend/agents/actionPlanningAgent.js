// Action Planning Agent
// Creates response plans based on crisis type and severity

async function actionPlanningAgent(incident) {
  const type = incident.type || 'Other';
  const severity = incident.severity || 'Medium';
  const location = incident.location || 'Unknown';
  const riskLevel = incident.riskLevel || 'Medium';
  
  const actions = [];
  
  // Base actions for all incidents
  actions.push({
    action: 'Log incident in system',
    priority: 'High',
    status: 'Pending',
    assignedTo: 'System'
  });
  
  // Type-specific actions
  switch (type) {
    case 'Flood':
      actions.push(
        {
          action: 'Dispatch rescue teams to affected area',
          priority: severity === 'Critical' ? 'Critical' : 'High',
          status: 'Pending',
          assignedTo: 'Rescue Services'
        },
        {
          action: 'Block flooded roads and divert traffic',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Traffic Police'
        },
        {
          action: 'Send flood warning alerts to citizens',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Alert System'
        },
        {
          action: 'Coordinate with water management authority',
          priority: 'Medium',
          status: 'Pending',
          assignedTo: 'CDA'
        }
      );
      if (severity === 'Critical') {
        actions.push({
          action: 'Deploy emergency boats and helicopters',
          priority: 'Critical',
          status: 'Pending',
          assignedTo: 'Emergency Services'
        });
      }
      break;
      
    case 'Fire':
      actions.push(
        {
          action: 'Dispatch fire trucks immediately',
          priority: 'Critical',
          status: 'Pending',
          assignedTo: 'Fire Department'
        },
        {
          action: 'Evacuate surrounding buildings',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Rescue Services'
        },
        {
          action: 'Block access to fire zone',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Traffic Police'
        },
        {
          action: 'Send fire alert to nearby residents',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Alert System'
        }
      );
      break;
      
    case 'Accident':
      actions.push(
        {
          action: 'Dispatch ambulance to accident site',
          priority: 'Critical',
          status: 'Pending',
          assignedTo: 'Emergency Services'
        },
        {
          action: 'Send traffic police to manage congestion',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Traffic Police'
        },
        {
          action: 'Clear accident debris',
          priority: 'Medium',
          status: 'Pending',
          assignedTo: 'Maintenance'
        }
      );
      break;
      
    case 'Traffic Blockage':
      actions.push(
        {
          action: 'Identify alternate routes',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Traffic Control Center'
        },
        {
          action: 'Deploy traffic police to manage flow',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Traffic Police'
        },
        {
          action: 'Send traffic alerts to citizens',
          priority: 'Medium',
          status: 'Pending',
          assignedTo: 'Alert System'
        }
      );
      break;
      
    case 'Heatwave':
      actions.push(
        {
          action: 'Set up cooling centers',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'CDA'
        },
        {
          action: 'Issue heat advisory warnings',
          priority: 'High',
          status: 'Pending',
          assignedTo: 'Health Department'
        },
        {
          action: 'Increase water supply to affected areas',
          priority: 'Medium',
          status: 'Pending',
          assignedTo: 'Water Authority'
        }
      );
      break;
      
    default:
      actions.push(
        {
          action: 'Assess situation and deploy appropriate response',
          priority: 'Medium',
          status: 'Pending',
          assignedTo: 'Emergency Services'
        },
        {
          action: 'Monitor situation for escalation',
          priority: 'Medium',
          status: 'Pending',
          assignedTo: 'Control Center'
        }
      );
  }
  
  // Risk-level specific actions
  if (riskLevel === 'Critical') {
    actions.push({
      action: 'Activate emergency operations center',
      priority: 'Critical',
      status: 'Pending',
      assignedTo: 'Government'
    });
  }
  
  // Calculate estimated response time
  const estimatedResponseTime = severity === 'Critical' ? '5-10 minutes' : 
                               severity === 'High' ? '10-20 minutes' : 
                               '20-30 minutes';
  
  return {
    actions,
    totalActions: actions.length,
    estimatedResponseTime,
    priorityDistribution: {
      critical: actions.filter(a => a.priority === 'Critical').length,
      high: actions.filter(a => a.priority === 'High').length,
      medium: actions.filter(a => a.priority === 'Medium').length,
      low: actions.filter(a => a.priority === 'Low').length
    },
    reasoning: `Generated ${actions.length} actions for ${type} incident at ${location} with ${severity} severity`,
    timestamp: new Date()
  };
}

module.exports = actionPlanningAgent;
