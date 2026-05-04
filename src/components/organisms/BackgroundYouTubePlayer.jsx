import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { usePlayerStore } from '../../store/usePlayerStore';

const EMBED_ORIGIN = process.env.EXPO_PUBLIC_YOUTUBE_EMBED_ORIGIN || 'https://www.youtube-nocookie.com';
const EMBED_HOST = EMBED_ORIGIN.includes('youtube-nocookie.com')
  ? 'https://www.youtube-nocookie.com'
  : 'https://www.youtube.com';
const DEBUG_PLAYER = process.env.EXPO_PUBLIC_DEBUG_YOUTUBE === '1';

function normalizeVideoId(rawId) {
  if (!rawId || typeof rawId !== 'string') return '';
  if (!rawId.includes('http')) return rawId;

  const fromWatch = rawId.match(/[?&]v=([^&]+)/);
  if (fromWatch?.[1]) return fromWatch[1];

  const fromShort = rawId.match(/youtu\.be\/([^?&/]+)/);
  if (fromShort?.[1]) return fromShort[1];

  return rawId;
}

function explainYouTubePlayerError(rawMessage) {
  const message = String(rawMessage || 'Embedded player error');
  const match = message.match(/YT error code:\s*(\d+)/i);
  const code = match ? Number(match[1]) : null;

  const map = {
    2: 'Invalid parameter value. The video ID may be malformed.',
    5: 'HTML5 player error. The video may not be playable in this environment.',
    100: 'Video not found or set to private.',
    101: 'Video owner does not allow embedding.',
    150: 'Video owner does not allow embedding (same as 101).',
    153: 'Missing HTTP Referer or equivalent client identification. This is common in some embedded WebView contexts.',
  };

  const reason = code ? map[code] || 'Unknown YouTube player error code.' : '';
  const displayMessage = reason ? `${message} ${reason}` : message;

  return { code, reason, displayMessage };
}

