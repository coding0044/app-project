import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function SimulationScreen() {
  const [simulation, setSimulation] = useState(null);
  const [outcome, setOutcome] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedIncidentId, setSelectedIncidentId] = useState('demo-incident-1');

  const runSimulation = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/simulation`, {
        incidentId: selectedIncidentId,
      });
      setSimulation(response.data.simulation);
      setOutcome(response.data.outcome);
    } catch (error) {
      console.error('Error running simulation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Response Simulation</Text>
      <Text style={styles.subtitle}>Simulate emergency response scenarios</Text>

      <TouchableOpacity style={styles.simulateButton} onPress={runSimulation}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.simulateButtonText}>Run Simulation</Text>
        )}
      </TouchableOpacity>

      {simulation && (
        <ScrollView style={styles.resultsContainer}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Simulation Scenarios</Text>
            {simulation.scenarios.map((scenario, index) => (
              <View key={index} style={styles.scenarioCard}>
                <Text style={styles.scenarioName}>{scenario.name}</Text>
                <Text style={styles.scenarioDescription}>{scenario.description}</Text>
                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Traffic Congestion:</Text>
                  <Text style={styles.metricValue}>{scenario.trafficCongestion}%</Text>
                </View>
                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Stranded Vehicles:</Text>
                  <Text style={styles.metricValue}>{scenario.strandedVehicles}</Text>
                </View>
                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Casualties:</Text>
                  <Text style={styles.metricValue}>{scenario.casualties}</Text>
                </View>
                {scenario.improvement && (
                  <View style={styles.improvementBox}>
                    <Text style={styles.improvementTitle}>Improvement:</Text>
                    <Text style={styles.improvementText}>
                      Traffic: {scenario.improvement.trafficReduction}
                    </Text>
                    <Text style={styles.improvementText}>
                      Vehicles Rescued: {scenario.improvement.vehiclesRescued}
                    </Text>
                    <Text style={styles.improvementText}>
                      Time Saved: {scenario.improvement.timeSaved}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </View>

          {outcome && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Outcome Evaluation</Text>
              <View style={styles.outcomeCard}>
                <Text style={styles.outcomeSummary}>{outcome.summary}</Text>
                <View style={styles.effectivenessBox}>
                  <Text style={styles.effectivenessLabel}>Effectiveness Score:</Text>
                  <Text style={styles.effectivenessValue}>{outcome.effectivenessScore}/100</Text>
                </View>
                <Text style={styles.recommendationsTitle}>Recommendations:</Text>
                {outcome.recommendations.map((rec, index) => (
                  <Text key={index} style={styles.recommendationText}>
                    • {rec}
                  </Text>
                ))}
              </View>
            </View>
          )}

          {simulation.timeline && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Simulation Timeline</Text>
              {simulation.timeline.map((event, index) => (
                <View key={index} style={styles.timelineItem}>
                  <Text style={styles.timelineTime}>{event.time}</Text>
                  <Text style={styles.timelineEvent}>{event.event}</Text>
                  <Text
                    style={[
                      styles.timelineStatus,
                      { color: event.status === 'Completed' ? '#1dd1a1' : '#feca57' },
                    ]}
                  >
                    {event.status}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 20,
  },
  simulateButton: {
    backgroundColor: '#e94560',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  simulateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsContainer: {
    flex: 1,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  scenarioCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  scenarioName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 5,
  },
  scenarioDescription: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  metricLabel: {
    fontSize: 13,
    color: '#888',
  },
  metricValue: {
    fontSize: 13,
    color: '#fff',
    fontWeight: 'bold',
  },
  improvementBox: {
    backgroundColor: '#1a1a2e',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  improvementTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1dd1a1',
    marginBottom: 5,
  },
  improvementText: {
    fontSize: 12,
    color: '#fff',
    marginBottom: 3,
  },
  outcomeCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
  },
  outcomeSummary: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 15,
  },
  effectivenessBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  effectivenessLabel: {
    fontSize: 14,
    color: '#888',
  },
  effectivenessValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1dd1a1',
  },
  recommendationsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  recommendationText: {
    fontSize: 13,
    color: '#888',
    marginBottom: 5,
  },
  timelineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#16213e',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  timelineTime: {
    fontSize: 12,
    color: '#e94560',
    fontWeight: 'bold',
    flex: 1,
  },
  timelineEvent: {
    fontSize: 13,
    color: '#fff',
    flex: 2,
  },
  timelineStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'right',
  },
});
