import PropTypes from 'prop-types';
import { ImageBackground, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/atoms/AppButton';
import AppText from '../components/atoms/AppText';
import SongListItem from '../components/molecules/SongListItem';
import HorizontalPlaylistList from '../components/organisms/HorizontalPlaylistList';
import { mockPlaylists, mockTracks } from '../data/mockData';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';

export default function ArtistScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView>
        <ImageBackground source={{ uri: 'https://i.ytimg.com/vi/4NRXx6U8ABQ/maxresdefault.jpg' }} style={styles.hero}>
          <LinearGradient colors={['transparent', Colors.background]} style={styles.overlay}>
            <AppText variant="h1">The Weeknd</AppText>
            <AppText variant="caption" color={Colors.textSecondary}>32.4M monthly listeners</AppText>
            <View style={styles.actions}>
              <AppButton label="Play" onPress={() => navigation.navigate('NowPlaying')} />
              <AppButton label="Follow" variant="secondary" onPress={() => {}} />
            </View>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.section}>
          <AppText variant="h3" style={styles.block}>Popular</AppText>
          {mockTracks.map((track, index) => (
            <SongListItem
              key={track.id}
              rank={index + 1}
              title={track.title}
              artist={track.artist}
              thumbnailUri={track.thumbnailUri}
              duration={track.durationLabel}
              onPress={() => navigation.navigate('NowPlaying')}
            />
          ))}

          <HorizontalPlaylistList title="Top Albums" data={mockPlaylists} onItemPress={() => {}} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

ArtistScreen.propTypes = {
  navigation: PropTypes.shape({ navigate: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  hero: { height: 340 },
  overlay: { flex: 1, justifyContent: 'flex-end', padding: Spacing.md },
  actions: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.md },
  section: { padding: Spacing.md },
  block: { marginBottom: Spacing.md },
});
