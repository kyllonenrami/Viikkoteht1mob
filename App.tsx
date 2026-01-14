import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';

function calculateLimits(ageInput: string) {
  const normalized = ageInput.trim();
  const age = Number(normalized);
  if (!Number.isFinite(age) || isNaN(age)) {
    return { lower: 0, upper: 0 };
  }
  const base = 220 - age;
  const lower = Math.round(base * 0.65);
  const upper = Math.round(base * 0.85);
  return { lower, upper };
}

export default function App() {
  const [age, setAge] = useState('');
  const { lower, upper } = calculateLimits(age);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>
      <Text style={{ marginBottom: 10 }}>Enter your age:</Text>

      <TextInput
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
        style={styles.input}
      />

      <View style={styles.results}>
        <Text style={styles.resultText}>Lower limit: {lower} bpm</Text>
        <Text style={styles.resultText}>Upper limit: {upper} bpm</Text>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 20,
    textAlign: 'center',
  },
  results: {
    width: '100%',
  },
  resultText: {
    fontSize: 18,
    marginVertical: 4,
  },
});
