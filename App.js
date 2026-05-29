import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons'; 

// Import screen lo
import HomeScreen from './pages/HomeScreen';
import HistoryScreen from './pages/HistoryScreen';
import LocationScreen from './pages/LocationScreen'; 

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: "#005640", // Warna ijo gelap khas modul
          headerShown: false, // Biar header bawaan ga dobel
        }}
      >
        {/* Menu 1: Beranda */}
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{
            tabBarLabel: "Beranda",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="home" size={24} color={color} />
            ),
          }} 
        />

        {/* Menu 2: Riwayat */}
        <Tab.Screen 
          name="History" 
          component={HistoryScreen} 
          options={{
            tabBarLabel: "Riwayat",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="history" size={24} color={color} />
            ),
          }} 
        />
        
        {/* Menu 3: Lokasi */}
        <Tab.Screen
          name="Location"
          component={LocationScreen}
          options={{
            tabBarLabel: "Lokasi",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="location-on" size={24} color={color} />
            ),
          }}
        />
        
      </Tab.Navigator>
    </NavigationContainer>
  );
}