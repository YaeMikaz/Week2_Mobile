import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Button, View, Text, StyleSheet } from 'react-native';
import TemperatureConverter from './screens/ex1_TemperatureConverter';
import YearConverter from './screens/ex2_YearConverter';
import PersonalInfo from './screens/ex3_PersonalInfo';
import Calculator from './screens/ex4_Calculator';
import FlatListScreen from './screens/ex5_FlatListScreen';
import ContactsScreen from './screens/ex6_ContactsScreen';

const Stack = createStackNavigator();

const HomeScreen = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the App!</Text>
      <View style={styles.buttonWrapper}>
        <Button title="Ex1 - Temperature Converter" onPress={() => navigation.navigate('TemperatureConverter')} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Ex2 - Year Converter" onPress={() => navigation.navigate('YearConverter')} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Ex3 - Personal Info" onPress={() => navigation.navigate('PersonalInfo')} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Ex4 - Calculator" onPress={() => navigation.navigate('Calculator')} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Ex5 - FlatList" onPress={() => navigation.navigate('FlatListScreen')} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Ex6 - Contacts" onPress={() => navigation.navigate('ContactsScreen')} />
      </View>
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="TemperatureConverter"
          component={TemperatureConverter}
        />
        <Stack.Screen
          name="YearConverter"
          component={YearConverter}
        />
        <Stack.Screen
          name="PersonalInfo"
          component={PersonalInfo}
        />
        <Stack.Screen
          name="Calculator"
          component={Calculator}
        />
        <Stack.Screen
          name="FlatListScreen"
          component={FlatListScreen}
        />
        <Stack.Screen
          name="ContactsScreen"
          component={ContactsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  buttonWrapper: {
    width: '80%',
    marginVertical: 6,
  },
});
