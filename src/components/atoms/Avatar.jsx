import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import AppText from './AppText';

export default function Avatar({ uri, size, fallbackText }) {
  const initials = fallbackText
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      {uri ? (
        <Image source={{ uri }} style={[styles.image, { borderRadius: size / 2 }]} />
      ) : (
        <AppText variant="caption" color={Colors.textPrimary}>
          {initials}
        </AppText>
      )}
    </View>
  );
}

Avatar.propTypes = {
  uri: PropTypes.string,
  size: PropTypes.number,
  fallbackText: PropTypes.string,
};

Avatar.defaultProps = {
  uri: '',
  size: 40,
  fallbackText: 'NX',
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
