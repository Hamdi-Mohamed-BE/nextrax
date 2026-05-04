import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from './AppText';

export default function Badge({ label, color }) {
  return (
    <View style={[styles.badge, { backgroundColor: color || Colors.surfaceLight }]}>
      <AppText variant="caption" color={Colors.white}>
        {label}
      </AppText>
    </View>
  );
}

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  color: PropTypes.string,
};

Badge.defaultProps = {
  color: undefined,
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
});
