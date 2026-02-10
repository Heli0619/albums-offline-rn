import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'ALBUM_LIST';

export const saveAlbums = async (albums: any[]) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(albums));
};

export const getAlbums = async () => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};
