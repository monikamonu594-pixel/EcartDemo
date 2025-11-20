import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './Src/screens/HomeScreen';
import CartScreen from './Src/screens/CartScreen';
import { CartProvider } from './Src/context/CartContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';


export type RootStackParamList = {
  Home: undefined;
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <SafeAreaProvider>
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
           <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Cart" component={CartScreen} /> 
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
    </SafeAreaProvider>
  );
};

export default App;
