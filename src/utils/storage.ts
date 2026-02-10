import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'ALBUM_CACHE';

export const saveAlbums = async (albums: any[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
};

export const getAlbums = async () => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};