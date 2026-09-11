import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { OnboardingScreen } from '../screens/OnboardingScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { StoryDetailScreen } from '../screens/StoryDetailScreen';
import { StoryReaderScreen } from '../screens/StoryReaderScreen';
import { CompleteScreen } from '../screens/CompleteScreen';
import { AboutPrivacyScreen } from '../screens/AboutPrivacyScreen';
import { useApp } from '../context/AppContext';
import { theme } from '../theme/theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const { age } = useApp();

  return (
    <NavigationContainer>
      <Stack.Navigator
        id="Root"
        initialRouteName={age != null ? 'Home' : 'Onboarding'}
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="StoryDetail"
          component={StoryDetailScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="StoryReader"
          component={StoryReaderScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen name="Complete" component={CompleteScreen} />
        <Stack.Screen
          name="AboutPrivacy"
          component={AboutPrivacyScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
