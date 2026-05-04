import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { KEYS, Storage } from '../services/storage';

const initialState = {
  likedSongs: [],
  playlists: [],
  history: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'BOOTSTRAP':
      return { ...state, ...action.payload };
    case 'LIKE_SONG':
      return { ...state, likedSongs: [action.payload, ...state.likedSongs.filter((s) => s.id !== action.payload.id)] };
    case 'UNLIKE_SONG':
      return { ...state, likedSongs: state.likedSongs.filter((s) => s.id !== action.payload) };
    case 'CREATE_PLAYLIST':
      return { ...state, playlists: [action.payload, ...state.playlists] };
    case 'DELETE_PLAYLIST':
      return { ...state, playlists: state.playlists.filter((p) => p.id !== action.payload) };
    case 'ADD_TO_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map((p) =>
          p.id === action.payload.playlistId
            ? { ...p, songs: [action.payload.track, ...p.songs.filter((s) => s.id !== action.payload.track.id)] }
            : p
        ),
      };
    case 'REMOVE_FROM_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map((p) =>
          p.id === action.payload.playlistId
            ? { ...p, songs: p.songs.filter((s) => s.id !== action.payload.trackId) }
            : p
        ),
      };
    case 'ADD_HISTORY':
      return {
        ...state,
        history: [action.payload, ...state.history.filter((s) => s.id !== action.payload.id)].slice(0, 20),
      };
    default:
      return state;
  }
}

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      const likedSongs = (await Storage.get(KEYS.LIKED_SONGS, [])) || [];
      const playlists = (await Storage.get(KEYS.PLAYLISTS, [])) || [];
      const history = (await Storage.get(KEYS.HISTORY, [])) || [];
      dispatch({ type: 'BOOTSTRAP', payload: { likedSongs, playlists, history } });
    })();
  }, []);

  useEffect(() => {
    Storage.set(KEYS.LIKED_SONGS, state.likedSongs);
    Storage.set(KEYS.PLAYLISTS, state.playlists);
    Storage.set(KEYS.HISTORY, state.history);
  }, [state]);

  const value = useMemo(
    () => ({
      state,
      likeSong: (track) => dispatch({ type: 'LIKE_SONG', payload: track }),
      unlikeSong: (trackId) => dispatch({ type: 'UNLIKE_SONG', payload: trackId }),
      createPlaylist: (name) =>
        dispatch({
          type: 'CREATE_PLAYLIST',
          payload: { id: String(Date.now()), name, songs: [], createdAt: Date.now() },
        }),
      deletePlaylist: (playlistId) => dispatch({ type: 'DELETE_PLAYLIST', payload: playlistId }),
      addToPlaylist: (playlistId, track) => dispatch({ type: 'ADD_TO_PLAYLIST', payload: { playlistId, track } }),
      removeFromPlaylist: (playlistId, trackId) =>
        dispatch({ type: 'REMOVE_FROM_PLAYLIST', payload: { playlistId, trackId } }),
      addToHistory: (track) => dispatch({ type: 'ADD_HISTORY', payload: track }),
    }),
    [state]
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibraryStore() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error('useLibraryStore must be used inside LibraryProvider');
  return context;
}
