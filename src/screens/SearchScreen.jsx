import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/atoms/AppText';
import Divider from '../components/atoms/Divider';
import SearchBar from '../components/molecules/SearchBar';
import SongListItem from '../components/molecules/SongListItem';
import BrowseCategoryGrid from '../components/organisms/BrowseCategoryGrid';
import { mockCategories } from '../data/mockData';
import { usePlayerStore } from '../store/usePlayerStore';
import { useSearchStore } from '../store/useSearchStore';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';

const trendingSearches = ['Drake', 'Dreamy', 'Happy', 'Sad'];

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { state, search, removeRecentSearch } = useSearchStore();
  const { setQueue, play } = usePlayerStore();

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.safe}>
        <ScrollView contentContainerStyle={styles.container}>
          <AppText variant="h2" style={styles.title}>Search</AppText>
          <SearchBar value={query} onChangeText={setQuery} onSubmit={() => search(query)} autoFocus />

          <View style={styles.block}>
            <AppText variant="h3">Browse all</AppText>
            <BrowseCategoryGrid categories={mockCategories} />
          </View>

          <View style={styles.block}>
            <AppText variant="h3">Recent searches</AppText>
            {!state.recentSearches.length ? (
              <AppText variant="caption" color={Colors.textSecondary}>No recent searches yet.</AppText>
            ) : (
              state.recentSearches.map((item) => (
                <View key={item}>
                  <View style={styles.recentRow}>
                    <AppText variant="body">{item}</AppText>
                    <Pressable onPress={() => removeRecentSearch(item)}>
                      <AppText variant="caption" color={Colors.textSecondary}>X</AppText>
                    </Pressable>
                  </View>
                  <Divider />
                </View>
              ))
            )}
          </View>

          <View style={styles.block}>
            <AppText variant="h3">Trending searches</AppText>
            <View style={styles.chipWrap}>
              {trendingSearches.map((item) => (
                <Pressable key={item} style={styles.chip} onPress={() => { setQuery(item); search(item); }}>
                  <AppText variant="caption">{item}</AppText>
                </Pressable>
              ))}
            </View>
          </View>

          {state.isLoading ? <ActivityIndicator color={Colors.accent} /> : null}
          {state.error ? <AppText variant="caption" color={Colors.textSecondary}>{state.error}</AppText> : null}
          {!state.isLoading && query && !state.results.length ? (
            <AppText variant="body" color={Colors.textSecondary}>No results found. Try another keyword.</AppText>
          ) : (
            state.results.map((track) => (
              <SongListItem
                key={track.id}
                title={track.title}
                artist={track.artist}
                thumbnailUri={track.thumbnailUri}
                duration="--:--"
                onPress={() => {
                  setQueue(state.results, state.results.findIndex((item) => item.id === track.id));
                  play(track);
                  navigation.navigate('NowPlaying');
                }}
              />
            ))
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

SearchScreen.propTypes = {
  navigation: PropTypes.shape({ navigate: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { padding: Spacing.md, paddingBottom: Spacing.xxl + 80 },
  title: { marginBottom: Spacing.md },
  block: { marginTop: Spacing.lg },
  recentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: Spacing.sm },
  chip: {
    backgroundColor: Colors.surfaceLight,
    borderColor: Colors.border,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 999,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
});
