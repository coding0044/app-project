// Crisis Detection Agent
// Uses NLP and classification to detect crisis types and severity

async function crisisDetectionAgent(signalData) {
  const keywords = signalData.extractedKeywords || [];
  const text = signalData.cleanedText || '';
  
  // Count keyword types
  const keywordCounts = {};
  keywords.forEach(k => {
    keywordCounts[k.type] = (keywordCounts[k.type] || 0) + 1;
  });
  
  // Determine crisis type based on keyword frequency
  let detectedType = 'Other';
  let maxCount = 0;
  
  for (const [type, count] of Object.entries(keywordCounts)) {
    if (count > maxCount) {
      maxCount = count;
      detectedType = type.charAt(0).toUpperCase() + type.slice(1);
    }
  }
  
  // Map to standard types
  const typeMapping = {
    'Flood': 'Flood',
    'Fire': 'Fire',
    'Accident': 'Accident',
    'Traffic': 'Traffic Blockage',
    'Heatwave': 'Heatwave'
  };
  
  detectedType = typeMapping[detectedType] || 'Other';
  
  // Calculate confidence based on keyword matches and text analysis
  let confidence = 50;
  if (keywords.length > 0) {
    confidence = Math.min(50 + (keywords.length * 10), 95);
  }
  
  // Determine severity based on keywords
  const severityKeywords = {
    critical: ['emergency', 'critical', 'severe', 'danger', 'life-threatening', 'immediate'],
    high: ['urgent', 'serious', 'major', 'heavy', 'extensive'],
    medium: ['moderate', 'some', 'partial'],
    low: ['minor', 'small', 'limited']
  };
  
  let severity = 'Medium';
  const lowerText = text.toLowerCase();
  
  for (const [level, words] of Object.entries(severityKeywords)) {
    for (const word of words) {
      if (lowerText.includes(word)) {
        severity = level.charAt(0).toUpperCase() + level.slice(1);
        break;
      }
    }
  }
  
  return {
    type: detectedType,
    severity: severity,
    confidence: confidence,
    detectedKeywords: keywords,
    keywordCounts: keywordCounts,
    reasoning: `Detected ${detectedType} based on ${keywords.length} keyword matches with ${confidence}% confidence`,
    timestamp: new Date()
  };
}

module.exports = crisisDetectionAgent;
