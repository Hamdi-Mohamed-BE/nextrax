import PropTypes from 'prop-types';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/atoms/AppButton';
import AppText from '../components/atoms/AppText';
import { KEYS, Storage } from '../services/storage';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';

export default function OnboardingScreen({ navigation }) {
  const handleStart = async () => {
    await Storage.set(KEYS.ONBOARDED, true);
    navigation.replace('BottomTabs');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={[Colors.background, Colors.surface]} style={styles.fill}>
        <View style={styles.center}>
          <View style={styles.logoPulse} />
          <AppText variant="h1" style={styles.title}>All the music you <AppText variant="h1" color={Colors.accent}>love</AppText>.</AppText>
          <AppText variant="body" color={Colors.textSecondary} style={styles.sub}>
            Discover new songs, create playlists and enjoy unlimited music for free.
          </AppText>
        </View>

        <View>
          <AppButton label="Get Started" onPress={handleStart} fullWidth />
          <View style={styles.space} />
          <AppButton label="Log In" variant="secondary" onPress={handleStart} fullWidth />
          <AppText variant="caption" color={Colors.textMuted} style={styles.footer}>
            By continuing you agree to our Terms & Privacy Policy
          </AppText>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

OnboardingScreen.propTypes = {
  navigation: PropTypes.shape({ replace: PropTypes.func.isRequired }).isRequired,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  fill: { flex: 1, padding: Spacing.lg, justifyContent: 'space-between' },
  center: { flex: 1, justifyContent: 'center' },
  logoPulse: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.accent,
    marginBottom: Spacing.lg,
    alignSelf: 'center',
    opacity: 0.85,
  },
  title: { textAlign: 'center' },
  sub: { textAlign: 'center', marginTop: Spacing.md },
  footer: { textAlign: 'center', marginTop: Spacing.lg, marginBottom: Spacing.md },
  space: { height: Spacing.md },
});
