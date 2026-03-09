import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const CONTACTS = [
  { id: '1',  name: 'Janique Costa',       avatar: 'https://randomuser.me/api/portraits/women/1.jpg' },
  { id: '2',  name: 'Khaled Børresen',      avatar: 'https://randomuser.me/api/portraits/men/2.jpg' },
  { id: '3',  name: 'Maja Kristensen',      avatar: 'https://randomuser.me/api/portraits/women/3.jpg' },
  { id: '4',  name: 'Latife Çevik',         avatar: 'https://randomuser.me/api/portraits/women/4.jpg' },
  { id: '5',  name: 'Sayenne Leendertse',   avatar: 'https://randomuser.me/api/portraits/women/5.jpg' },
  { id: '6',  name: 'Linda Rogers',         avatar: 'https://randomuser.me/api/portraits/women/6.jpg' },
  { id: '7',  name: 'Niklas Hamalainen',    avatar: 'https://randomuser.me/api/portraits/men/7.jpg' },
  { id: '8',  name: 'Elke Wölk',            avatar: 'https://randomuser.me/api/portraits/women/8.jpg' },
  { id: '9',  name: 'Fridolin Möller',      avatar: 'https://randomuser.me/api/portraits/men/9.jpg' },
  { id: '10', name: 'Amelia Thompson',      avatar: 'https://randomuser.me/api/portraits/women/10.jpg' },
  { id: '11', name: 'Carlos Mendes',        avatar: 'https://randomuser.me/api/portraits/men/11.jpg' },
  { id: '12', name: 'Sara Lindqvist',       avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
  { id: '13', name: 'James Nguyen',         avatar: 'https://randomuser.me/api/portraits/men/13.jpg' },
  { id: '14', name: 'Fatima Al-Rashid',     avatar: 'https://randomuser.me/api/portraits/women/14.jpg' },
  { id: '15', name: 'Luca Bianchi',         avatar: 'https://randomuser.me/api/portraits/men/15.jpg' },
];

type Contact = { id: string; name: string; avatar: string };

const ContactsScreen = () => {
  const [query, setQuery] = useState('');

  const filtered = query.trim() === ''
    ? CONTACTS
    : CONTACTS.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
      );

  const renderItem = ({ item }: { item: Contact }) => (
    <View style={styles.item}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <Text style={styles.name}>{item.name}</Text>
    </View>
  );

  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchWrapper}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="#aaa"
          value={query}
          onChangeText={setQuery}
          clearButtonMode="while-editing"
        />
      </View>

      {/* Contact list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={renderSeparator}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.emptyText}>No contacts found</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  searchInput: {
    height: 42,
    backgroundColor: '#f0f0f0',
    borderRadius: 21,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#000',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 14,
    backgroundColor: '#e0e0e0',
  },
  name: {
    fontSize: 17,
    color: '#000',
  },
  separator: {
    height: 0.8,
    backgroundColor: '#e0e0e0',
    marginLeft: 82,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#999',
  },
});

export default ContactsScreen;
