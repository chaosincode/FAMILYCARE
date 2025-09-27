// FamilyCare/App.js
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Platform, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Import all your screen components
import HomeScreen from './screens/HomeScreen';
import MedicineScreen from './screens/MedicineScreen';
import OCRScreen from './screens/OCRScreen';
import HealthRecordsScreen from './screens/HealthRecordsScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const COLORS = {
  primary: '#5A8D9F',
  secondary: '#FFC107',
  accent: '#F48E89',
  tabInactive: '#A0A0A0',
  tabActive: '#5A8D9F',
  tabBackground: '#FFFFFF',
  cardBackground: '#FFFFFF',
};

// Custom component for the central '+' button
const CustomPlusButton = ({ children, onPress }) => (
  <TouchableOpacity
    style={{
      top: -30,
      justifyContent: 'center',
      alignItems: 'center',
      ...styles.shadow,
    }}
    onPress={onPress}
  >
    <LinearGradient
      colors={[COLORS.secondary, COLORS.accent]}
      style={{
        width: 70,
        height: 70,
        borderRadius: 35,
      }}
    >
      {children}
    </LinearGradient>
  </TouchableOpacity>
);

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            let iconSize = 25;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Medicine') {
              iconName = focused ? 'medical' : 'medical-outline';
            } else if (route.name === 'Records') {
              iconName = focused ? 'stats-chart' : 'stats-chart-outline';
            } else if (route.name === 'Settings') {
              iconName = focused ? 'settings' : 'settings-outline';
            } else if (route.name === 'Add') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
              iconSize = 35;
            }

            return <Ionicons name={iconName} size={iconSize} color={color} />;
          },
          tabBarActiveTintColor: COLORS.tabActive,
          tabBarInactiveTintColor: COLORS.tabInactive,
          tabBarShowLabel: false,
          headerShown: false,
          tabBarStyle: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: COLORS.tabBackground,
            height: Platform.OS === 'ios' ? 90 : 70,
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
            ...styles.shadow,
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Medicine" component={MedicineScreen} />

        {/* Custom 'Add' button in the center */}
        <Tab.Screen
          name="Add"
          component={OCRScreen}
          options={{
            tabBarButton: (props) => (
              <CustomPlusButton {...props}>
                <Ionicons name="add" size={30} color={COLORS.cardBackground} />
              </CustomPlusButton>
            ),
          }}
        />

        <Tab.Screen name="Records" component={HealthRecordsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#7F5DF0',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
});