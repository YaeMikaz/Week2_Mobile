import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

const convertToLunarYear = (year: number): string => {
  const canIndex = (year - 4) % 10;
  const chiIndex = (year - 4) % 12;
  return `${CAN[canIndex]} ${CHI[chiIndex]}`;
};

const YearConverter = () => {
  const [year, setYear] = useState('');
  const [lunarYear, setLunarYear] = useState('');
  const [error, setError] = useState('');

  const handleConvert = () => {
    const yearValue = parseInt(year);
    if (isNaN(yearValue) || yearValue < 1900) {
      setError('Please enter a year >= 1900');
      setLunarYear('');
      return;
    }
    setError('');
    setLunarYear(convertToLunarYear(yearValue));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Chuyển đổi năm dương lịch</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.label}>Năm dương lịch:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={year}
            onChangeText={(text) => {
              setYear(text);
              setError('');
              setLunarYear('');
            }}
            placeholder="Nhập năm"
          />
        </View>

        {error !== '' && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        <View style={styles.row}>
          <Text style={styles.label} />
          <View style={styles.buttonWrapper}>
            <Button title="Chuyển đổi" onPress={handleConvert} />
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Năm âm lịch:</Text>
          <View style={styles.resultWrapper}>
            <Text style={styles.resultText}>{lunarYear}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#2e7d32',
    padding: 16,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  body: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    width: 140,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    fontSize: 22,
    borderBottomColor: '#29b6f6',
    borderBottomWidth: 2,
    paddingHorizontal: 8,
    paddingBottom: 4,
  },
  buttonWrapper: {
    flex: 1,
  },
  resultWrapper: {
    flex: 1,
    backgroundColor: '#ffff00',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  resultText: {
    fontSize: 22,
    color: '#000',
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
    marginLeft: 140,
  },
  footer: {
    height: 16,
    backgroundColor: '#2e7d32',
  },
});

export default YearConverter;
