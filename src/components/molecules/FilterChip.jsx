import PropTypes from 'prop-types';
import { Pressable, StyleSheet } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';

export default function FilterChip({ label, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected ? styles.selected : styles.unselected]}>
      <AppText variant="caption" color={Colors.white}>
        {label}
      </AppText>
    </Pressable>
  );
}

FilterChip.propTypes = {
  label: PropTypes.string.isRequired,
  selected: PropTypes.bool,
  onPress: PropTypes.func.isRequired,
};

FilterChip.defaultProps = {
  selected: false,
};

const styles = StyleSheet.create({
  chip: {
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    borderWidth: 1,
  },
  selected: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  unselected: { backgroundColor: Colors.surfaceLight, borderColor: Colors.border },
});
