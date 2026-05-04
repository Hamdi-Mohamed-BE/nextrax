import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import PropTypes from 'prop-types';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';

const gradients = [
  [Colors.accent, Colors.accentDark],
  [Colors.surfaceLight, Colors.surface],
  [Colors.surface, Colors.accentDark],
  [Colors.accentDark, Colors.surface],
];

export default function BrowseCategoryGrid({ categories, onPress }) {
  return (
    <FlatList
      data={categories}
      numColumns={2}
      keyExtractor={(item) => item.id}
      columnWrapperStyle={styles.col}
      renderItem={({ item, index }) => (
        <Pressable style={styles.tileWrap} onPress={() => onPress(item)}>
          <LinearGradient colors={gradients[index % gradients.length]} style={styles.tile}>
            <View>
              <AppText variant="body" style={styles.label}>{item.label}</AppText>
            </View>
            <Ionicons name={item.icon || 'musical-notes'} size={20} color={Colors.white} />
          </LinearGradient>
        </Pressable>
      )}
      scrollEnabled={false}
    />
  );
}

BrowseCategoryGrid.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.object).isRequired,
  onPress: PropTypes.func,
};

BrowseCategoryGrid.defaultProps = {
  onPress: () => {},
};

const styles = StyleSheet.create({
  col: { justifyContent: 'space-between' },
  tileWrap: { flex: 1, marginBottom: Spacing.md },
  tile: {
    minHeight: 96,
    borderRadius: Radius.md,
    padding: Spacing.md,
    justifyContent: 'space-between',
    marginHorizontal: Spacing.xs,
  },
  label: { fontWeight: '700' },
});
