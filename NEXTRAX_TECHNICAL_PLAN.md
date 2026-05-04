# NEXTRAX — Technical Plan
> Music for everyone. React Native + Expo | YouTube-powered | Fully offline-capable

---

## 🧠 AI Coding Instructions (Read First)

- **Do NOT run any terminal commands.** After writing code, tell the user which commands to run.
- **Build components first**, then assemble screens from those components.
- **Keep code clean, simple, and readable.** Prefer clarity over cleverness.
- **One file per component.** No component file should exceed ~150 lines.
- **All data is stored locally** using `@react-native-async-storage/async-storage`.
- **Music is streamed via YouTube** using `react-native-youtube-iframe` + YouTube Data API v3 (free quota).
- **Respect the design system exactly** as defined in this document.

---

## 🎨 Design System

### Color Palette
```js
// src/theme/colors.js
export const Colors = {
  background:   '#0A0A0A',   // near-black — primary background
  surface:      '#141414',   // card / elevated surface
  surfaceLight: '#1E1E1E',   // input fields, secondary surfaces
  border:       '#2A2A2A',   // subtle borders / dividers
  accent:       '#E8001C',   // NEXTRAX red — CTAs, active icons
  accentDark:   '#B0001A',   // pressed / hover state of red
  textPrimary:  '#FFFFFF',   // headings, song titles
  textSecondary:'#A0A0A0',   // subtitles, artist names
  textMuted:    '#5A5A5A',   // placeholders, timestamps
  white:        '#FFFFFF',
  overlay:      'rgba(0,0,0,0.6)',
};
```

### Typography
```js
// src/theme/typography.js
// Font: SF Pro Display (system default on iOS) / Roboto (Android)
// Use fontWeight to differentiate hierarchy — no external font needed
export const Typography = {
  h1:      { fontSize: 28, fontWeight: '700', color: '#FFFFFF' },
  h2:      { fontSize: 22, fontWeight: '700', color: '#FFFFFF' },
  h3:      { fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
  body:    { fontSize: 14, fontWeight: '400', color: '#FFFFFF' },
  caption: { fontSize: 12, fontWeight: '400', color: '#A0A0A0' },
  label:   { fontSize: 11, fontWeight: '500', color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 1 },
};
```

### Spacing & Radius
```js
// src/theme/spacing.js
export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};
export const Radius = {
  sm: 6, md: 10, lg: 16, pill: 999,
};
```

---

## 📁 Project Structure

```
nextrax/
├── App.js                        # Root: navigation setup
├── src/
│   ├── theme/
│   │   ├── colors.js
│   │   ├── typography.js
│   │   └── spacing.js
│   │
│   ├── components/               # ← BUILD THESE FIRST
│   │   ├── atoms/                # Smallest, stateless UI pieces
│   │   │   ├── AppText.jsx
│   │   │   ├── AppButton.jsx
│   │   │   ├── IconButton.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Divider.jsx
│   │   │   └── Avatar.jsx
│   │   │
│   │   ├── molecules/            # Composed from atoms
│   │   │   ├── SongCard.jsx          # Horizontal card (thumbnail + title + artist)
│   │   │   ├── SongListItem.jsx      # Full-width row for lists (with rank)
│   │   │   ├── PlaylistCard.jsx      # Square card with cover + name + count
│   │   │   ├── ArtistCard.jsx        # Circular photo + name
│   │   │   ├── SearchBar.jsx         # Input with mic icon
│   │   │   ├── FilterChip.jsx        # Pill-shaped category tag (Featured, Trending…)
│   │   │   ├── MiniPlayer.jsx        # Sticky bottom bar (thumbnail + title + controls)
│   │   │   └── SettingsRow.jsx       # Label + value/toggle row
│   │   │
│   │   └── organisms/            # Complex, self-contained sections
│   │       ├── HorizontalSongList.jsx    # "Recently played" row
│   │       ├── HorizontalPlaylistList.jsx
│   │       ├── SongListSection.jsx       # Full vertical list with header
│   │       ├── BrowseCategoryGrid.jsx    # 2-col grid (Genres, Moods…)
│   │       ├── NowPlayingControls.jsx    # Full player controls block
│   │       ├── LibrarySectionTabs.jsx    # Playlists / Artists / Albums / Liked tabs
│   │       └── BottomTabBar.jsx          # Custom bottom nav (Home/Search/Library/Profile)
│   │
│   ├── screens/                  # ← BUILD AFTER COMPONENTS
│   │   ├── OnboardingScreen.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── SearchScreen.jsx
│   │   ├── NowPlayingScreen.jsx
│   │   ├── LibraryScreen.jsx
│   │   ├── PlaylistsScreen.jsx
│   │   ├── RecommendationsScreen.jsx
│   │   ├── ArtistScreen.jsx
│   │   ├── ProfileScreen.jsx
│   │   └── SettingsScreen.jsx
│   │
│   ├── navigation/
│   │   └── AppNavigator.jsx      # Stack + Bottom Tab navigator
│   │
│   ├── services/
│   │   ├── youtube.js            # YouTube Data API v3 wrapper
│   │   └── storage.js            # AsyncStorage helper (get/set/remove/clear)
│   │
│   ├── store/
│   │   ├── usePlayerStore.js     # Global playback state (Zustand or Context)
│   │   ├── useLibraryStore.js    # Liked songs, playlists, history
│   │   └── useSearchStore.js     # Recent searches, trending cache
│   │
│   └── hooks/
│       ├── useYouTubeSearch.js   # Fetch + cache search results
│       ├── usePlayer.js          # Play/pause/skip/seek logic
│       └── useLocalData.js       # Load/save to AsyncStorage
```

