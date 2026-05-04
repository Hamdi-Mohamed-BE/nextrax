import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/atoms/AppButton';
import AppText from '../components/atoms/AppText';
import Avatar from '../components/atoms/Avatar';
import LibrarySectionTabs from '../components/organisms/LibrarySectionTabs';
import SongListItem from '../components/molecules/SongListItem';
import PlaylistCard from '../components/molecules/PlaylistCard';
import { useLibraryStore } from '../store/useLibraryStore';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';

const tabs = ['Playlists', 'Artists', 'Albums', 'Liked'];

export default function LibraryScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const { state } = useLibraryStore();

  const list = useMemo(() => {
    if (activeTab === 'Liked') return state.likedSongs;
    if (activeTab === 'Playlists') return state.playlists;
    return [];
  }, [activeTab, state]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <AppText variant="h2">Your Library</AppText>
          <Avatar fallbackText="Alex Parker" size={34} />
        </View>

        <LibrarySectionTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        <AppButton label="+ Create Playlist" variant="secondary" onPress={() => navigation.navigate('Playlists')} fullWidth />

        {activeTab === 'Playlists' && (
          <View style={styles.playlists}>
            {list.length === 0 ? (
              <AppText variant="caption" color={Colors.textMuted}>No playlists yet. Create your first one.</AppText>
            ) : (
              list.map((playlist) => (
                <PlaylistCard
                  key={playlist.id}
                  name={playlist.name}
                  songCount={playlist.songs?.length || 0}
                  coverUri={playlist.coverUri || 'https://picsum.photos/220'}
                  onPress={() => navigation.navigate('Playlists', { playlistId: playlist.id })}
                />
              ))
            )}
          </View>
        )}

        {activeTab === 'Liked' && (
          <View style={styles.songs}>
            {list.length === 0 ? (
              <AppText variant="caption" color={Colors.textMuted}>No liked songs yet.</AppText>
            ) : (
              list.map((song) => (
                <SongListItem
                  key={song.id}
                  title={song.title}
                  artist={song.artist}
                  thumbnailUri={song.thumbnailUri}
                  duration="--:--"
                  onPress={() => navigation.navigate('NowPlaying')}
                />
              ))
            )}
          </View>
        )}

        {(activeTab === 'Artists' || activeTab === 'Albums') && (
          <AppText variant="caption" color={Colors.textMuted} style={styles.empty}>
            {activeTab} section is ready for your data.
          </AppText>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

LibraryScreen.propTypes = {
  navigation: PropTypes.shape({ navigate: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: 140 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  playlists: { marginTop: Spacing.lg, gap: Spacing.md },
  songs: { marginTop: Spacing.lg },
  empty: { marginTop: Spacing.lg },
});
