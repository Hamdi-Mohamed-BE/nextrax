import { useState } from 'react';
import PropTypes from 'prop-types';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/atoms/AppButton';
import AppText from '../components/atoms/AppText';
import Avatar from '../components/atoms/Avatar';
import HorizontalSongList from '../components/organisms/HorizontalSongList';
import { KEYS, Storage } from '../services/storage';
import { useLibraryStore } from '../store/useLibraryStore';
import { Colors } from '../theme/colors';
import { Radius, Spacing } from '../theme/spacing';

export default function ProfileScreen({ navigation }) {
  const { state } = useLibraryStore();
  const [name, setName] = useState('Alex Parker');
  const [email, setEmail] = useState('alexp@example.com');

  const saveProfile = async () => {
    await Storage.set(KEYS.PROFILE, { name, email });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.top}>
            <Avatar size={84} fallbackText={name} />
            <AppText variant="h3" style={styles.mt}>{name}</AppText>
            <AppText variant="caption" color={Colors.textSecondary}>{email}</AppText>
          </View>

          <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Name" placeholderTextColor={Colors.textMuted} />
          <TextInput value={email} onChangeText={setEmail} style={styles.input} placeholder="Email" placeholderTextColor={Colors.textMuted} />
          <AppButton label="Save Profile" onPress={saveProfile} fullWidth />

          <View style={styles.stats}>
            <View style={styles.statItem}><AppText variant="h3">{state.playlists.length}</AppText><AppText variant="caption">Playlists</AppText></View>
            <View style={styles.statItem}><AppText variant="h3">{state.likedSongs.length}</AppText><AppText variant="caption">Liked Songs</AppText></View>
            <View style={styles.statItem}><AppText variant="h3">1.2K</AppText><AppText variant="caption">Hours Listened</AppText></View>
          </View>

          <HorizontalSongList title="Recently played" data={state.history} />
          <AppButton label="Settings" variant="secondary" onPress={() => navigation.navigate('Settings')} fullWidth />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

ProfileScreen.propTypes = {
  navigation: PropTypes.shape({ navigate: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: 140 },
  top: { alignItems: 'center', marginBottom: Spacing.lg },
  mt: { marginTop: Spacing.sm },
  input: {
    backgroundColor: Colors.surfaceLight,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: Radius.md,
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  stats: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: Spacing.lg },
  statItem: { alignItems: 'center', flex: 1 },
});
