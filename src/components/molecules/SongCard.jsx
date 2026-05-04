import PropTypes from 'prop-types';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';

export default function SongCard({ title, artist, thumbnailUri, duration, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: thumbnailUri }} style={styles.cover} />
      <AppText variant="body" style={styles.title} numberOfLines={1}>
        {title}
      </AppText>
      <View style={styles.meta}>
        <AppText variant="caption" color={Colors.textSecondary} numberOfLines={1}>
          {artist}
        </AppText>
        {!!duration && (
          <AppText variant="caption" color={Colors.textMuted}>
            {duration}
          </AppText>
        )}
      </View>
    </Pressable>
  );
}

SongCard.propTypes = {
  title: PropTypes.string.isRequired,
  artist: PropTypes.string.isRequired,
  thumbnailUri: PropTypes.string.isRequired,
  duration: PropTypes.string,
  onPress: PropTypes.func.isRequired,
};

SongCard.defaultProps = {
  duration: '',
};

const styles = StyleSheet.create({
  card: { width: 120, marginRight: Spacing.md },
  cover: {
    width: 120,
    height: 120,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.sm,
  },
  title: { fontWeight: '700', fontSize: 13 },
  meta: { marginTop: Spacing.xs },
});
