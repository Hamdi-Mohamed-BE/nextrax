import { Ionicons } from '@expo/vector-icons';
import PropTypes from 'prop-types';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';

export default function SearchBar({ value, onChangeText, onSubmit, placeholder, autoFocus }) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color={Colors.textSecondary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={Colors.textMuted}
        style={styles.input}
        autoFocus={autoFocus}
        returnKeyType="search"
      />
      <Pressable onPress={onSubmit}>
        <Ionicons name="mic" size={18} color={Colors.textSecondary} />
      </Pressable>
    </View>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  autoFocus: PropTypes.bool,
};

SearchBar.defaultProps = {
  placeholder: 'Songs, artists, albums...',
  autoFocus: false,
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    minHeight: 44,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    paddingVertical: Spacing.sm,
  },
});
