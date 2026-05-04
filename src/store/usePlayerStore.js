import { createContext, useContext, useMemo, useReducer } from 'react';

const initialState = {
  currentTrack: null,
  isPlaying: false,
  queue: [],
  queueIndex: 0,
  shuffle: false,
  repeat: 'off',
  progress: 0,
  duration: 0,
  seekTo: null,
  playerStatus: 'idle',
  playerError: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_QUEUE':
      return {
        ...state,
        queue: action.payload.queue,
        queueIndex: action.payload.startIndex,
        currentTrack: action.payload.queue[action.payload.startIndex] || null,
        progress: 0,
        duration: 0,
        seekTo: null,
        playerStatus: action.payload.queue[action.payload.startIndex] ? 'loading' : 'idle',
        playerError: '',
      };
    case 'PLAY':
      return {
        ...state,
        currentTrack: action.payload,
        isPlaying: true,
        progress: 0,
        duration: 0,
        seekTo: null,
        playerStatus: 'loading',
        playerError: '',
      };
    case 'PAUSE':
      return { ...state, isPlaying: false };
    case 'RESUME':
      return state.currentTrack ? { ...state, isPlaying: true } : state;
    case 'NEXT': {
      if (!state.queue.length) return state;
      const nextIndex = (state.queueIndex + 1) % state.queue.length;
      return {
        ...state,
        queueIndex: nextIndex,
        currentTrack: state.queue[nextIndex],
        isPlaying: true,
        progress: 0,
        duration: 0,
        seekTo: null,
        playerStatus: 'loading',
        playerError: '',
      };
    }
    case 'PREV': {
      if (!state.queue.length) return state;
      const prevIndex = state.queueIndex === 0 ? state.queue.length - 1 : state.queueIndex - 1;
      return {
        ...state,
        queueIndex: prevIndex,
        currentTrack: state.queue[prevIndex],
        isPlaying: true,
        progress: 0,
        duration: 0,
        seekTo: null,
        playerStatus: 'loading',
        playerError: '',
      };
    }
    case 'SEEK': {
      const clamped = Math.max(0, Math.min(1, Number(action.payload) || 0));
      return { ...state, progress: clamped, seekTo: clamped };
    }
    case 'ACK_SEEK':
      return { ...state, seekTo: null };
    case 'SET_PROGRESS': {
      const clamped = Math.max(0, Math.min(1, Number(action.payload) || 0));
      return { ...state, progress: clamped };
    }
    case 'SET_DURATION':
      return { ...state, duration: Math.max(0, Number(action.payload) || 0) };
    case 'SET_PLAYER_STATUS':
      return { ...state, playerStatus: action.payload || 'idle' };
    case 'SET_PLAYER_ERROR':
      return { ...state, playerError: action.payload || '', playerStatus: 'error', isPlaying: false };
    case 'TOGGLE_SHUFFLE':
      return { ...state, shuffle: !state.shuffle };
    case 'TOGGLE_REPEAT': {
      const order = ['off', 'one', 'all'];
      const next = order[(order.indexOf(state.repeat) + 1) % order.length];
      return { ...state, repeat: next };
    }
    default:
      return state;
  }
}

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(
    () => ({
      state,
      play: (track) => dispatch({ type: 'PLAY', payload: track }),
      pause: () => dispatch({ type: 'PAUSE' }),
      resume: () => dispatch({ type: 'RESUME' }),
      next: () => dispatch({ type: 'NEXT' }),
      prev: () => dispatch({ type: 'PREV' }),
      seek: (progress) => dispatch({ type: 'SEEK', payload: progress }),
      ackSeek: () => dispatch({ type: 'ACK_SEEK' }),
      setProgress: (progress) => dispatch({ type: 'SET_PROGRESS', payload: progress }),
      setDuration: (duration) => dispatch({ type: 'SET_DURATION', payload: duration }),
      setPlayerStatus: (status) => dispatch({ type: 'SET_PLAYER_STATUS', payload: status }),
      setPlayerError: (message) => dispatch({ type: 'SET_PLAYER_ERROR', payload: message }),
      setQueue: (tracks, startIndex = 0) =>
        dispatch({ type: 'SET_QUEUE', payload: { queue: tracks, startIndex } }),
      toggleShuffle: () => dispatch({ type: 'TOGGLE_SHUFFLE' }),
      toggleRepeat: () => dispatch({ type: 'TOGGLE_REPEAT' }),
    }),
    [state]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayerStore() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayerStore must be used inside PlayerProvider');
  return context;
}
