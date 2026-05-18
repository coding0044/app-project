import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function AIDecisionScreen() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`${API_URL}/analysis/logs`);
      setLogs(response.data);
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAgentColor = (agent) => {
    switch (agent) {
      case 'Signal Collection': return '#1dd1a1';
      case 'Crisis Detection': return '#feca57';
      case 'Situation Analysis': return '#ff6b6b';
      case 'Action Planning': return '#e94560';
      case 'Simulation': return '#54a0ff';
      case 'Outcome Evaluation': return '#5f27cd';
      default: return '#888';
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#e94560" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Decision Panel</Text>
      <Text style={styles.subtitle}>Real-time agent reasoning and decisions</Text>

      <ScrollView style={styles.logsContainer}>
        {logs.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No agent logs available</Text>
          </View>
        ) : (
          logs.map((log) => (
            <View key={log._id} style={styles.logCard}>
              <View style={[styles.agentBadge, { backgroundColor: getAgentColor(log.agent) }]}>
                <Text style={styles.agentText}>{log.agent}</Text>
              </View>
              <Text style={styles.logAction}>{log.action}</Text>
              <Text style={styles.logDecision}>{log.decision}</Text>
              {log.reasoning && (
                <Text style={styles.logReasoning}>{log.reasoning}</Text>
              )}
              {log.confidence && (
                <Text style={styles.logConfidence}>Confidence: {log.confidence}%</Text>
              )}
              <Text style={styles.logTime}>
                {new Date(log.timestamp).toLocaleString()}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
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
  logsContainer: {
    flex: 1,
  },
  logCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  agentBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
    marginBottom: 10,
  },
  agentText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  logAction: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  logDecision: {
    fontSize: 14,
    color: '#e94560',
    marginBottom: 8,
  },
  logReasoning: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  logConfidence: {
    fontSize: 12,
    color: '#1dd1a1',
    marginBottom: 5,
  },
  logTime: {
    fontSize: 11,
    color: '#666',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
  },
});
