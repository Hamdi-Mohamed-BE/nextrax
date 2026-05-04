import PropTypes from 'prop-types';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';
import IconButton from '../atoms/IconButton';

export default function SongListItem({ rank, title, artist, thumbnailUri, duration, onPress, onOptionsPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      {!!rank && (
        <AppText variant="body" color={Colors.textMuted} style={styles.rank}>
          {rank}
        </AppText>
      )}
      <Image source={{ uri: thumbnailUri }} style={styles.cover} />
      <View style={styles.middle}>
        <AppText variant="body" style={styles.title} numberOfLines={1}>
          {title}
        </AppText>
        <AppText variant="caption" color={Colors.textSecondary} numberOfLines={1}>
          {artist}
        </AppText>
      </View>
      <AppText variant="caption" color={Colors.textMuted} style={styles.duration}>
        {duration}
      </AppText>
      <IconButton name="ellipsis-vertical" size={16} color={Colors.textSecondary} onPress={onOptionsPress} />
    </Pressable>
  );
}

SongListItem.propTypes = {
  rank: PropTypes.number,
  title: PropTypes.string.isRequired,
  artist: PropTypes.string.isRequired,
  thumbnailUri: PropTypes.string.isRequired,
  duration: PropTypes.string,
  onPress: PropTypes.func.isRequired,
  onOptionsPress: PropTypes.func,
};

SongListItem.defaultProps = {
  rank: undefined,
  duration: '--:--',
  onOptionsPress: () => {},
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.sm },
  rank: { width: 22 },
  cover: { width: 48, height: 48, borderRadius: Radius.sm, backgroundColor: Colors.surface },
  middle: { flex: 1, marginLeft: Spacing.md },
  title: { fontWeight: '600' },
  duration: { marginHorizontal: Spacing.sm },
});
