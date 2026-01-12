// src/utils/storage.ts

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Song, DownloadedSong } from '../types';

const QUEUE_KEY = '@music_player_queue';
const DOWNLOADED_SONGS_KEY = '@music_player_downloads';

export const saveQueue = async (queue: Song[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  } catch (error) {
    console.error('Error saving queue:', error);
  }
};

export const loadQueue = async (): Promise<Song[]> => {
  try {
    const queueData = await AsyncStorage.getItem(QUEUE_KEY);
    return queueData ? JSON.parse(queueData) : [];
  } catch (error) {
    console.error('Error loading queue:', error);
    return [];
  }
};

export const saveDownloadedSongs = async (songs: DownloadedSong[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(DOWNLOADED_SONGS_KEY, JSON.stringify(songs));
  } catch (error) {
    console.error('Error saving downloaded songs:', error);
  }
};

export const loadDownloadedSongs = async (): Promise<DownloadedSong[]> => {
  try {
    const data = await AsyncStorage.getItem(DOWNLOADED_SONGS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading downloaded songs:', error);
    return [];
  }
};

export const clearQueue = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(QUEUE_KEY);
  } catch (error) {
    console.error('Error clearing queue:', error);
  }
};