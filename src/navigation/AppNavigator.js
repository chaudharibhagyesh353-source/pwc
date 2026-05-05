import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';

import AddReferenceScreen from '../screens/AddReferenceScreen';
import RegisterEventScreen from '../screens/RegisterEventScreen';
import RegistrationSuccessScreen from '../screens/RegistrationSuccessScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen name="AddReference" component={AddReferenceScreen} />
        <Stack.Screen name="RegisterEvent" component={RegisterEventScreen} />
        <Stack.Screen name="RegistrationSuccess" component={RegistrationSuccessScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
