// Situation Analysis Agent
// Combines weather, traffic, and social signals to analyze the situation

async function situationAnalysisAgent(detectionData) {
  const type = detectionData.type;
  const severity = detectionData.severity;
  const confidence = detectionData.confidence;
  
  // Simulated external data (in production, this would come from APIs)
  const simulatedWeather = {
    rainfall: type === 'Flood' ? Math.random() * 50 + 20 : Math.random() * 10,
    temperature: type === 'Heatwave' ? Math.random() * 10 + 35 : Math.random() * 15 + 20,
    windSpeed: Math.random() * 30,
    conditions: type === 'Flood' ? 'Heavy Rain' : type === 'Heatwave' ? 'Clear' : 'Cloudy'
  };
  
  const simulatedTraffic = {
    congestionLevel: type === 'Traffic Blockage' || type === 'Flood' ? Math.random() * 30 + 70 : Math.random() * 40 + 30,
    averageSpeed: type === 'Traffic Blockage' ? Math.random() * 10 + 5 : Math.random() * 20 + 20,
    incidentCount: Math.floor(Math.random() * 5) + 1
  };
  
  // Determine risk level based on combined factors
  let riskLevel = 'Medium';
  let riskScore = 0;
  
  // Weather contribution
  if (simulatedWeather.rainfall > 30) riskScore += 30;
  if (simulatedWeather.temperature > 35) riskScore += 25;
  
  // Traffic contribution
  if (simulatedTraffic.congestionLevel > 70) riskScore += 25;
  
  // Severity contribution
  if (severity === 'Critical') riskScore += 30;
  else if (severity === 'High') riskScore += 20;
  else if (severity === 'Medium') riskScore += 10;
  
  // Determine risk level
  if (riskScore >= 70) riskLevel = 'Critical';
  else if (riskScore >= 50) riskLevel = 'High';
  else if (riskScore >= 30) riskLevel = 'Medium';
  else riskLevel = 'Low';
  
  // Determine affected zones based on location and type
  const affectedZones = [];
  const location = detectionData.location || 'Unknown';
  
  if (type === 'Flood') {
    affectedZones.push(location);
    if (location.includes('G-')) {
      const sectorNum = location.split('-')[1];
      affectedZones.push(`G-${parseInt(sectorNum) + 1}`, `G-${parseInt(sectorNum) - 1}`);
    }
  } else if (type === 'Traffic Blockage') {
    affectedZones.push(location, 'Surrounding Area');
  } else {
    affectedZones.push(location);
  }
  
  // Generate reasoning
  const reasoning = `Analysis based on: 
- Crisis Type: ${type} (${severity} severity)
- Weather: ${simulatedWeather.conditions}, Rainfall: ${simulatedWeather.rainfall.toFixed(1)}mm
- Traffic: ${simulatedTraffic.congestionLevel.toFixed(0)}% congestion
- Combined Risk Score: ${riskScore}/100
- Conclusion: ${riskLevel} risk level with ${affectedZones.length} affected zones`;
  
  return {
    riskLevel,
    riskScore,
    affectedZones,
    weatherData: simulatedWeather,
    trafficData: simulatedTraffic,
    reasoning,
    timestamp: new Date()
  };
}

module.exports = situationAnalysisAgent;
