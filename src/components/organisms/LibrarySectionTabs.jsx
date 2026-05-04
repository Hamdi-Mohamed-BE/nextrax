import PropTypes from 'prop-types';
import { Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';

export default function LibrarySectionTabs({ tabs, activeTab, onTabChange }) {
  return (
    <View style={styles.row}>
      {tabs.map((tab) => {
        const active = tab === activeTab;
        return (
          <Pressable key={tab} style={styles.item} onPress={() => onTabChange(tab)}>
            <AppText variant="caption" color={active ? Colors.textPrimary : Colors.textSecondary}>
              {tab}
            </AppText>
            <View style={[styles.underline, active && styles.activeUnderline]} />
          </Pressable>
        );
      })}
    </View>
  );
}

LibrarySectionTabs.propTypes = {
  tabs: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeTab: PropTypes.string.isRequired,
  onTabChange: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginBottom: Spacing.md },
  item: { marginRight: Spacing.lg, alignItems: 'center' },
  underline: { marginTop: Spacing.xs, height: 2, width: '100%', backgroundColor: 'transparent' },
  activeUnderline: { backgroundColor: Colors.accent },
});