export default function BackgroundYouTubePlayer() {
  const webRef = useRef(null);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const {
    state,
    next,
    ackSeek,
    setProgress,
    setDuration,
    setPlayerStatus,
    setPlayerError,
  } = usePlayerStore();
  const videoId = normalizeVideoId(state.currentTrack?.id);

  const playerHtml = useMemo(() => {
    const embedOriginLiteral = JSON.stringify(EMBED_ORIGIN);
    const embedHostLiteral = JSON.stringify(EMBED_HOST);
    return `<!doctype html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
    <meta name="referrer" content="origin" />
    <style>
      html, body, #player {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        background: black;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <div id="player"></div>
    <script>
      let player = null;
      const EMBED_ORIGIN = ${embedOriginLiteral};
      const EMBED_HOST = ${embedHostLiteral};

      function post(type, payload) {
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(JSON.stringify({ type, payload }));
        }
      }

      function withPlayer(fn) {
        if (!player || typeof fn !== 'function') return;
        try {
          fn();
        } catch (error) {
          post('error', String(error && error.message ? error.message : error));
        }
      }

      function handleCommand(raw) {
        try {
          const command = JSON.parse(raw);
          if (!command || !command.type) return;

          if (command.type === 'load') {
            withPlayer(() => {
              const id = command.payload && command.payload.videoId;
              if (!id) return;
              player.loadVideoById(id, 0);
              if (command.payload.play) player.playVideo();
            });
            return;
          }

          if (command.type === 'play') {
            withPlayer(() => player.playVideo());
            return;
          }

          if (command.type === 'pause') {
            withPlayer(() => player.pauseVideo());
            return;
          }

          if (command.type === 'seek') {
            withPlayer(() => {
              const duration = player.getDuration() || 0;
              const progress = Number(command.payload && command.payload.progress) || 0;
              if (duration > 0) player.seekTo(duration * progress, true);
            });
          }
        } catch (error) {
          post('error', String(error && error.message ? error.message : error));
        }
      }

      window.addEventListener('message', (event) => handleCommand(event.data));
      document.addEventListener('message', (event) => handleCommand(event.data));

      function onYouTubeIframeAPIReady() {
        player = new YT.Player('player', {
          host: EMBED_HOST,
          width: '100%',
          height: '100%',
          videoId: '',
          playerVars: {
            autoplay: 0,
            enablejsapi: 1,
            controls: 0,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            fs: 0,
            origin: EMBED_ORIGIN,
            widget_referrer: EMBED_ORIGIN,
          },
          events: {
            onReady: function () {
              post('ready');
            },
            onStateChange: function (event) {
              const map = {
                '-1': 'unstarted',
                '0': 'ended',
                '1': 'playing',
                '2': 'paused',
                '3': 'buffering',
                '5': 'cued',
              };
              const stateName = map[String(event.data)] || String(event.data);
              post('state', stateName);
              if (event.data === 0) post('ended');
            },
            onError: function (event) {
              post('error', 'YT error code: ' + String(event.data));
            },
          },
        });
      }

      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(script);

      setInterval(function () {
        if (!player || typeof player.getCurrentTime !== 'function') return;
        const duration = Number(player.getDuration() || 0);
        const currentTime = Number(player.getCurrentTime() || 0);
        const progress = duration > 0 ? currentTime / duration : 0;
        post('progress', { progress, duration, currentTime });
      }, 1000);
    </script>
  </body>
</html>`;
  }, []);

  const sendCommand = (type, payload = {}) => {
    if (!webRef.current) return;
    const command = JSON.stringify({ type, payload });
    webRef.current.postMessage(command);
  };

  useEffect(() => {
    if (!videoId) return;
    if (!isPlayerReady) return;
    sendCommand('load', { videoId, play: state.isPlaying });
  }, [videoId, isPlayerReady, state.isPlaying]);

  useEffect(() => {
    if (!videoId) return;
    if (!isPlayerReady) return;
    sendCommand(state.isPlaying ? 'play' : 'pause');
  }, [state.isPlaying, videoId, isPlayerReady]);

  useEffect(() => {
    if (!videoId) return;
    if (!isPlayerReady) return;
    if (state.seekTo === null || state.seekTo === undefined) return;
    sendCommand('seek', { progress: state.seekTo });
    ackSeek();
  }, [ackSeek, state.seekTo, videoId, isPlayerReady]);

  const onMessage = (event) => {
    let message = null;
    try {
      message = JSON.parse(event.nativeEvent.data);
    } catch {
      return;
    }

    if (!message?.type) return;

    if (DEBUG_PLAYER && message.type !== 'progress') {
      console.log('[EmbeddedYouTubePlayer] event', {
        type: message.type,
        payload: message.payload,
        videoId,
        trackTitle: state.currentTrack?.title,
      });
    }

    if (message.type === 'ready') {
      setIsPlayerReady(true);
      setPlayerStatus('ready');
      return;
    }

    if (message.type === 'state') {
      setPlayerStatus(message.payload);
      return;
    }

    if (message.type === 'progress') {
      const nextProgress = Number(message.payload?.progress || 0);
      const nextDuration = Number(message.payload?.duration || 0);
      setProgress(nextProgress);
      setDuration(nextDuration);
      return;
    }

    if (message.type === 'ended') {
      next();
      return;
    }

    if (message.type === 'error') {
      const raw = String(message.payload || 'Embedded player error');
      const parsed = explainYouTubePlayerError(raw);
      console.error('[EmbeddedYouTubePlayer] Player error', {
        raw,
        code: parsed.code,
        reason: parsed.reason,
        videoId,
        trackTitle: state.currentTrack?.title,
      });
      setPlayerError(parsed.displayMessage);
    }
  };

  if (!state.currentTrack?.id) return null;

  return (
    <View style={styles.hidden} pointerEvents="none">
      <WebView
        ref={webRef}
        source={{ html: playerHtml, baseUrl: EMBED_ORIGIN }}
        onMessage={onMessage}
        javaScriptEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        originWhitelist={['*']}
        allowsFullscreenVideo={false}
        onError={(event) => {
          const description = event.nativeEvent?.description || 'WebView player error';
          console.error('[EmbeddedYouTubePlayer] WebView error', {
            description,
            details: event.nativeEvent,
            videoId,
          });
          setPlayerError(description);
        }}
        onHttpError={(event) => {
          const statusCode = event.nativeEvent?.statusCode || 'unknown';
          console.error('[EmbeddedYouTubePlayer] WebView HTTP error', {
            statusCode,
            details: event.nativeEvent,
            videoId,
          });
          setPlayerError(`WebView HTTP error: ${statusCode}`);
        }}
        onLoadStart={() => setIsPlayerReady(false)}
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  webview: {
    width: 1,
    height: 1,
    opacity: 0,
    backgroundColor: 'transparent',
  },
});
