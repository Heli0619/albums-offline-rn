import React, { useEffect, useState } from 'react';
import { FlatList, View, Text } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { fetchAlbums } from '../api/itunesApi';
import { saveAlbums, getAlbums } from '../storage/albumStorage';
import AlbumCard from '../components/AlbumCard';

export default function HomeScreen({ navigation }: any) {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const state = await NetInfo.fetch();
    if (state.isConnected) {
      const data = await fetchAlbums();
      setAlbums(data);
      saveAlbums(data);
    } else {
      const offlineData = await getAlbums();
      setAlbums(offlineData);
    }
  };

  return (
    <FlatList
      data={albums}
      keyExtractor={(item: any) => item.collectionId.toString()}
      renderItem={({ item }) => (
        <AlbumCard
          album={item}
          onPress={() => navigation.navigate('Details', { album: item })}
        />
      )}
    />
  );
}
