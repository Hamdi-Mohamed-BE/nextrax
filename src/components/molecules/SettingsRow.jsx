import PropTypes from 'prop-types';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';
import IconButton from '../atoms/IconButton';

export default function SettingsRow({ label, value, type, onPress, onToggle }) {
  return (
    <Pressable style={styles.row} onPress={onPress} disabled={type === 'toggle'}>
      <AppText variant="body">{label}</AppText>
      <View style={styles.right}>
        {type === 'toggle' ? (
          <Switch
            value={Boolean(value)}
            onValueChange={onToggle}
            trackColor={{ false: Colors.surfaceLight, true: Colors.accent }}
            thumbColor={Colors.white}
          />
        ) : (
          <>
            <AppText variant="caption" color={Colors.textSecondary}>
              {String(value || '')}
            </AppText>
            {type === 'navigate' && <IconButton name="chevron-forward" color={Colors.textSecondary} onPress={onPress} />}
          </>
        )}
      </View>
    </Pressable>
  );
}

SettingsRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  type: PropTypes.oneOf(['toggle', 'navigate', 'info']),
  onPress: PropTypes.func,
  onToggle: PropTypes.func,
};

SettingsRow.defaultProps = {
  value: '',
  type: 'navigate',
  onPress: () => {},
  onToggle: () => {},
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  right: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
});
