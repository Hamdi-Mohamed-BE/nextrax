export const mockTracks = [
  {
    id: '2Vv-BfVoq4g',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    thumbnailUri: 'https://i.ytimg.com/vi/4NRXx6U8ABQ/hqdefault.jpg',
    duration: 200,
    durationLabel: '3:20',
    addedAt: Date.now(),
  },
  {
    id: 'fHI8X4OXluQ',
    title: 'Save Your Tears',
    artist: 'The Weeknd',
    thumbnailUri: 'https://i.ytimg.com/vi/XXYlFuWEuKI/hqdefault.jpg',
    duration: 215,
    durationLabel: '3:35',
    addedAt: Date.now(),
  },
  {
    id: '9RZ5DANp1mQ',
    title: 'Starboy',
    artist: 'The Weeknd',
    thumbnailUri: 'https://i.ytimg.com/vi/34Na4j8AVgA/hqdefault.jpg',
    duration: 230,
    durationLabel: '3:50',
    addedAt: Date.now(),
  },
];

export const mockPlaylists = [
  {
    id: 'p1',
    name: 'Chill Vibes',
    songCount: 50,
    coverUri: 'https://i.ytimg.com/vi/hACf9xrpNxc/hqdefault.jpg',
    songs: mockTracks,
  },
  {
    id: 'p2',
    name: 'Daily Mix 1',
    songCount: 42,
    coverUri: 'https://i.ytimg.com/vi/7E9Ed9DUQoQ/hqdefault.jpg',
    songs: mockTracks,
  },
  {
    id: 'p3',
    name: 'Night Drive',
    songCount: 36,
    coverUri: 'https://i.ytimg.com/vi/wy8mW8f0b8Y/hqdefault.jpg',
    songs: mockTracks,
  },
];

export const mockCategories = [
  { id: 'c1', label: 'Genres', icon: 'musical-notes' },
  { id: 'c2', label: 'Moods', icon: 'happy' },
  { id: 'c3', label: 'Top 50', icon: 'flame' },
  { id: 'c4', label: 'New Releases', icon: 'sparkles' },
];
