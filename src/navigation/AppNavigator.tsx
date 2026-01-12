// src/navigation/AppNavigator.tsx

import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { PlayerScreen } from '../screens/PlayerScreen';
import { QueueScreen } from '../screens/QueueScreen';
import { MiniPlayer } from '../components/MiniPlayer';
import { useMusicStore } from '../store/musicStore';

const Stack = createNativeStackNavigator();

export const AppNavigator: React.FC = () => {
  const { currentSong } = useMusicStore();

  return (
    <NavigationContainer>
      <View style={{ flex: 1 }}>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#121212',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: '600',
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Music Player' }}
          />
          <Stack.Screen
            name="Player"
            component={PlayerScreen}
            options={{
              headerShown: false,
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="Queue"
            component={QueueScreen}
            options={{
              title: 'Queue',
              presentation: 'modal',
            }}
          />
        </Stack.Navigator>
        
        {currentSong && <MiniPlayer />}
      </View>
    </NavigationContainer>
  );
};