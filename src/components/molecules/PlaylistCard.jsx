import PropTypes from 'prop-types';
import { Image, Pressable, StyleSheet } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';

export default function PlaylistCard({ name, songCount, coverUri, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: coverUri }} style={styles.cover} />
      <AppText variant="body" style={styles.name} numberOfLines={1}>
        {name}
      </AppText>
      <AppText variant="caption" color={Colors.textSecondary}>
        {songCount} songs
      </AppText>
    </Pressable>
  );
}

PlaylistCard.propTypes = {
  name: PropTypes.string.isRequired,
  songCount: PropTypes.number.isRequired,
  coverUri: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  card: { width: 145, marginRight: Spacing.md },
  cover: {
    width: 145,
    height: 145,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.sm,
  },
  name: { fontWeight: '600' },
});
