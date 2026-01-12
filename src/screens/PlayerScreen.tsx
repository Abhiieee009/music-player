// src/screens/PlayerScreen.tsx

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { useMusicStore } from '../store/musicStore';
import { audioService } from '../services/audioService';
import { AVPlaybackStatus } from 'expo-av';

const { width } = Dimensions.get('window');

export const PlayerScreen: React.FC<any> = ({ navigation }) => {
  const {
    currentSong,
    isPlaying,
    setIsPlaying,
    playNext,
    playPrevious,
    position,
    duration,
    setPosition,
    setDuration,
    shuffle,
    repeat,
    toggleShuffle,
    toggleRepeat,
  } = useMusicStore();

  const [isSeeking, setIsSeeking] = useState(false);
  const [seekPosition, setSeekPosition] = useState(0);

  useEffect(() => {
    audioService.setPlaybackStatusUpdateCallback((status: AVPlaybackStatus) => {
      if (status.isLoaded) {
        if (!isSeeking) {
          setPosition(status.positionMillis / 1000);
        }
        setDuration(status.durationMillis ? status.durationMillis / 1000 : 0);
        
        if (status.didJustFinish) {
          if (repeat === 'one') {
            audioService.seekTo(0);
            audioService.play();
          } else {
            playNext();
          }
        }
      }
    });
  }, [isSeeking, repeat]);

  useEffect(() => {
    if (currentSong && isPlaying) {
      audioService.loadAndPlay(currentSong, 0);
    }
  }, [currentSong?.id]);

  if (!currentSong) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No song playing</Text>
      </View>
    );
  }

  const handlePlayPause = async () => {
    if (isPlaying) {
      await audioService.pause();
      setIsPlaying(false);
    } else {
      await audioService.play();
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    playNext();
  };

  const handlePrevious = () => {
    playPrevious();
  };

  const handleSeekStart = () => {
    setIsSeeking(true);
  };

  const handleSeekComplete = async (value: number) => {
    await audioService.seekTo(value);
    setPosition(value);
    setIsSeeking(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const imageUrl =
  currentSong.image?.find((img: any) => img.quality === '500x500')?.url ||
  currentSong.image?.[currentSong.image.length - 1]?.url;


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-down" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Now Playing</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Queue')}>
          <Ionicons name="list" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.artworkContainer}>
        <Image source={{ uri: imageUrl }} style={styles.artwork} />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {currentSong.name}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {currentSong.primaryArtists}
        </Text>
        <Text style={styles.album} numberOfLines={1}>
          {currentSong.album.name}
        </Text>
      </View>

      <View style={styles.progressContainer}>
        <Slider
          style={styles.slider}
          value={isSeeking ? seekPosition : position}
          minimumValue={0}
          maximumValue={duration || 1}
          minimumTrackTintColor="#1DB954"
          maximumTrackTintColor="#404040"
          thumbTintColor="#fff"
          onSlidingStart={handleSeekStart}
          onValueChange={setSeekPosition}
          onSlidingComplete={handleSeekComplete}
        />
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controlsContainer}>
        <TouchableOpacity onPress={toggleShuffle}>
          <Ionicons
            name="shuffle"
            size={24}
            color={shuffle ? '#1DB954' : '#999'}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={handlePrevious}>
          <Ionicons name="play-skip-back" size={36} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={handlePlayPause} style={styles.playButton}>
          <Ionicons
            name={isPlaying ? 'pause-circle' : 'play-circle'}
            size={72}
            color="#fff"
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext}>
          <Ionicons name="play-skip-forward" size={36} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleRepeat}>
          <Ionicons
            name={repeat === 'one' ? 'repeat-outline' : 'repeat'}
            size={24}
            color={repeat !== 'off' ? '#1DB954' : '#999'}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  artworkContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  artwork: {
    width: width - 80,
    height: width - 80,
    borderRadius: 8,
  },
  infoContainer: {
    paddingHorizontal: 32,
    marginBottom: 24,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  artist: {
    color: '#999',
    fontSize: 16,
    marginBottom: 4,
    textAlign: 'center',
  },
  album: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
  progressContainer: {
    paddingHorizontal: 32,
    marginBottom: 16,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    color: '#999',
    fontSize: 12,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 32,
    marginTop: 16,
  },
  playButton: {
    marginHorizontal: 16,
  },
});