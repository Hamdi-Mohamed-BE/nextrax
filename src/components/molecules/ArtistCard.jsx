import PropTypes from 'prop-types';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';

export default function ArtistCard({ name, imageUri, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: imageUri }} style={styles.avatar} />
      <View style={styles.nameWrap}>
        <AppText variant="caption" color={Colors.textPrimary} numberOfLines={1}>
          {name}
        </AppText>
      </View>
    </Pressable>
  );
}

ArtistCard.propTypes = {
  name: PropTypes.string.isRequired,
  imageUri: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  card: { width: 88, alignItems: 'center', marginRight: Spacing.md },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.surface, marginBottom: Spacing.sm },
  nameWrap: { width: '100%', alignItems: 'center' },
});
