import PropTypes from 'prop-types';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Spacing } from '../../theme/spacing';
import AppText from '../atoms/AppText';
import SongCard from '../molecules/SongCard';

export default function HorizontalSongList({ title, data, onSeeAll, onItemPress }) {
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
          <SongCard
            title={item.title}
            artist={item.artist}
            thumbnailUri={item.thumbnailUri}
            duration={item.durationLabel}
            onPress={() => onItemPress(item)}
          />
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

HorizontalSongList.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  onSeeAll: PropTypes.func,
  onItemPress: PropTypes.func,
};

HorizontalSongList.defaultProps = {
  onSeeAll: () => {},
  onItemPress: () => {},
};

const styles = StyleSheet.create({
  section: { marginBottom: Spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.md },
});
