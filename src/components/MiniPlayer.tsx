// src/components/MiniPlayer.tsx

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMusicStore } from '../store/musicStore';
import { useNavigation } from '@react-navigation/native';
import { audioService } from '../services/audioService';

export const MiniPlayer: React.FC = () => {
  const { currentSong, isPlaying, setIsPlaying, playNext } = useMusicStore();
  const navigation = useNavigation();

  if (!currentSong) return null;

  const handlePlayPause = async () => {
    if (isPlaying) {
      await audioService.pause();
      setIsPlaying(false);
    } else {
      await audioService.play();
      setIsPlaying(true);
    }
  };

  const handleNext = async () => {
    playNext();
  };

  const imageUrl =
  currentSong.image?.find(img => img.quality === '150x150')?.url ||
  currentSong.image?.[currentSong.image.length - 1]?.url;


  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={() => navigation.navigate('Player' as never)}
      activeOpacity={0.9}
    >
      <Image 
        source={{ uri: imageUrl }} 
        style={styles.image}
      />
      
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {currentSong.name}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {currentSong.primaryArtists}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={handlePlayPause} style={styles.button}>
          <Ionicons 
            name={isPlaying ? 'pause' : 'play'} 
            size={28} 
            color="#fff" 
          />
        </TouchableOpacity>
        
        <TouchableOpacity onPress={handleNext} style={styles.button}>
          <Ionicons name="play-skip-forward" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#282828',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: '#404040',
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  artist: {
    color: '#999',
    fontSize: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    padding: 8,
  },
});