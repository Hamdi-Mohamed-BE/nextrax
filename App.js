import AppNavigator from './src/navigation/AppNavigator';
import BackgroundYouTubePlayer from './src/components/organisms/BackgroundYouTubePlayer';
import { LibraryProvider } from './src/store/useLibraryStore';
import { PlayerProvider } from './src/store/usePlayerStore';
import { SearchProvider } from './src/store/useSearchStore';

export default function App() {
  return (
    <PlayerProvider>
      <LibraryProvider>
        <SearchProvider>
          <AppNavigator />
          <BackgroundYouTubePlayer />
        </SearchProvider>
      </LibraryProvider>
    </PlayerProvider>
  );
}
