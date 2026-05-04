import PropTypes from 'prop-types';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/atoms/AppText';
import HorizontalPlaylistList from '../components/organisms/HorizontalPlaylistList';
import HorizontalSongList from '../components/organisms/HorizontalSongList';
import { mockPlaylists, mockTracks } from '../data/mockData';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';

export default function RecommendationsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="h2" style={styles.title}>Made for you</AppText>

        <HorizontalPlaylistList title="Daily Mix" data={mockPlaylists} onItemPress={() => navigation.navigate('Playlists')} />
        <HorizontalSongList title="Because you liked The Weeknd" data={mockTracks} onItemPress={() => navigation.navigate('NowPlaying')} />
        <HorizontalSongList title="Jump back in" data={mockTracks} onItemPress={() => navigation.navigate('NowPlaying')} />

        <AppText variant="caption" color={Colors.textMuted}>Personalized from your recent listening patterns.</AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

RecommendationsScreen.propTypes = {
  navigation: PropTypes.shape({ navigate: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: 140 },
  title: { marginBottom: Spacing.md },
});
