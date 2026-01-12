// src/components/SongItem.tsx

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Song } from '../types';

interface SongItemProps {
  song: Song;
  onPress: () => void;
  onAddToQueue?: () => void;
  isPlaying?: boolean;
}

export const SongItem: React.FC<SongItemProps> = ({ 
  song, 
  onPress, 
  onAddToQueue,
  isPlaying = false 
}) => {
const imageUrl =
  song.image?.find(img => img.quality === '150x150')?.url ||
  song.image?.[song.image.length - 1]?.url;
  const durationMinutes = Math.floor(parseInt(song.duration) / 60);
  const durationSeconds = parseInt(song.duration) % 60;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image 
        source={{ uri: imageUrl }} 
        style={styles.image}
      />
      
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {song.name}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {song.primaryArtists}
        </Text>
        <Text style={styles.duration}>
          {durationMinutes}:{durationSeconds.toString().padStart(2, '0')}
        </Text>
      </View>

      {isPlaying && (
        <Ionicons name="play" size={20} color="#1DB954" style={styles.playingIcon} />
      )}

      {onAddToQueue && (
        <TouchableOpacity onPress={onAddToQueue} style={styles.addButton}>
          <Ionicons name="add-circle-outline" size={24} color="#fff" />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  artist: {
    color: '#999',
    fontSize: 14,
    marginBottom: 2,
  },
  duration: {
    color: '#666',
    fontSize: 12,
  },
  playingIcon: {
    marginRight: 8,
  },
  addButton: {
    padding: 8,
  },
});