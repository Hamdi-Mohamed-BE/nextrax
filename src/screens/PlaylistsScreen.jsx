import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/atoms/AppButton';
import AppText from '../components/atoms/AppText';
import IconButton from '../components/atoms/IconButton';
import PlaylistCard from '../components/molecules/PlaylistCard';
import SearchBar from '../components/molecules/SearchBar';
import { useLibraryStore } from '../store/useLibraryStore';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';

export default function PlaylistsScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { state, createPlaylist, deletePlaylist } = useLibraryStore();

  const filtered = useMemo(
    () => state.playlists.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
    [query, state.playlists]
  );

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <IconButton name="chevron-back" onPress={() => navigation.goBack()} />
            <AppText variant="h2">Playlists</AppText>
            <View style={styles.placeholder} />
          </View>

          <SearchBar value={query} onChangeText={setQuery} onSubmit={() => {}} placeholder="Search playlists" />
          <View style={styles.space} />
          <AppButton label="Create Playlist" variant="secondary" onPress={() => createPlaylist(`My Playlist ${state.playlists.length + 1}`)} fullWidth />

          <View style={styles.list}>
            {filtered.length === 0 ? (
              <AppText variant="caption" color={Colors.textMuted}>No playlists found.</AppText>
            ) : (
              filtered.map((playlist) => (
                <View key={playlist.id}>
                  <PlaylistCard
                    name={playlist.name}
                    songCount={playlist.songs?.length || 0}
                    coverUri={playlist.coverUri || 'https://picsum.photos/200'}
                    onPress={() => navigation.navigate('Playlist', { playlistId: playlist.id })}
                  />
                  <AppButton
                    label="Delete"
                    variant="ghost"
                    onPress={() =>
                      Alert.alert('Delete Playlist', `Delete ${playlist.name}?`, [
                        { text: 'Cancel' },
                        { text: 'Delete', onPress: () => deletePlaylist(playlist.id) },
                      ])
                    }
                  />
                </View>
              ))
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

PlaylistsScreen.propTypes = {
  navigation: PropTypes.shape({ goBack: PropTypes.func.isRequired, navigate: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: 140 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.md },
  placeholder: { width: 28 },
  space: { height: Spacing.md },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
});
