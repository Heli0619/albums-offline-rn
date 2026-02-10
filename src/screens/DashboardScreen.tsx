import React, { useEffect } from 'react';
import { FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AlbumCard from '../components/AlbumCard';
import Loader from '../components/Loader';
import { loadAlbums } from '../store/albumSlice';

export default function DashboardScreen({ navigation }: any) {
  const dispatch = useDispatch<any>();
  const { data, loading } = useSelector((state: any) => state.albums);

  useEffect(() => {
    dispatch(loadAlbums());
  }, []);

  if (loading) return <Loader />;

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.collectionId.toString()}
      renderItem={({ item }) => (
        <AlbumCard
          album={item}
          onPress={() =>
            navigation.navigate('AlbumDetails', { album: item })
          }
        />
      )}
    />
  );
}
