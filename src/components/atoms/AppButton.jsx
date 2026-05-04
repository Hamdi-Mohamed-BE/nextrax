import PropTypes from 'prop-types';
import { Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from './AppText';

const variants = {
  primary: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  secondary: { backgroundColor: Colors.surfaceLight, borderColor: Colors.border },
  ghost: { backgroundColor: 'transparent', borderColor: 'transparent' },
};

export default function AppButton({ label, onPress, variant, fullWidth, disabled }) {
  const textColor = variant === 'ghost' ? Colors.accent : Colors.white;
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variants[variant],
        fullWidth && styles.full,
        pressed && variant === 'primary' && { backgroundColor: Colors.accentDark },
        disabled && styles.disabled,
      ]}
    >
      <View>
        <AppText variant="body" color={textColor} style={styles.label}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

AppButton.propTypes = {
  label: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
};

AppButton.defaultProps = {
  variant: 'primary',
  fullWidth: false,
  disabled: false,
};

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.pill,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  full: { width: '100%' },
  disabled: { opacity: 0.5 },
  label: { fontWeight: '700' },
});
