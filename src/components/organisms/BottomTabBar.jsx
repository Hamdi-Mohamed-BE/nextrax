import { Ionicons } from '@expo/vector-icons';
import PropTypes from 'prop-types';
import { Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';
import { Radius, Spacing } from '../../theme/spacing';
import { usePlayerStore } from '../../store/usePlayerStore';
import MiniPlayer from '../molecules/MiniPlayer';
import AppText from '../atoms/AppText';

const routeIcons = {
  Home: 'home-outline',
  Search: 'search-outline',
  Library: 'bar-chart-outline',
  Profile: 'person-outline',
};

export default function BottomTabBar({ state, descriptors, navigation }) {
  const { state: playerState, pause, resume, next } = usePlayerStore();

  return (
    <View>
      <MiniPlayer
        track={playerState.currentTrack}
        isPlaying={playerState.isPlaying}
        onPlayPause={playerState.isPlaying ? pause : resume}
        onSkip={next}
        onOpen={() => navigation.navigate('NowPlaying')}
      />
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel || options.title || route.name;

          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={styles.item}
            >
              <Ionicons name={routeIcons[route.name] || 'ellipse-outline'} size={20} color={isFocused ? Colors.accent : Colors.textSecondary} />
              <AppText variant="caption" color={isFocused ? Colors.accent : Colors.textSecondary}>
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

BottomTabBar.propTypes = {
  state: PropTypes.shape({
    routes: PropTypes.arrayOf(PropTypes.object),
    index: PropTypes.number,
  }).isRequired,
  descriptors: PropTypes.object.isRequired,
  navigation: PropTypes.shape({
    navigate: PropTypes.func,
  }).isRequired,
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
    borderTopLeftRadius: Radius.md,
    borderTopRightRadius: Radius.md,
  },
  item: { alignItems: 'center', gap: Spacing.xs },
});
