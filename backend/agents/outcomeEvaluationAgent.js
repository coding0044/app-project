// Outcome Evaluation Agent
// Evaluates the effectiveness of response actions and shows before/after metrics

async function outcomeEvaluationAgent(incident, simulation) {
  const scenarios = simulation.scenarios || [];
  const baseline = scenarios.find(s => s.name === 'Current Situation') || scenarios[0];
  const improved = scenarios.find(s => s.name === 'AI-Coordinated Response') || scenarios[1];
  
  // Calculate improvements
  const trafficReduction = baseline.trafficCongestion - improved.trafficCongestion;
  const vehiclesRescued = baseline.strandedVehicles - improved.strandedVehicles;
  const casualtiesPrevented = baseline.casualties - improved.casualties;
  
  // Calculate economic impact
  const economicSavings = calculateEconomicSavings(incident.type, trafficReduction, vehiclesRescued);
  
  // Generate before/after comparison
  const beforeAfter = {
    before: {
      trafficCongestion: `${baseline.trafficCongestion}%`,
      strandedVehicles: baseline.strandedVehicles,
      casualties: baseline.casualties,
      economicImpact: baseline.economicImpact,
      responseTime: baseline.responseTime
    },
    after: {
      trafficCongestion: `${improved.trafficCongestion}%`,
      strandedVehicles: improved.strandedVehicles,
      casualties: improved.casualties,
      economicImpact: improved.economicImpact,
      responseTime: improved.responseTime
    },
    improvements: {
      trafficReduction: `${trafficReduction}%`,
      vehiclesRescued: vehiclesRescued,
      casualtiesPrevented: casualtiesPrevented,
      economicSavings: economicSavings,
      timeSaved: improved.improvement?.timeSaved || '20-30 minutes'
    }
  };
  
  // Calculate overall effectiveness score
  const effectivenessScore = calculateEffectivenessScore(beforeAfter);
  
  // Generate recommendations
  const recommendations = generateRecommendations(incident, beforeAfter);
  
  return {
    beforeAfter,
    effectivenessScore,
    recommendations,
    summary: `AI-coordinated response reduced traffic by ${trafficReduction}%, rescued ${vehiclesRescued} vehicles, and prevented ${casualtiesPrevented} casualties. Estimated economic savings: ${economicSavings}.`,
    timestamp: new Date()
  };
}

function calculateEconomicSavings(type, trafficReduction, vehiclesRescued) {
  // Simplified economic calculation (in production, use real economic models)
  const baseRate = 1000; // PKR per minute per vehicle
  const timeSavedMinutes = 30;
  const vehicles = vehiclesRescued + (trafficReduction * 10);
  
  return `PKR ${(baseRate * timeSavedMinutes * vehicles / 1000000).toFixed(2)} million`;
}

function calculateEffectivenessScore(beforeAfter) {
  let score = 0;
  
  // Traffic reduction (max 30 points)
  const trafficReduction = parseInt(beforeAfter.before.trafficCongestion) - parseInt(beforeAfter.after.trafficCongestion);
  score += Math.min(trafficReduction * 0.5, 30);
  
  // Vehicles rescued (max 25 points)
  const vehiclesRescued = beforeAfter.before.strandedVehicles - beforeAfter.after.strandedVehicles;
  score += Math.min(vehiclesRescued * 2, 25);
  
  // Casualties prevented (max 25 points)
  const casualtiesPrevented = beforeAfter.before.casualties - beforeAfter.after.casualties;
  score += Math.min(casualtiesPrevented * 25, 25);
  
  // Economic impact improvement (max 20 points)
  if (beforeAfter.before.economicImpact === 'High' && beforeAfter.after.economicImpact === 'Low') {
    score += 20;
  } else if (beforeAfter.before.economicImpact === 'High' && beforeAfter.after.economicImpact === 'Medium') {
    score += 10;
  }
  
  return Math.min(Math.round(score), 100);
}

function generateRecommendations(incident, beforeAfter) {
  const recommendations = [];
  
  if (beforeAfter.improvements.trafficReduction.includes('%')) {
    const reduction = parseInt(beforeAfter.improvements.trafficReduction);
    if (reduction > 40) {
      recommendations.push('Excellent traffic management - consider as best practice');
    } else if (reduction > 20) {
      recommendations.push('Good traffic management - optimize routing algorithms');
    } else {
      recommendations.push('Review traffic rerouting strategy for better results');
    }
  }
  
  if (beforeAfter.improvements.vehiclesRescued > 30) {
    recommendations.push('High rescue efficiency - maintain current protocols');
  } else if (beforeAfter.improvements.vehiclesRescued > 10) {
    recommendations.push('Moderate rescue efficiency - consider additional resources');
  } else {
    recommendations.push('Low rescue efficiency - immediate protocol review needed');
  }
  
  if (incident.type === 'Flood') {
    recommendations.push('Implement early warning system for flood-prone areas');
    recommendations.push('Coordinate with water management for preventive measures');
  }
  
  if (incident.type === 'Traffic Blockage') {
    recommendations.push('Deploy smart traffic lights for automated congestion control');
  }
  
  return recommendations;
}

module.exports = outcomeEvaluationAgent;
