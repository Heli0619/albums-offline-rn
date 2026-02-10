import axios from 'axios';

const API_URL =
  'https://itunes.apple.com/search?term=jack+johnson&entity=album';

export const fetchAlbums = async () => {
  const response = await axios.get(API_URL);
  return response.data.results;
};
