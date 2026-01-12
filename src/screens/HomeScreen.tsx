// src/screens/HomeScreen.tsx

import React, { useState, useEffect } from 'react';
import { 
  View, 
  FlatList, 
  StyleSheet, 
  ActivityIndicator, 
  Text,
} from 'react-native';
import { SearchBar } from '../components/SearchBar';
import { SongItem } from '../components/SongItem';
import { useMusicStore } from '../store/musicStore';
import { searchSongs, getSongById } from '../services/api';
import { Song } from '../types';
import { audioService } from '../services/audioService';

export const HomeScreen: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('arijit');

  const { 
    currentSong, 
    setCurrentSong, 
    setQueue, 
    addToQueue, 
    setIsPlaying,
    isPlaying 
  } = useMusicStore();

  useEffect(() => {
    loadSongs('arijit', 1);
  }, []);

  const loadSongs = async (query: string, pageNum: number) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const response = await searchSongs(query, pageNum);
      
      if (pageNum === 1) {
        setSongs(response.data.results);
      } else {
        setSongs(prev => [...prev, ...response.data.results]);
      }
      
      setHasMore(response.data.results.length > 0);
      setPage(pageNum);
    } catch (error) {
      console.error('Error loading songs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      setSearchQuery(query);
      setSongs([]);
      loadSongs(query, 1);
    }
  };

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      loadSongs(searchQuery, page + 1);
    }
  };

  const handleSongPress = async (song: Song) => {
    try {
      // Fetch full song details with download URLs
      const fullSong = await getSongById(song.id);
      
      setCurrentSong(fullSong);
      setQueue([fullSong, ...songs.filter(s => s.id !== song.id)]);
      setIsPlaying(true);
      await audioService.loadAndPlay(fullSong);
    } catch (error) {
      console.error('Error playing song:', error);
      setIsPlaying(false);
    }
  };

  const handleAddToQueue = (song: Song) => {
    addToQueue(song);
  };

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#1DB954" />
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No songs found</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SearchBar onSearch={handleSearch} />
      
      <FlatList
        data={songs}
keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <SongItem
            song={item}
            onPress={() => handleSongPress(item)}
            onAddToQueue={() => handleAddToQueue(item)}
            isPlaying={currentSong?.id === item.id && isPlaying}
          />
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
  },
});