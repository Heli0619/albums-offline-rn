import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAlbums } from '../api/itunesApi';
import { saveAlbums, getAlbums } from '../utils/storage';
import { isOnline } from '../utils/network';

export const loadAlbums = createAsyncThunk(
  'albums/loadAlbums',
  async () => {
    const online = await isOnline();

    if (online) {
      const albums = await fetchAlbums();
      await saveAlbums(albums);
      return albums;
    }
    return await getAlbums();
  }
);

const albumSlice = createSlice({
  name: 'albums',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadAlbums.pending, state => {
        state.loading = true;
      })
      .addCase(loadAlbums.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      });
  },
});

export default albumSlice.reducer;
