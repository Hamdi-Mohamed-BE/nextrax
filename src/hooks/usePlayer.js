import { usePlayerStore } from '../store/usePlayerStore';

export function usePlayer() {
  const player = usePlayerStore();
  const { state, play, pause, resume, next, prev, seek, setQueue, toggleShuffle, toggleRepeat } = player;

  const onPlayPause = () => {
    if (!state.currentTrack) return;
    if (state.isPlaying) pause();
    else resume();
  };

  return {
    ...player,
    onPlayPause,
    play,
    pause,
    resume,
    next,
    prev,
    seek,
    setQueue,
    toggleShuffle,
    toggleRepeat,
  };
}
