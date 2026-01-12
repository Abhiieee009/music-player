// App.tsx

import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppNavigator } from './src/navigation/AppNavigator';
import { useMusicStore } from './src/store/musicStore';
import { audioService } from './src/services/audioService';

export default function App() {
  const { loadPersistedQueue, loadDownloadedSongs } = useMusicStore();

  useEffect(() => {
    const initialize = async () => {
      await audioService.initialize();
      await loadPersistedQueue();
      await loadDownloadedSongs();
    };

    initialize();
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <AppNavigator />
    </>
  );
}