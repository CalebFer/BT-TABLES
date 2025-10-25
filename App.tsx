import { StatusBar } from 'expo-status-bar';
import { View, Text } from 'react-native';
import { Main } from './components/Main';
import "./global.css"

export default function App() {
  return (
    <View className='flex-1 bg-red-500 items-center justify-center'>
      <StatusBar style="light" />
      <Text className='text-white text-4xl font-bold'>
        BT-TABLAS
      </Text>
      <Main />
    </View>
  );
}