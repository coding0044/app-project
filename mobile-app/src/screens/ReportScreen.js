import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function ReportScreen() {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [loading, setLoading] = useState(false);

  const crisisTypes = ['Flood', 'Fire', 'Accident', 'Traffic Blockage', 'Heatwave', 'Other'];

  const submitReport = async () => {
    if (!description || !location || !type) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/incidents`, {
        type,
        location,
        description,
        source: 'Citizen Report',
        status: 'Active',
        severity: 'Medium',
        confidence: 70,
      });

      Alert.alert('Success', 'Crisis reported successfully');
      setDescription('');
      setLocation('');
      setType('');
    } catch (error) {
      Alert.alert('Error', 'Failed to submit report');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Report Crisis</Text>
      <Text style={styles.subtitle}>Submit an emergency report</Text>

      <ScrollView style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Crisis Type</Text>
          <ScrollView horizontal style={styles.typeSelector}>
            {crisisTypes.map((crisisType) => (
              <TouchableOpacity
                key={crisisType}
                style={[
                  styles.typeButton,
                  type === crisisType && styles.typeButtonActive,
                ]}
                onPress={() => setType(crisisType)}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    type === crisisType && styles.typeButtonTextActive,
                  ]}
                >
                  {crisisType}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., G-10 Islamabad"
            placeholderTextColor="#666"
            value={location}
            onChangeText={setLocation}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe the situation (Urdu or English)"
            placeholderTextColor="#666"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={submitReport}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>Submit Report</Text>
          )}
        </TouchableOpacity>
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
  form: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#16213e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  typeSelector: {
    marginBottom: 10,
  },
  typeButton: {
    backgroundColor: '#16213e',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    minWidth: 100,
  },
  typeButtonActive: {
    backgroundColor: '#e94560',
  },
  typeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  typeButtonTextActive: {
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#e94560',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonDisabled: {
    backgroundColor: '#666',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
