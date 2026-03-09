import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';

const EDUCATION_LEVELS = ['Trung cấp', 'Cao đẳng', 'Đại học'];
const HOBBIES = ['Đọc báo', 'Đọc sách', 'Đọc coding'];

const PersonalInfo = () => {
  const [name, setName] = useState('');
  const [cmnd, setCmnd] = useState('');
  const [education, setEducation] = useState('Đại học');
  const [hobbies, setHobbies] = useState<string[]>([]);
  const [additionalInfo, setAdditionalInfo] = useState('');

  const toggleHobby = (hobby: string) => {
    setHobbies((prev) =>
      prev.includes(hobby) ? prev.filter((h) => h !== hobby) : [...prev, hobby]
    );
  };

  const handleSubmit = () => {
    // Validate name
    if (name.trim().length < 3) {
      Alert.alert('Lỗi', 'Họ tên không được để trống và phải có ít nhất 3 ký tự.');
      return;
    }
    // Validate CMND
    if (!/^\d{9}$/.test(cmnd)) {
      Alert.alert('Lỗi', 'CMND phải là số và có đúng 9 chữ số.');
      return;
    }
    // Validate hobbies
    if (hobbies.length === 0) {
      Alert.alert('Lỗi', 'Vui lòng chọn ít nhất một sở thích.');
      return;
    }

    const hobbiesText = hobbies.join('- ');
    const additionalText = additionalInfo.trim()
      ? `Thông tin bổ sung:\n${additionalInfo.trim()}`
      : '';
    const separator = '--------------------------------';

    Alert.alert(
      'Thông tin cá nhân',
      `${name}\n${cmnd}\n${education}\n${hobbiesText}\n${separator}\n${additionalText}\n${separator}`,
      [{ text: 'Đóng' }]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Thông tin cá nhân</Text>
      </View>

      {/* Name */}
      <View style={styles.row}>
        <Text style={styles.label}>Họ tên:</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Nhập họ tên"
        />
      </View>

      {/* CMND */}
      <View style={styles.row}>
        <Text style={styles.label}>CMND:</Text>
        <TextInput
          style={styles.input}
          value={cmnd}
          onChangeText={(text) => setCmnd(text.replace(/[^0-9]/g, ''))}
          keyboardType="numeric"
          maxLength={9}
          placeholder="9 chữ số"
        />
      </View>

      {/* Education */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderText}>Bằng cấp</Text>
      </View>
      <View style={styles.radioRow}>
        {EDUCATION_LEVELS.map((level) => (
          <TouchableOpacity
            key={level}
            style={styles.radioOption}
            onPress={() => setEducation(level)}
          >
            <View style={styles.radioCircle}>
              {education === level && <View style={styles.radioFill} />}
            </View>
            <Text style={styles.optionText}>{level}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Hobbies */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderText}>Sở thích</Text>
      </View>
      <View style={styles.radioRow}>
        {HOBBIES.map((hobby) => (
          <TouchableOpacity
            key={hobby}
            style={styles.radioOption}
            onPress={() => toggleHobby(hobby)}
          >
            <View style={styles.checkbox}>
              {hobbies.includes(hobby) && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.optionText}>{hobby}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Additional Info */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderText}>Thông tin bổ sung</Text>
      </View>
      <TextInput
        style={styles.textArea}
        value={additionalInfo}
        onChangeText={setAdditionalInfo}
        multiline
        numberOfLines={4}
        placeholder="Nhập thông tin bổ sung (không bắt buộc)"
        textAlignVertical="top"
      />

      {/* Submit Button */}
      <View style={styles.submitWrapper}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Gửi thông tin</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#00838f',
    padding: 14,
    alignItems: 'center',
  },
  headerText: {
    color: '#ffff00',
    fontSize: 20,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  label: {
    fontSize: 16,
    width: 70,
  },
  input: {
    flex: 1,
    fontSize: 20,
    borderBottomColor: '#29b6f6',
    borderBottomWidth: 2,
    paddingHorizontal: 8,
    paddingBottom: 2,
  },
  sectionHeader: {
    backgroundColor: '#29b6f6',
    paddingVertical: 6,
    alignItems: 'center',
    marginTop: 4,
  },
  sectionHeaderText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  radioRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#29b6f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  radioFill: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#29b6f6',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#29b6f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
    backgroundColor: '#fff',
  },
  checkmark: {
    color: '#29b6f6',
    fontSize: 14,
    fontWeight: 'bold',
    lineHeight: 16,
  },
  optionText: {
    fontSize: 15,
  },
  textArea: {
    margin: 12,
    borderWidth: 1,
    borderColor: '#29b6f6',
    borderRadius: 4,
    padding: 8,
    fontSize: 16,
    minHeight: 80,
  },
  submitWrapper: {
    alignItems: 'center',
    marginVertical: 16,
  },
  submitButton: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 4,
    elevation: 2,
  },
  submitText: {
    fontSize: 16,
    color: '#000',
  },
});

export default PersonalInfo;
