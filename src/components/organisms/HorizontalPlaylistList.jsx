import PropTypes from 'prop-types';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';
import PlaylistCard from '../molecules/PlaylistCard';

export default function HorizontalPlaylistList({ title, data, onSeeAll, onItemPress }) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <AppText variant="h3">{title}</AppText>
        <Pressable onPress={onSeeAll}>
          <AppText variant="caption" color={Colors.accent}>See all</AppText>
        </Pressable>
      </View>
      <FlatList
        horizontal
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaylistCard
            name={item.name}
            songCount={item.songCount || item.songs?.length || 0}
            coverUri={item.coverUri}
            onPress={() => onItemPress(item)}
          />
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

HorizontalPlaylistList.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  onSeeAll: PropTypes.func,
  onItemPress: PropTypes.func,
};

HorizontalPlaylistList.defaultProps = {
  onSeeAll: () => {},
  onItemPress: () => {},
};

const styles = StyleSheet.create({
  section: { marginBottom: Spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.md },
});
