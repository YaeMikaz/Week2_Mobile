import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const TemperatureConverter = () => {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const convertToCelsius = () => {
    const fahrenheitValue = parseFloat(fahrenheit);
    if (!isNaN(fahrenheitValue)) {
      const celsiusValue = ((fahrenheitValue - 32) * 5) / 9;
      setCelsius(celsiusValue.toFixed(2));
    } else {
      setCelsius('Invalid Input');
    }
  };

  const convertToFahrenheit = () => {
    const celsiusValue = parseFloat(celsius);
    if (!isNaN(celsiusValue)) {
      const fahrenheitValue = (celsiusValue * 9) / 5 + 32;
      setFahrenheit(fahrenheitValue.toFixed(2));
    } else {
      setFahrenheit('Invalid Input');
    }
  };

  const resetFields = () => {
    setCelsius('');
    setFahrenheit('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Fahrenheit</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={fahrenheit}
        onChangeText={setFahrenheit}
      />
      <Text style={styles.label}>Celsius</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={celsius}
        onChangeText={setCelsius}
      />
      <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
        <Button title={"Convert To \nCelsius"} onPress={convertToCelsius} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title={"Convert To \nFahrenheit"} onPress={convertToFahrenheit} />
        </View>
      </View>
      <View style={styles.clearButton}>
        <Button title="Clear" onPress={resetFields} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  label: {
    fontSize: 20,
    marginBottom: 4,
  },
  input: {
    width: '100%',
    height: 40,
    borderBottomColor: 'blue',
    borderBottomWidth: 2,
    marginBottom: 16,
    paddingHorizontal: 8,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 4,
  },
  clearButton: {
    marginTop: 4,
  },
});

export default TemperatureConverter;