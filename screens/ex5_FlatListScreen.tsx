import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const DATA = ['Tèo', 'Tý', 'Bin', 'Bo', 'Nam', 'Lan', 'Hoa', 'Minh', 'Khoa', 'Linh'];

const FlatListScreen = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedValue, setSelectedValue] = useState<string | null>(null);

  const handleSelect = (item: string, index: number) => {
    setSelectedIndex(index);
    setSelectedValue(item);
  };

  const renderItem = ({ item, index }: { item: string; index: number }) => {
    const isSelected = selectedIndex === index;
    return (
      <TouchableOpacity
        style={[styles.item, isSelected && styles.selectedItem]}
        onPress={() => handleSelect(item, index)}
      >
        <Text style={[styles.itemText, isSelected && styles.selectedItemText]}>
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header info bar */}
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>
          {selectedIndex !== null
            ? `position :${selectedIndex} ; value =${selectedValue}`
            : 'Select an item'}
        </Text>
      </View>

      <FlatList
        data={DATA}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  infoBar: {
    backgroundColor: '#1565c0',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  infoText: {
    color: '#fff',
    fontSize: 16,
  },
  item: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  selectedItem: {
    backgroundColor: '#81d4fa',
  },
  itemText: {
    fontSize: 20,
    color: '#000',
  },
  selectedItemText: {
    color: '#000',
  },
});

export default FlatListScreen;
