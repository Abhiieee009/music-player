// src/services/api.ts

import axios from 'axios';
import { SearchResponse, Song } from '../types';

const BASE_URL = 'https://saavn.sumit.co';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const searchSongs = async (query: string, page: number = 1): Promise<SearchResponse> => {
  try {
    const response = await api.get(`/api/search/songs`, {
      params: { query, page }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching songs:', error);
    throw error;
  }
};

export const getSongById = async (id: string): Promise<Song> => {
  try {
    const response = await api.get(`/api/songs/${id}`);
    return response.data.data[0];
  } catch (error) {
    console.error('Error fetching song:', error);
    throw error;
  }
};

export const getSongSuggestions = async (id: string): Promise<Song[]> => {
  try {
    const response = await api.get(`/api/songs/${id}/suggestions`);
    return response.data.data.results;
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    throw error;
  }
};

export const getArtistSongs = async (artistId: string): Promise<Song[]> => {
  try {
    const response = await api.get(`/api/artists/${artistId}/songs`);
    return response.data.data.songs;
  } catch (error) {
    console.error('Error fetching artist songs:', error);
    throw error;
  }
};