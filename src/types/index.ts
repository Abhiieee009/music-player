// src/types/index.ts

export interface Song {
  id: string;
  name: string;
  type?: string;
  album: {
    id: string;
    name: string;
    url: string;
  };
  year: string;
  releaseDate: string | null;
  duration: string;
  label: string;
  primaryArtists: string;
  primaryArtistsId: string;
  featuredArtists: string;
  featuredArtistsId: string;
  explicitContent: number;
  playCount: string;
  language: string;
  hasLyrics: string;
  url: string;
  copyright: string;
  image: ImageQuality[];
  downloadUrl: DownloadQuality[];
}

export interface ImageQuality {
  quality: string;
  link: string;
}

export interface DownloadQuality {
  quality: string;
  link: string;
}

export interface SearchResponse {
  status: string;
  data: {
    results: Song[];
    total: number;
    start: number;
  };
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  queue: Song[];
  currentIndex: number;
  position: number;
  duration: number;
  isLoading: boolean;
  shuffle: boolean;
  repeat: 'off' | 'all' | 'one';
}

export interface DownloadedSong {
  songId: string;
  uri: string;
  song: Song;
  downloadedAt: number;
}