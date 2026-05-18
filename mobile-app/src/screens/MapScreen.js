import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function MapScreen() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState(null);

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = async () => {
    try {
      const response = await axios.get(`${API_URL}/incidents/active`);
      setIncidents(response.data);
    } catch (error) {
      console.error('Error fetching incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMarkerColor = (severity) => {
    switch (severity) {
      case 'Critical': return '#e94560';
      case 'High': return '#ff6b6b';
      case 'Medium': return '#feca57';
      case 'Low': return '#1dd1a1';
      default: return '#888';
    }
  };

  const getRegion = () => ({
    latitude: 33.6844,
    longitude: 73.0479,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#e94560" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={getRegion()}
        provider="google"
      >
        {incidents.map((incident) => (
          incident.coordinates && (
            <React.Fragment key={incident._id}>
              <Marker
                coordinate={{
                  latitude: incident.coordinates.lat,
                  longitude: incident.coordinates.lng,
                }}
                title={incident.type}
                description={incident.location}
                pinColor={getMarkerColor(incident.severity)}
                onPress={() => setSelectedIncident(incident)}
              />
              <Circle
                center={{
                  latitude: incident.coordinates.lat,
                  longitude: incident.coordinates.lng,
                }}
                radius={1000}
                fillColor={getMarkerColor(incident.severity) + '33'}
                strokeColor={getMarkerColor(incident.severity)}
                strokeWidth={2}
              />
            </React.Fragment>
          )
        ))}
      </MapView>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#e94560' }]} />
          <Text style={styles.legendText}>Critical</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#ff6b6b' }]} />
          <Text style={styles.legendText}>High</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#feca57' }]} />
          <Text style={styles.legendText}>Medium</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#1dd1a1' }]} />
          <Text style={styles.legendText}>Low</Text>
        </View>
      </View>

      {selectedIncident && (
        <View style={styles.incidentInfo}>
          <Text style={styles.incidentInfoTitle}>{selectedIncident.type}</Text>
          <Text style={styles.incidentInfoText}>{selectedIncident.location}</Text>
          <Text style={styles.incidentInfoText}>
            Severity: {selectedIncident.severity}
          </Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedIncident(null)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  map: {
    flex: 1,
  },
  legend: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 10,
  },
  legendText: {
    color: '#fff',
    fontSize: 12,
  },
  incidentInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
  },
  incidentInfoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 10,
  },
  incidentInfoText: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
  },
  closeButton: {
    backgroundColor: '#e94560',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
