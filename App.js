import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './pages/HomeScreen'; // 
import HistoryScreen from './pages/HistoryScreen';
import DetailScreen from './pages/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Screen utama pas app dibuka */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Scanner Presensi' }} 
        />

        <Stack.Screen 
          name="HistoryTab" 
          component={HistoryScreen} 
          options={{ title: 'Riwayat Presensi' }} 
        />

        <Stack.Screen 
          name="Detail" 
          component={DetailScreen} 
          options={{ title: 'Detail Presensi' }} 
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}