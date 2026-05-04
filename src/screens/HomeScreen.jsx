import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FilterChip from '../components/molecules/FilterChip';
import HorizontalPlaylistList from '../components/organisms/HorizontalPlaylistList';
import HorizontalSongList from '../components/organisms/HorizontalSongList';
import { mockPlaylists, mockTracks } from '../data/mockData';
import { getTrending } from '../services/youtube';
import { useLibraryStore } from '../store/useLibraryStore';
import { usePlayerStore } from '../store/usePlayerStore';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';
import AppText from '../components/atoms/AppText';

const filters = ['Featured', 'For You', 'Trending', 'Moods'];

export default function HomeScreen({ navigation }) {
  const [activeFilter, setActiveFilter] = useState('Featured');
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { setQueue, play } = usePlayerStore();
  const { state: libraryState, addToHistory } = useLibraryStore();

  useEffect(() => {
    (async () => {
      try {
        const trending = await getTrending('US', 8);
        setSongs(trending.length ? trending : mockTracks);
      } catch (err) {
        setError(err.message || 'Could not load trending music.');
        setSongs(mockTracks);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const onPlayTrack = (track) => {
    setQueue(songs, songs.findIndex((item) => item.id === track.id));
    play(track);
    addToHistory(track);
    navigation.navigate('NowPlaying');
  };

  const history = libraryState.history.length ? libraryState.history : mockTracks;

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={[Colors.background, Colors.background, Colors.surface]} style={styles.bg}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <View>
              <AppText variant="h2">Good evening</AppText>
              <AppText variant="caption" color={Colors.textSecondary}>Discover, listen and enjoy</AppText>
            </View>
            <Ionicons name="notifications-outline" size={20} color={Colors.textPrimary} />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
            {filters.map((item) => (
              <FilterChip key={item} label={item} selected={activeFilter === item} onPress={() => setActiveFilter(item)} />
            ))}
          </ScrollView>

          {loading ? <ActivityIndicator color={Colors.accent} /> : null}
          {error ? <AppText variant="caption" color={Colors.textSecondary}>{error}</AppText> : null}

          {!loading && !songs.length ? (
            <AppText variant="body" color={Colors.textSecondary}>No songs yet. Try again later.</AppText>
          ) : (
            <>
              <HorizontalSongList title="Recently played" data={history} onItemPress={onPlayTrack} />
              <HorizontalPlaylistList
                title="Made for you"
                data={mockPlaylists}
                onSeeAll={() => navigation.navigate('Recommendations')}
                onItemPress={() => navigation.navigate('Playlists')}
              />
            </>
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

HomeScreen.propTypes = {
  navigation: PropTypes.shape({ navigate: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  bg: { flex: 1 },
  container: { padding: Spacing.md, paddingBottom: Spacing.xxl + 80 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  chips: { marginBottom: Spacing.lg },
});
