import { Ionicons } from '@expo/vector-icons';
import PropTypes from 'prop-types';
import { Pressable, StyleSheet } from 'react-native';
import { Colors } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';

export default function IconButton({ name, size, color, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.hit}>
      <Ionicons name={name} size={size} color={color} />
    </Pressable>
  );
}

IconButton.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.number,
  color: PropTypes.string,
  onPress: PropTypes.func.isRequired,
};

IconButton.defaultProps = {
  size: 20,
  color: Colors.textPrimary,
};

const styles = StyleSheet.create({
  hit: {
    padding: Spacing.xs,
  },
});
