import React from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';

export default function AlbumCard({ album, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Image
        source={{ uri: album.artworkUrl100 }}
        style={{ width: 100, height: 100 }}
      />
      <Text>{album.collectionName}</Text>
      <Text>{album.artistName}</Text>
    </TouchableOpacity>
  );
}
