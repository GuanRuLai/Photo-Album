import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@photo_albums_v2';

// ─── Load all albums ───
export const loadAlbums = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Error loading albums', e);
    return [];
  }
};

// ─── Save a new album (prepend) ───
export const saveAlbum = async (album) => {
  try {
    const albums = await loadAlbums();
    const updated = [album, ...albums];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error saving album', e);
    throw e;
  }
};

// ─── Delete an entire album by id ───
export const deleteAlbum = async (id) => {
  try {
    const albums = await loadAlbums();
    const updated = albums.filter((a) => a.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error deleting album', e);
    throw e;
  }
};

// ─── Update album-level fields (title, category, etc.) ───
export const updateAlbum = async (id, updates) => {
  try {
    const albums = await loadAlbums();
    const updated = albums.map((a) => (a.id === id ? { ...a, ...updates } : a));
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error updating album', e);
    throw e;
  }
};

// ─── Update a single photo inside an album ───
export const updatePhoto = async (albumId, photoId, updates) => {
  try {
    const albums = await loadAlbums();
    const updated = albums.map((a) => {
      if (a.id !== albumId) return a;
      return {
        ...a,
        photos: a.photos.map((p) => (p.id === photoId ? { ...p, ...updates } : p)),
      };
    });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error updating photo', e);
    throw e;
  }
};

// ─── Delete a single photo; remove album if empty ───
export const deletePhoto = async (albumId, photoId) => {
  try {
    const albums = await loadAlbums();
    const updated = albums
      .map((a) => {
        if (a.id !== albumId) return a;
        const remaining = a.photos.filter((p) => p.id !== photoId);
        return {
          ...a,
          photos: remaining,
          coverUri: remaining.length > 0 ? remaining[0].uri : null,
        };
      })
      .filter((a) => a.photos.length > 0);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error deleting photo', e);
    throw e;
  }
};
