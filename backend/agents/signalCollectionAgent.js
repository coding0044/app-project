// Signal Collection Agent
// Collects and processes crisis signals from multiple sources

const urduKeywords = {
  flood: ['pani', 'bhar', 'jal', 'barsaat', 'toofan'],
  fire: ['aag', 'jal', 'dhuan', 'ag'],
  accident: ['hadsa', 'takra', 'durghatna', 'accident'],
  traffic: ['traffic', 'jam', 'ruk', 'block'],
  heatwave: ['garmi', 'tapish', 'loo']
};

const englishKeywords = {
  flood: ['flood', 'water', 'rain', 'overflow', 'inundated'],
  fire: ['fire', 'burning', 'flames', 'smoke', 'blaze'],
  accident: ['accident', 'crash', 'collision', 'incident'],
  traffic: ['traffic', 'jam', 'blocked', 'congestion', 'stuck'],
  heatwave: ['heat', 'hot', 'temperature', 'sun', 'wave']
};

const islamabadLocations = [
  'G-10', 'G-9', 'G-8', 'G-7', 'G-6', 'G-5',
  'F-10', 'F-9', 'F-8', 'F-7', 'F-6', 'F-5',
  'Blue Area', 'Jinnah Avenue', 'Constitution Avenue',
  'Faisal Mosque', 'Murree Road', 'Kashmir Highway',
  'Islamabad Highway', 'Srinagar Highway', '7th Avenue',
  '9th Avenue', 'I-8', 'I-9', 'I-10', 'H-8', 'H-9', 'H-10'
];

async function signalCollectionAgent(input) {
  const text = input.description || input.text || '';
  const lowerText = text.toLowerCase();
  
  // Extract keywords
  const extractedKeywords = [];
  const detectedLanguages = [];
  
  // Check for Urdu keywords
  for (const [type, keywords] of Object.entries(urduKeywords)) {
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        extractedKeywords.push({ keyword, language: 'urdu', type });
        if (!detectedLanguages.includes('urdu')) {
          detectedLanguages.push('urdu');
        }
      }
    }
  }
  
  // Check for English keywords
  for (const [type, keywords] of Object.entries(englishKeywords)) {
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        extractedKeywords.push({ keyword, language: 'english', type });
        if (!detectedLanguages.includes('english')) {
          detectedLanguages.push('english');
        }
      }
    }
  }
  
  // Detect location
  let detectedLocation = input.location || '';
  for (const loc of islamabadLocations) {
    if (lowerText.includes(loc.toLowerCase())) {
      detectedLocation = loc;
      break;
    }
  }
  
  // Clean text
  const cleanedText = text
    .replace(/[^\w\s\u0600-\u06FF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  return {
    originalText: text,
    cleanedText,
    extractedKeywords,
    detectedLanguages,
    detectedLocation,
    source: input.source || 'Citizen Report',
    timestamp: new Date(),
    confidence: extractedKeywords.length > 0 ? 70 : 30
  };
}

module.exports = signalCollectionAgent;
