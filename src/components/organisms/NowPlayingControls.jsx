import Slider from '@react-native-community/slider';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';
import IconButton from '../atoms/IconButton';

export default function NowPlayingControls({ progress, isPlaying, onSeek, onPlayPause, onPrev, onNext, onShuffle, onRepeat }) {
  return (
    <View>
      <Slider
        minimumValue={0}
        maximumValue={1}
        value={progress}
        minimumTrackTintColor={Colors.accent}
        maximumTrackTintColor={Colors.border}
        thumbTintColor={Colors.white}
        onSlidingComplete={onSeek}
      />
      <View style={styles.timeRow}>
        <AppText variant="caption" color={Colors.textMuted}>{Math.round(progress * 100)}%</AppText>
        <AppText variant="caption" color={Colors.textMuted}>100%</AppText>
      </View>
      <View style={styles.mainRow}>
        <IconButton name="shuffle" onPress={onShuffle} />
        <IconButton name="play-skip-back" onPress={onPrev} />
        <IconButton name={isPlaying ? 'pause-circle' : 'play-circle'} size={52} color={Colors.accent} onPress={onPlayPause} />
        <IconButton name="play-skip-forward" onPress={onNext} />
        <IconButton name="repeat" onPress={onRepeat} />
      </View>
      <View style={styles.secondaryRow}>
        <IconButton name="heart-outline" onPress={() => {}} />
        <IconButton name="add-circle-outline" onPress={() => {}} />
        <IconButton name="share-social-outline" onPress={() => {}} />
        <IconButton name="cast-outline" onPress={() => {}} />
      </View>
    </View>
  );
}

NowPlayingControls.propTypes = {
  progress: PropTypes.number,
  isPlaying: PropTypes.bool,
  onSeek: PropTypes.func,
  onPlayPause: PropTypes.func,
  onPrev: PropTypes.func,
  onNext: PropTypes.func,
  onShuffle: PropTypes.func,
  onRepeat: PropTypes.func,
};

NowPlayingControls.defaultProps = {
  progress: 0,
  isPlaying: false,
  onSeek: () => {},
  onPlayPause: () => {},
  onPrev: () => {},
  onNext: () => {},
  onShuffle: () => {},
  onRepeat: () => {},
};

const styles = StyleSheet.create({
  timeRow: { flexDirection: 'row', justifyContent: 'space-between' },
  mainRow: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  secondaryRow: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
});
