import { Image, Linking, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/atoms/AppButton';
import AppText from '../components/atoms/AppText';
import IconButton from '../components/atoms/IconButton';
import NowPlayingControls from '../components/organisms/NowPlayingControls';
import { useLibraryStore } from '../store/useLibraryStore';
import { usePlayerStore } from '../store/usePlayerStore';
import { Colors } from '../theme/colors';
import { Radius, Spacing } from '../theme/spacing';

export default function NowPlayingScreen({ navigation }) {
  const { state, pause, resume, next, prev, seek, toggleShuffle, toggleRepeat } = usePlayerStore();
  const { likeSong, unlikeSong, state: libraryState } = useLibraryStore();
  const track = state.currentTrack;
  const hasEmbedIdentityError = /YT error code:\s*153/i.test(String(state.playerError || ''));

  const openInYouTube = async () => {
    if (!track?.id) return;
    const appUrl = `vnd.youtube:${track.id}`;
    const webUrl = `https://www.youtube.com/watch?v=${track.id}`;
    const canOpenApp = await Linking.canOpenURL(appUrl);
    await Linking.openURL(canOpenApp ? appUrl : webUrl);
  };

  if (!track) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.empty}>
          <AppText variant="h3">Nothing is playing</AppText>
          <AppText variant="caption" color={Colors.textSecondary}>Pick a song from Home or Search.</AppText>
        </View>
      </SafeAreaView>
    );
  }

  const liked = libraryState.likedSongs.some((item) => item.id === track.id);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <IconButton name="chevron-down" onPress={() => navigation.goBack()} />
          <AppText variant="label" color={Colors.textSecondary}>Playing from: Chill Vibes</AppText>
          <View style={styles.placeholder} />
        </View>

        <Image source={{ uri: track.thumbnailUri }} style={styles.cover} />
        <View style={styles.meta}>
          <View>
            <AppText variant="h2">{track.title}</AppText>
            <AppText variant="body" color={Colors.textSecondary}>{track.artist}</AppText>
            <AppText
              variant="caption"
              color={state.playerError ? Colors.accent : Colors.textMuted}
              style={styles.playerState}
            >
              {state.playerError ? `Player error: ${state.playerError}` : `Player: ${state.playerStatus}`}
            </AppText>
          </View>
          <IconButton
            name={liked ? 'heart' : 'heart-outline'}
            color={Colors.accent}
            onPress={() => (liked ? unlikeSong(track.id) : likeSong(track))}
          />
        </View>

        <NowPlayingControls
          progress={state.progress}
          isPlaying={state.isPlaying}
          onSeek={seek}
          onPlayPause={state.isPlaying ? pause : resume}
          onPrev={prev}
          onNext={next}
          onShuffle={toggleShuffle}
          onRepeat={toggleRepeat}
        />

        {hasEmbedIdentityError ? (
          <View style={styles.fallbackWrap}>
            <AppButton label="Open In YouTube" variant="secondary" fullWidth onPress={openInYouTube} />
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, padding: Spacing.md },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  placeholder: { width: 28 },
  cover: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    marginTop: Spacing.md,
  },
  playerState: { marginTop: Spacing.xs },
  meta: { marginTop: Spacing.lg, marginBottom: Spacing.lg, flexDirection: 'row', justifyContent: 'space-between' },
  fallbackWrap: { marginTop: Spacing.lg },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: Spacing.sm },
});
