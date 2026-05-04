import AsyncStorage from '@react-native-async-storage/async-storage';

export const Storage = {
  async get(key, fallback = null) {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value === null) return fallback;
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  },
  async set(key, value) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  async remove(key) {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },
  async clear() {
    try {
      await AsyncStorage.clear();
      return true;
    } catch {
      return false;
    }
  },
};

export const KEYS = {
  ONBOARDED: 'nextrax_onboarded',
  PROFILE: 'nextrax_profile',
  LIKED_SONGS: 'nextrax_liked_songs',
  PLAYLISTS: 'nextrax_playlists',
  HISTORY: 'nextrax_history',
  RECENT_SEARCHES: 'nextrax_recent_searches',
  SETTINGS: 'nextrax_settings',
};
