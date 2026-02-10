import React from 'react';
import { View, Text, Image } from 'react-native';

export default function AlbumDetailScreen({ route }: any) {
  const { album } = route.params;

  return (
    <View>
      <Image source={{ uri: album.artworkUrl100 }} style={{ width: 200, height: 200 }} />
      <Text>{album.collectionName}</Text>
      <Text>{album.artistName}</Text>
      <Text>{album.releaseDate}</Text>
    </View>
  );
}
