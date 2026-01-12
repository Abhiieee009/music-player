// src/services/audioService.ts

import { Audio, AVPlaybackStatus } from 'expo-av';
import { Song } from '../types';

class AudioService {
  private sound: Audio.Sound | null = null;
  private onPlaybackStatusUpdate: ((status: AVPlaybackStatus) => void) | null = null;

  async initialize() {
    try {
      await Audio.setAudioModeAsync({
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
      });
    } catch (error) {
      console.error('Error initializing audio:', error);
    }
  }

  async loadAndPlay(song: Song, position: number = 0) {
    try {
      // Cleanup previous sound
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
      }

      // 🛑 SAFETY CHECK
      if (!song.downloadUrl || song.downloadUrl.length === 0) {
        console.error('Song has no downloadUrl:', song);
        throw new Error('No audio URL available');
      }

      // 🎯 Pick highest quality available
      const sortedUrls = [...song.downloadUrl].sort(
        (a, b) => parseInt(b.quality) - parseInt(a.quality)
      );

// Normalize URL field (handles both `url` and `link`)
const audioUrl =
  sortedUrls[0]?.url ??
  (sortedUrls[0] as any)?.link ??
  null;

      if (!audioUrl) {
        console.error('Resolved audio URL is empty:', sortedUrls);
        throw new Error('No audio URL available');
      }

      console.log('Playing audio URL:', audioUrl);

      const { sound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        {
          shouldPlay: true,
          positionMillis: position * 1000,
        }
      );

      if (this.onPlaybackStatusUpdate) {
        sound.setOnPlaybackStatusUpdate(this.onPlaybackStatusUpdate);
      }

      this.sound = sound;
      return sound;
    } catch (error) {
      console.error('Error loading audio:', error);
      throw error;
    }
  }

  async play() {
    if (this.sound) {
      await this.sound.playAsync();
    }
  }

  async pause() {
    if (this.sound) {
      await this.sound.pauseAsync();
    }
  }

  async seekTo(position: number) {
    if (this.sound) {
      await this.sound.setPositionAsync(position * 1000);
    }
  }

  setPlaybackStatusUpdateCallback(callback: (status: AVPlaybackStatus) => void) {
    this.onPlaybackStatusUpdate = callback;
    if (this.sound) {
      this.sound.setOnPlaybackStatusUpdate(callback);
    }
  }

  async getStatus() {
    return this.sound ? await this.sound.getStatusAsync() : null;
  }

  async unload() {
    if (this.sound) {
      await this.sound.unloadAsync();
      this.sound = null;
    }
  }
}

export const audioService = new AudioService();
