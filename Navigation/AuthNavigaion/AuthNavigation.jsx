// import { View, Text } from 'react-native'
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { NavigationContainer } from '@react-navigation/native';
import LogIn from '../../src/LogIn';
import CreateAcc from '../../src/CreateAcc';
import RequestList from '../../src/RequestList';

const AuthNavigation = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="LogIn"
    >
      <Stack.Screen name="LogIn" component={LogIn} />
      <Stack.Screen name="CreateAcc" component={CreateAcc} />
      <Stack.Screen name="RequestList" component={RequestList} />
    </Stack.Navigator>
  );
};

export default AuthNavigation;
