# NEXTRAX

Music for everyone.

NEXTRAX is a React Native + Expo music app focused on a Spotify-like experience with a custom dark UI, local persistence, YouTube-powered discovery, and a global mini-player pattern.

## Project Overview

This repository contains:

- A complete app scaffold with navigation, design system, reusable components, and screens
- Local state + persistence for onboarding, library, profile, settings, and search history
- YouTube Data API integration for search, trending, and metadata
- Embedded playback controller mounted globally so audio can continue across screens

## Tech Stack (Pinned)

- Expo: 54.0.33
- React: 19.1.0
- React Native: 0.81.5
- Navigation: React Navigation 7 (native stack + bottom tabs)
- Persistence: AsyncStorage
- Playback runtime: react-native-webview with YouTube IFrame API bridge

Note: react-native-youtube-iframe is still present in dependencies, but current playback uses the custom embedded WebView controller in src/components/organisms/BackgroundYouTubePlayer.jsx.

## Implemented Features

- Design system tokens (colors, typography, spacing, radius)
- Component hierarchy:
  - atoms
  - molecules
  - organisms
- Screens:
  - Onboarding
  - Home
  - Search
  - Now Playing
  - Library
  - Playlists
  - Recommendations
  - Artist
  - Profile
  - Settings
- Custom bottom tab bar + MiniPlayer
- Global playback store (queue, play/pause, next/prev, seek, status)
- Local persistence keys for profile, playlists, liked songs, history, settings
- YouTube API request/response debug logging (optional)
- Player error diagnostics, including YouTube error code mapping and fallback UI

## Current Playback Architecture

1. User selects a track in Home/Search.
2. Player store updates currentTrack + queue + isPlaying.
3. BackgroundYouTubePlayer (mounted in App.js) receives state and controls a hidden WebView.
4. WebView hosts YouTube IFrame API and posts events back to the app:
   - ready
   - state changes
   - progress and duration
   - ended
   - errors
5. Now Playing and MiniPlayer consume store state for controls and status UI.

## Environment Variables

Create a .env file in the project root with:

EXPO_PUBLIC_YOUTUBE_API_KEY=YOUR_YOUTUBE_API_KEY
EXPO_PUBLIC_DEBUG_YOUTUBE=0
EXPO_PUBLIC_YOUTUBE_EMBED_ORIGIN=https://www.youtube-nocookie.com

Variable details:

- EXPO_PUBLIC_YOUTUBE_API_KEY
  - Required for YouTube Data API requests.
- EXPO_PUBLIC_DEBUG_YOUTUBE
  - Set to 1 to print YouTube request/response logs and embedded player event logs.
- EXPO_PUBLIC_YOUTUBE_EMBED_ORIGIN
  - Embedded player origin used for YouTube IFrame settings.
  - Default uses youtube-nocookie as a mitigation for embed identity issues.

## Setup

1. Install Yarn 1.22.22 (recommended via Corepack):

   corepack enable
   corepack prepare yarn@1.22.22 --activate

2. Install dependencies:

   yarn install

3. Copy env template and set your key:

   copy .env.example .env

4. Start Expo:

   yarn start

Optional:

- yarn android
- yarn ios
- yarn web

## Scripts

- yarn start
- yarn android
- yarn ios
- yarn web
- yarn typecheck
- yarn doctor

## Folder Structure (High Level)

- App.js
- src/theme
- src/components
- src/screens
- src/navigation
- src/services
- src/store
- src/hooks
- src/data

## Troubleshooting

### YouTube API returns errors or empty data

- Verify EXPO_PUBLIC_YOUTUBE_API_KEY is present in .env.
- Ensure YouTube Data API v3 is enabled in Google Cloud Console.
- Check key restrictions (Android/iOS/app restrictions can block requests).
- Enable debug logs with EXPO_PUBLIC_DEBUG_YOUTUBE=1.

### Player shows YT error code 153

Meaning:

- YouTube rejected embedded playback due to missing/invalid client identity context (referer/origin equivalent).

What this app already does:

- Uses embedded origin/host settings (youtube-nocookie by default).
- Logs detailed player errors to console.
- Shows player error state in Now Playing.
- Provides Open In YouTube fallback button when 153 is detected.

### Environment changes are not applied

- Restart Expo after editing .env.
- If needed, clear cache:

  yarn start --clear

## Roadmap

- Tighten visual polish to match final design reference exactly
- Expand playlist management UX and editing flows
- Improve player resilience and fallback strategies for embed-restricted videos
- Add deeper QA pass for loading/error/empty states across all screens

## Notes

- This app is intended for legal streaming via YouTube embedding and API usage.
- No direct media file download is implemented.