---

## 🧩 Component Specs — Build in This Order

### STEP 1 — Atoms

#### `AppText.jsx`
- Props: `variant` (h1/h2/h3/body/caption/label), `color`, `style`, `children`
- Applies typography + color from theme
- Used everywhere instead of raw `<Text>`

#### `AppButton.jsx`
- Props: `label`, `onPress`, `variant` (primary | secondary | ghost), `fullWidth`, `disabled`
- `primary` → red fill (#E8001C), white bold text, pill shape
- `secondary` → dark fill (#1E1E1E), white text, border
- `ghost` → no fill, red text

#### `IconButton.jsx`
- Props: `name` (icon name), `size`, `color`, `onPress`
- Use `@expo/vector-icons` (Ionicons or MaterialCommunityIcons)

#### `Badge.jsx`
- Props: `label`, `color`
- Small pill label (e.g., "50 songs")

#### `Avatar.jsx`
- Props: `uri`, `size`, `fallbackText`
- Circular image with fallback initials

---

### STEP 2 — Molecules

#### `SongCard.jsx`
```
┌────────────┐
│  [Cover]   │  ← Square thumbnail, rounded corners
│            │
└────────────┘
  Song Title     ← white, 13px bold, 1 line truncate
  Artist Name    ← gray, 11px
```
- Props: `title`, `artist`, `thumbnailUri`, `duration`, `onPress`

#### `SongListItem.jsx`
```
[#]  [Cover]  Song Title        [duration]  [•••]
              Artist Name
```
- Props: `rank`, `title`, `artist`, `thumbnailUri`, `duration`, `onPress`, `onOptionsPress`

#### `PlaylistCard.jsx`
- Square cover image (collage of 4 or single)
- Playlist name + song count below
- Props: `name`, `songCount`, `coverUri`, `onPress`

#### `ArtistCard.jsx`
- Circular image, artist name below
- Props: `name`, `imageUri`, `onPress`

#### `SearchBar.jsx`
- Dark input field, search icon left, mic icon right
- Props: `value`, `onChangeText`, `onSubmit`, `placeholder`

#### `FilterChip.jsx`
- Pill shape, selected = red fill, unselected = dark fill
- Props: `label`, `selected`, `onPress`

#### `MiniPlayer.jsx`
- Fixed at bottom above tab bar (absolute position)
- Thumbnail (40px) + Title + Artist + Play/Pause button + Skip button
- Tappable to open NowPlayingScreen
- Props: from player store (current track, isPlaying, onPlayPause, onSkip)

#### `SettingsRow.jsx`
- Props: `label`, `value`, `type` (toggle | navigate | info), `onPress`

---

### STEP 3 — Organisms

#### `HorizontalSongList.jsx`
- Section header ("Recently played" + "See all" link)
- Horizontal FlatList of `SongCard`
- Props: `title`, `data`, `onSeeAll`, `onItemPress`

#### `HorizontalPlaylistList.jsx`
- Same pattern with `PlaylistCard`

#### `SongListSection.jsx`
- Vertical list of `SongListItem` with section header
- Props: `title`, `data`, `onSeeAll`, `onItemPress`

#### `BrowseCategoryGrid.jsx`
- 2-column grid of colored category tiles (gradient backgrounds)
- Categories: Genres, Moods, Top 50, New Releases
- Each tile: label + icon + gradient overlay

#### `NowPlayingControls.jsx`
- Shuffle | Prev | Play/Pause | Next | Repeat
- Seek bar (slider)
- Like button, add-to-playlist button, share button, cast button
- Props: from player store

#### `LibrarySectionTabs.jsx`
- Tab pills: Playlists | Artists | Albums | Liked
- Selected tab has red underline
- Props: `tabs`, `activeTab`, `onTabChange`

#### `BottomTabBar.jsx`
- Custom tab bar (don't use default Expo Tab bar)
- Icons: Home, Search, Library (bar chart), Profile
- Active icon = red, inactive = gray
- Show MiniPlayer just above it

---

## 📱 Screen Specs — Build After All Components

### 01. `OnboardingScreen.jsx`
- Full-screen dark background
- Animated waveform logo (SVG or Lottie)
- Headline: "All the music you **love**." (bold word in red)
- Sub-copy: "Discover new songs, create playlists and enjoy unlimited music for free."
- Two buttons: `Get Started` (primary), `Log In` (secondary)
- Footer: Terms & Privacy Policy (small gray text)
- On "Get Started" → save `onboarded: true` in AsyncStorage → navigate to Home

### 02. `HomeScreen.jsx`
- Header: greeting ("Good evening") + notification bell
- `FilterChip` row: Featured | For You | Trending | Moods
- `HorizontalSongList` — "Recently played" (from AsyncStorage history)
- `HorizontalPlaylistList` — "Made for you" (YouTube playlist suggestions by genre)
- Background: very dark with subtle red radial gradient at top right

### 03. `SearchScreen.jsx`
- `SearchBar` at top (auto-focus)
- "Browse all" section: `BrowseCategoryGrid`
- "Recent searches" list (from AsyncStorage) with X buttons to remove
- "Trending searches" chips (hardcoded or cached from YouTube trending)
- On search submit → show results (songs via YouTube search API)

### 04. `NowPlayingScreen.jsx`
- Full screen modal (swipe down to dismiss)
- Large album art (YouTube thumbnail, blur background behind it)
- Song title + artist
- Heart icon (like/unlike → AsyncStorage)
- `NowPlayingControls` organism
- Time elapsed / total time
- "Playing from: [Playlist name]" top label
- YouTube player hidden (using `react-native-youtube-iframe` in background-only mode)

### 05. `LibraryScreen.jsx`
- Header: "Your Library" + avatar (profile pic or initials)
- `LibrarySectionTabs` (Playlists | Artists | Albums | Liked)
- "+ Create Playlist" button
- Scrollable list using `SongListItem` or `PlaylistCard` per tab

### 06. `PlaylistsScreen.jsx`
- Back button, playlist name, song count
- Search bar to filter songs within playlist
- Create Playlist button
- Vertical list of playlists using `PlaylistCard`
- Long press on playlist → delete option

### 07. `RecommendationsScreen.jsx`
- "Made for you" header
- Horizontal rows: Daily Mix 1, Daily Mix 2 (YouTube-curated)
- "Because you liked [X]" row
- "Jump back in" row
- Built using `HorizontalSongList` + `HorizontalPlaylistList`

### 08. `ArtistScreen.jsx`
- Blurred artist photo header with gradient overlay
- Artist name + follower count (from YouTube channel data)
- Play + Follow buttons
- "Popular" songs: numbered `SongListItem` list
- "Top Albums" horizontal row

### 09. `ProfileScreen.jsx`
- Avatar (editable, stored locally as base64 in AsyncStorage)
- Name + email (editable, stored locally)
- Stats: Playlists count | Liked Songs count | Hours Listened
- "Recently played" row
- Navigate to Settings button

### 10. `SettingsScreen.jsx`
- Grouped `SettingsRow` sections:
  - **Account**: Edit Profile, Change Password (local only)
  - **Playback**: Audio Quality (UI only), Equalizer (UI only), Crossfade toggle
  - **Notifications**: Push, Email toggles (local state)
  - **Other**: Dark Mode toggle (always dark for now)
- All settings saved to AsyncStorage

---

## 🌐 Services

### `src/services/youtube.js`
```js
// YouTube Data API v3 — Free tier: 10,000 units/day
// User must get their own API key from console.cloud.google.com
// Store API key in a .env file as EXPO_PUBLIC_YOUTUBE_API_KEY

const BASE_URL = 'https://www.googleapis.com/youtube/v3';
const API_KEY = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;

export async function searchSongs(query, maxResults = 10) { ... }
// GET /search?part=snippet&type=video&videoCategoryId=10&q={query}

export async function getTrending(regionCode = 'US') { ... }
// GET /videos?part=snippet&chart=mostPopular&videoCategoryId=10

export async function getVideoDetails(videoId) { ... }
// GET /videos?part=snippet,contentDetails&id={videoId}

export async function getChannelInfo(channelId) { ... }
// GET /channels?part=snippet,statistics&id={channelId}
```

> ⚠️ The YouTube iframe player handles actual audio — **no audio file download**, just stream via iframe.

### `src/services/storage.js`
```js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const Storage = {
  get: async (key) => { ... },
  set: async (key, value) => { ... },   // auto JSON.stringify
  remove: async (key) => { ... },
  clear: async () => { ... },
};

// Storage Keys
export const KEYS = {
  ONBOARDED:       'nextrax_onboarded',
  PROFILE:         'nextrax_profile',
  LIKED_SONGS:     'nextrax_liked_songs',
  PLAYLISTS:       'nextrax_playlists',
  HISTORY:         'nextrax_history',         // last 20 played
  RECENT_SEARCHES: 'nextrax_recent_searches', // last 10 queries
  SETTINGS:        'nextrax_settings',
};
```

---

## 🗃️ State Management

Use **React Context + useReducer** (no extra library needed, already in React 19).

### `usePlayerStore.js`
```js
State: {
  currentTrack: { id, title, artist, thumbnailUri, duration } | null,
  isPlaying: boolean,
  queue: Track[],
  queueIndex: number,
  shuffle: boolean,
  repeat: 'off' | 'one' | 'all',
  progress: number,   // 0–1
}
Actions: play(track), pause, resume, next, prev, seek(seconds),
         setQueue(tracks, startIndex), toggleShuffle, toggleRepeat
```

### `useLibraryStore.js`
```js
State: {
  likedSongs: Track[],
  playlists: Playlist[],
  history: Track[],
}
Actions: likeSong, unlikeSong, createPlaylist, deletePlaylist,
         addToPlaylist, removeFromPlaylist, addToHistory
// All mutations also call Storage.set(...)
```

### `useSearchStore.js`
```js
State: {
  recentSearches: string[],
  results: Track[],
  isLoading: boolean,
}
Actions: search(query), clearSearch, removeRecentSearch
```

---

## 🧭 Navigation

```js
// src/navigation/AppNavigator.jsx
// Stack Navigator wraps everything
// Bottom Tab Navigator has: Home | Search | Library | Profile
// NowPlayingScreen opens as a full-screen modal (presentation: 'modal')

Stack:
  ├── BottomTabs (main app)
  │     ├── Home → HomeScreen
  │     ├── Search → SearchScreen
  │     ├── Library → LibraryScreen
  │     └── Profile → ProfileScreen
  │
  ├── NowPlaying (modal, full screen)
  ├── Artist (push screen)
  ├── Playlist (push screen)
  ├── Recommendations (push screen)
  └── Settings (push screen)
```

**Install required navigation packages** (tell user to run):
```bash
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context
```

---

## 📦 Additional Dependencies

Tell the user to run these install commands:

```bash
# Navigation
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context

# Icons
npx expo install @expo/vector-icons

# Linear Gradient (for category tiles & backgrounds)
npx expo install expo-linear-gradient

# Image handling
npx expo install expo-image

# Slider (seek bar in player)
npx expo install @react-native-community/slider

# AsyncStorage is already in package.json ✓
# react-native-youtube-iframe is already in package.json ✓
```

---

## 🔑 YouTube API Setup

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project → Enable **YouTube Data API v3**
3. Create an API key (restrict to Android/iOS app as needed)
4. Create a `.env` file in the project root:
   ```
   EXPO_PUBLIC_YOUTUBE_API_KEY=YOUR_KEY_HERE
   ```
5. Free quota: **10,000 units/day** (search = 100 units, video details = 1 unit)

---

## 🏗️ Build Order for the AI

Follow this exact order. Do not skip ahead.

```
Phase 1 — Foundation
  [ ] Create theme files (colors.js, typography.js, spacing.js)
  [ ] Create storage.js service
  [ ] Create youtube.js service
  [ ] Create player context (usePlayerStore)
  [ ] Create library context (useLibraryStore)

Phase 2 — Atoms
  [ ] AppText.jsx
  [ ] AppButton.jsx
  [ ] IconButton.jsx
  [ ] Badge.jsx
  [ ] Avatar.jsx
  [ ] Divider.jsx

Phase 3 — Molecules
  [ ] SongCard.jsx
  [ ] SongListItem.jsx
  [ ] PlaylistCard.jsx
  [ ] ArtistCard.jsx
  [ ] SearchBar.jsx
  [ ] FilterChip.jsx
  [ ] MiniPlayer.jsx
  [ ] SettingsRow.jsx

Phase 4 — Organisms
  [ ] HorizontalSongList.jsx
  [ ] HorizontalPlaylistList.jsx
  [ ] SongListSection.jsx
  [ ] BrowseCategoryGrid.jsx
  [ ] NowPlayingControls.jsx
  [ ] LibrarySectionTabs.jsx
  [ ] BottomTabBar.jsx

Phase 5 — Navigation
  [ ] AppNavigator.jsx
  [ ] App.js wired up

Phase 6 — Screens (in order)
  [ ] OnboardingScreen.jsx
  [ ] HomeScreen.jsx
  [ ] SearchScreen.jsx
  [ ] NowPlayingScreen.jsx
  [ ] LibraryScreen.jsx
  [ ] PlaylistsScreen.jsx
  [ ] ArtistScreen.jsx
  [ ] ProfileScreen.jsx
  [ ] SettingsScreen.jsx
  [ ] RecommendationsScreen.jsx
```

---

## 📋 Coding Rules for the AI

1. **No terminal commands** — write the code, then tell the user what to run.
2. **No class components** — use functional components + hooks only.
3. **No inline styles for repeated patterns** — use `StyleSheet.create()`.
4. **All colors from `Colors` import** — never hardcode hex values.
5. **All text via `AppText`** — never use raw `<Text>` outside atoms.
6. **Loading states** — every data-fetching component shows an `ActivityIndicator`.
7. **Error states** — every screen handles fetch errors gracefully with a message.
8. **Empty states** — show a friendly empty state illustration + text when lists are empty.
9. **Keyboard aware** — use `KeyboardAvoidingView` on screens with inputs.
10. **Safe area** — wrap all screens with `SafeAreaView` from `react-native-safe-area-context`.
11. **Props validation** — add PropTypes or TypeScript type comments on every component.
12. **No magic numbers** — use `Spacing` and `Radius` from theme.

---

## 🎯 YouTube Player Strategy

- Use `react-native-youtube-iframe` embedded in `NowPlayingScreen` but **hidden from view** (height: 0, opacity: 0) so it just plays audio.
- Control playback via the `YoutubeIframe` ref: `playerRef.current.seekTo()`, etc.
- Extract video ID from search results and store it on each `Track` object.
- **Track object shape:**
```js
{
  id: string,           // YouTube video ID
  title: string,
  artist: string,       // YouTube channel name
  thumbnailUri: string, // YouTube thumbnail URL
  duration: number,     // seconds (from contentDetails)
  addedAt: number,      // timestamp
}
```

---

## ✅ Definition of Done

- [ ] App launches without errors on iOS Simulator and Android Emulator
- [ ] Onboarding shown once, then skipped on re-launch
- [ ] YouTube search returns and plays results
- [ ] MiniPlayer visible and functional on all main screens
- [ ] Liked songs persist after app restart
- [ ] Custom playlists can be created, edited, deleted
- [ ] Play history recorded and visible in Home "Recently played"
- [ ] Settings toggles save and load correctly
- [ ] No console errors or warnings in production build
