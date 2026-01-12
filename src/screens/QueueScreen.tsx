// src/screens/QueueScreen.tsx

import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SongItem } from '../components/SongItem';
import { useMusicStore } from '../store/musicStore';
import { audioService } from '../services/audioService';

export const QueueScreen: React.FC<any> = ({ navigation }) => {
  const {
    queue,
    currentSong,
    currentIndex,
    removeFromQueue,
    setCurrentSong,
    setIsPlaying,
    clearQueue,
  } = useMusicStore();

  const handleSongPress = async (index: number) => {
    const song = queue[index];
    setCurrentSong(song);
    setIsPlaying(true);
    try {
      await audioService.loadAndPlay(song);
    } catch (error) {
      console.error('Error playing song:', error);
    }
  };

  const handleRemove = (index: number) => {
    if (index !== currentIndex) {
      removeFromQueue(index);
    }
  };

  const handleClearQueue = () => {
    clearQueue();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Queue ({queue.length})</Text>
        <TouchableOpacity onPress={handleClearQueue}>
          <Ionicons name="trash-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {queue.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="musical-notes-outline" size={64} color="#666" />
          <Text style={styles.emptyText}>Queue is empty</Text>
        </View>
      ) : (
        <FlatList
          data={queue}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({ item, index }) => (
            <View style={styles.itemContainer}>
              <Text style={styles.indexText}>{index + 1}</Text>
              <View style={styles.songItemWrapper}>
                <SongItem
                  song={item}
                  onPress={() => handleSongPress(index)}
                  isPlaying={currentSong?.id === item.id}
                />
              </View>
              {index !== currentIndex && (
                <TouchableOpacity
                  onPress={() => handleRemove(index)}
                  style={styles.removeButton}
                >
                  <Ionicons name="close-circle" size={24} color="#ff4444" />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
    marginTop: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indexText: {
    color: '#666',
    fontSize: 14,
    width: 30,
    textAlign: 'center',
  },
  songItemWrapper: {
    flex: 1,
  },
  removeButton: {
    padding: 12,
  },
});