import PropTypes from 'prop-types';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';
import IconButton from '../atoms/IconButton';

export default function MiniPlayer({ track, isPlaying, onPlayPause, onSkip, onOpen }) {
  if (!track) return null;

  return (
    <Pressable style={styles.container} onPress={onOpen}>
      <Image source={{ uri: track.thumbnailUri }} style={styles.thumb} />
      <View style={styles.meta}>
        <AppText variant="body" numberOfLines={1} style={styles.title}>
          {track.title}
        </AppText>
        <AppText variant="caption" color={Colors.textSecondary} numberOfLines={1}>
          {track.artist}
        </AppText>
      </View>
      <View style={styles.controls}>
        <IconButton name={isPlaying ? 'pause' : 'play'} color={Colors.textPrimary} onPress={onPlayPause} />
        <IconButton name="play-skip-forward" color={Colors.textPrimary} onPress={onSkip} />
      </View>
    </Pressable>
  );
}

MiniPlayer.propTypes = {
  track: PropTypes.shape({
    title: PropTypes.string,
    artist: PropTypes.string,
    thumbnailUri: PropTypes.string,
  }),
  isPlaying: PropTypes.bool,
  onPlayPause: PropTypes.func.isRequired,
  onSkip: PropTypes.func.isRequired,
  onOpen: PropTypes.func.isRequired,
};

MiniPlayer.defaultProps = {
  track: null,
  isPlaying: false,
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: Spacing.md,
    right: Spacing.md,
    bottom: 68,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  thumb: { width: 40, height: 40, borderRadius: Radius.sm, backgroundColor: Colors.surfaceLight },
  meta: { flex: 1, marginLeft: Spacing.sm },
  title: { fontWeight: '600' },
  controls: { flexDirection: 'row', alignItems: 'center' },
});
