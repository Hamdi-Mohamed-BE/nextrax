const BASE_URL = 'https://www.googleapis.com/youtube/v3';
const API_KEY = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;
const DEBUG_YOUTUBE = process.env.EXPO_PUBLIC_DEBUG_YOUTUBE === '1';
let requestCounter = 0;

function safePreview(value) {
  try {
    const raw = typeof value === 'string' ? value : JSON.stringify(value);
    return raw.length > 1200 ? `${raw.slice(0, 1200)}...<truncated>` : raw;
  } catch {
    return '<unserializable>';
  }
}

function redactParams(params) {
  const cloned = { ...params };
  if (cloned.key) cloned.key = 'REDACTED';
  return cloned;
}

function logYouTube(level, message, payload) {
  if (!DEBUG_YOUTUBE) return;
  const prefix = `[YouTubeAPI] ${message}`;
  if (level === 'error') {
    console.error(prefix, payload);
    return;
  }
  console.log(prefix, payload);
}

function ensureApiKey() {
  if (!API_KEY) {
    throw new Error('Missing EXPO_PUBLIC_YOUTUBE_API_KEY in .env');
  }
}

async function request(path, params) {
  ensureApiKey();
  const requestId = ++requestCounter;
  const requestStartedAt = Date.now();
  const requestParams = { ...params, key: API_KEY };
  const query = new URLSearchParams(requestParams).toString();
  const url = `${BASE_URL}/${path}?${query}`;

  logYouTube('info', `#${requestId} REQUEST`, {
    path,
    url: `${BASE_URL}/${path}`,
    params: redactParams(requestParams),
  });

  const response = await fetch(url);
  const data = await response.json();

  logYouTube('info', `#${requestId} RESPONSE`, {
    status: response.status,
    ok: response.ok,
    durationMs: Date.now() - requestStartedAt,
    bodyPreview: safePreview(data),
  });

  if (!response.ok || data.error) {
    logYouTube('error', `#${requestId} ERROR`, {
      status: response.status,
      error: safePreview(data.error || data),
    });
    throw new Error(data.error?.message || `YouTube request failed (${response.status})`);
  }

  return data;
}

function isoDurationToSeconds(iso = 'PT0S') {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const [, h = 0, m = 0, s = 0] = match.map((v) => Number(v || 0));
  return h * 3600 + m * 60 + s;
}

function mapTrackFromSearch(item) {
  return {
    id: item.id.videoId,
    title: item.snippet.title,
    artist: item.snippet.channelTitle,
    thumbnailUri: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url,
    duration: 0,
    addedAt: Date.now(),
  };
}

function mapTrackFromVideo(item) {
  return {
    id: item.id,
    title: item.snippet.title,
    artist: item.snippet.channelTitle,
    thumbnailUri: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url,
    duration: isoDurationToSeconds(item.contentDetails?.duration),
    addedAt: Date.now(),
  };
}

export async function searchSongs(query, maxResults = 10) {
  const data = await request('search', {
    part: 'snippet',
    type: 'video',
    videoCategoryId: '10',
    maxResults: String(maxResults),
    q: query,
  });
  logYouTube('info', 'searchSongs mapped results', {
    query,
    maxResults,
    returned: data.items?.length || 0,
  });
  return (data.items || []).map(mapTrackFromSearch);
}

export async function getTrending(regionCode = 'US', maxResults = 10) {
  const data = await request('videos', {
    part: 'snippet,contentDetails',
    chart: 'mostPopular',
    videoCategoryId: '10',
    regionCode,
    maxResults: String(maxResults),
  });
  logYouTube('info', 'getTrending mapped results', {
    regionCode,
    maxResults,
    returned: data.items?.length || 0,
  });
  return (data.items || []).map(mapTrackFromVideo);
}

export async function getVideoDetails(videoId) {
  const data = await request('videos', {
    part: 'snippet,contentDetails',
    id: videoId,
  });
  const item = data.items?.[0];
  if (!item) return null;
  return mapTrackFromVideo(item);
}

export async function getChannelInfo(channelId) {
  const data = await request('channels', {
    part: 'snippet,statistics',
    id: channelId,
  });
  return data.items?.[0] || null;
}
