import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/atoms/AppText';
import SettingsRow from '../components/molecules/SettingsRow';
import Divider from '../components/atoms/Divider';
import { KEYS, Storage } from '../services/storage';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';

const defaultSettings = {
  crossfade: true,
  pushNotifications: true,
  emailNotifications: false,
  darkMode: true,
};

export default function SettingsScreen() {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    (async () => {
      const saved = await Storage.get(KEYS.SETTINGS, defaultSettings);
      setSettings(saved);
    })();
  }, []);

  const toggle = async (key) => {
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    await Storage.set(KEYS.SETTINGS, next);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="h2" style={styles.title}>Settings</AppText>

        <AppText variant="label" color={Colors.accent}>Account</AppText>
        <SettingsRow label="Edit Profile" type="navigate" />
        <Divider />
        <SettingsRow label="Change Password" type="navigate" />

        <AppText variant="label" color={Colors.accent} style={styles.group}>Playback</AppText>
        <SettingsRow label="Audio Quality" type="info" value="High" />
        <Divider />
        <SettingsRow label="Equalizer" type="info" value="Default" />
        <Divider />
        <SettingsRow label="Crossfade" type="toggle" value={settings.crossfade} onToggle={() => toggle('crossfade')} />

        <AppText variant="label" color={Colors.accent} style={styles.group}>Notifications</AppText>
        <SettingsRow label="Push Notifications" type="toggle" value={settings.pushNotifications} onToggle={() => toggle('pushNotifications')} />
        <Divider />
        <SettingsRow label="Email Notifications" type="toggle" value={settings.emailNotifications} onToggle={() => toggle('emailNotifications')} />

        <AppText variant="label" color={Colors.accent} style={styles.group}>Other</AppText>
        <SettingsRow label="Dark Mode" type="toggle" value={settings.darkMode} onToggle={() => toggle('darkMode')} />
      </ScrollView>
    </SafeAreaView>
  );
}

SettingsScreen.propTypes = {
  navigation: PropTypes.object,
};

SettingsScreen.defaultProps = {
  navigation: undefined,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: 140 },
  title: { marginBottom: Spacing.lg },
  group: { marginTop: Spacing.lg },
});
