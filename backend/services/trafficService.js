// Traffic Service
// Integrates with Google Maps API for traffic data

class TrafficService {
  constructor() {
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY;
  }

  async getTrafficData(location) {
    try {
      // In production, integrate with Google Maps Traffic API
      // For now, return simulated data
      return this.getSimulatedTraffic(location);
    } catch (error) {
      console.error('Traffic API Error:', error.message);
      return this.getSimulatedTraffic(location);
    }
  }

  async getDirections(origin, destination) {
    try {
      if (!this.apiKey) {
        return this.getSimulatedDirections();
      }

      // In production, call Google Maps Directions API
      // const response = await axios.get(`https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&key=${this.apiKey}`);
      
      return this.getSimulatedDirections();
    } catch (error) {
      console.error('Directions API Error:', error.message);
      return this.getSimulatedDirections();
    }
  }

  getSimulatedTraffic(location) {
    const congestionLevel = Math.floor(Math.random() * 60) + 30;
    return {
      location: location || 'Islamabad',
      congestionLevel: congestionLevel,
      averageSpeed: 60 - (congestionLevel * 0.4),
      incidentCount: Math.floor(Math.random() * 5),
      timestamp: new Date()
    };
  }

  getSimulatedDirections() {
    return {
      routes: [
        {
          summary: 'via Murree Road',
          legs: [
            {
              duration: { text: '25 mins', value: 1500 },
              distance: { text: '12 km', value: 12000 },
              steps: []
            }
          ]
        },
        {
          summary: 'via Kashmir Highway',
          legs: [
            {
              duration: { text: '30 mins', value: 1800 },
              distance: { text: '15 km', value: 15000 },
              steps: []
            }
          ]
        }
      ]
    };
  }
}

module.exports = new TrafficService();
