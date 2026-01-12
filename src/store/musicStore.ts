// src/store/musicStore.ts

import { create } from 'zustand';
import { Song, PlayerState, DownloadedSong } from '../types';
import { saveQueue, loadQueue, saveDownloadedSongs, loadDownloadedSongs } from '../utils/storage';

interface MusicStore extends PlayerState {
  setCurrentSong: (song: Song) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setQueue: (queue: Song[]) => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (index: number) => void;
  reorderQueue: (fromIndex: number, toIndex: number) => void;
  playNext: () => void;
  playPrevious: () => void;
  setPosition: (position: number) => void;
  setDuration: (duration: number) => void;
  setIsLoading: (isLoading: boolean) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  loadPersistedQueue: () => Promise<void>;
  clearQueue: () => void;
  downloadedSongs: DownloadedSong[];
  addDownloadedSong: (song: DownloadedSong) => void;
  removeDownloadedSong: (songId: string) => void;
  getDownloadedSong: (songId: string) => DownloadedSong | undefined;
  loadDownloadedSongs: () => Promise<void>;
}

export const useMusicStore = create<MusicStore>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  queue: [],
  currentIndex: 0,
  position: 0,
  duration: 0,
  isLoading: false,
  shuffle: false,
  repeat: 'off',
  downloadedSongs: [],

  setCurrentSong: (song: Song) => {
    set({ currentSong: song, currentIndex: get().queue.findIndex(s => s.id === song.id) });
  },

  setIsPlaying: (isPlaying: boolean) => set({ isPlaying }),

  setQueue: async (queue: Song[]) => {
    set({ queue });
    await saveQueue(queue);
  },

  addToQueue: async (song: Song) => {
    const newQueue = [...get().queue, song];
    set({ queue: newQueue });
    await saveQueue(newQueue);
  },

  removeFromQueue: async (index: number) => {
    const newQueue = get().queue.filter((_, i) => i !== index);
    const currentIndex = get().currentIndex;
    
    set({ 
      queue: newQueue,
      currentIndex: index < currentIndex ? currentIndex - 1 : currentIndex
    });
    await saveQueue(newQueue);
  },

  reorderQueue: async (fromIndex: number, toIndex: number) => {
    const newQueue = [...get().queue];
    const [removed] = newQueue.splice(fromIndex, 1);
    newQueue.splice(toIndex, 0, removed);
    
    set({ queue: newQueue });
    await saveQueue(newQueue);
  },

  playNext: () => {
    const { queue, currentIndex, shuffle, repeat } = get();
    
    if (queue.length === 0) return;

    let nextIndex = currentIndex + 1;

    if (shuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (nextIndex >= queue.length) {
      if (repeat === 'all') {
        nextIndex = 0;
      } else {
        return;
      }
    }

    set({ 
      currentSong: queue[nextIndex],
      currentIndex: nextIndex,
      position: 0
    });
  },

  playPrevious: () => {
    const { queue, currentIndex, position } = get();
    
    if (queue.length === 0) return;

    if (position > 3) {
      set({ position: 0 });
      return;
    }

    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
      prevIndex = queue.length - 1;
    }

    set({ 
      currentSong: queue[prevIndex],
      currentIndex: prevIndex,
      position: 0
    });
  },

  setPosition: (position: number) => set({ position }),

  setDuration: (duration: number) => set({ duration }),

  setIsLoading: (isLoading: boolean) => set({ isLoading }),

  toggleShuffle: () => set({ shuffle: !get().shuffle }),

  toggleRepeat: () => {
    const { repeat } = get();
    const nextRepeat = repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off';
    set({ repeat: nextRepeat });
  },

  loadPersistedQueue: async () => {
    const queue = await loadQueue();
    set({ queue });
  },

  clearQueue: async () => {
    set({ queue: [], currentSong: null, currentIndex: 0 });
    await saveQueue([]);
  },

  addDownloadedSong: async (song: DownloadedSong) => {
    const newDownloads = [...get().downloadedSongs, song];
    set({ downloadedSongs: newDownloads });
    await saveDownloadedSongs(newDownloads);
  },

  removeDownloadedSong: async (songId: string) => {
    const newDownloads = get().downloadedSongs.filter(s => s.songId !== songId);
    set({ downloadedSongs: newDownloads });
    await saveDownloadedSongs(newDownloads);
  },

  getDownloadedSong: (songId: string) => {
    return get().downloadedSongs.find(s => s.songId === songId);
  },

  loadDownloadedSongs: async () => {
    const downloads = await loadDownloadedSongs();
    set({ downloadedSongs: downloads });
  },
}));