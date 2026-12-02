import { forwardRef, useEffect, useImperativeHandle, useRef, type VideoHTMLAttributes } from 'react';

export const isHlsSource = (src?: string) => Boolean(src && /\.m3u8(\?|#|$)/i.test(src));

type StreamVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src'> & { src: string };

/**
 * A <video> that also streams HLS (.m3u8): the video arrives in short chunks
 * and the quality follows the viewer's connection, like a streaming site.
 * Plain MP4/WebM sources play as usual. hls.js is downloaded only when an HLS
 * video is shown; browsers without Media Source support (older iPhones) use
 * their built-in HLS player instead.
 *
 * Without autoPlay, only the playlist is fetched up front (for the duration);
 * video chunks start loading on the first play or seek.
 */
export const StreamVideo = forwardRef<HTMLVideoElement, StreamVideoProps>(function StreamVideo(
  { src, autoPlay, ...rest },
  ref,
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useImperativeHandle(ref, () => videoRef.current as HTMLVideoElement);
  const hls = isHlsSource(src);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hls) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;

    import('hls.js/light')
      .then(({ default: Hls }) => {
        if (cancelled) return;

        if (!Hls.isSupported()) {
          if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = src;
            if (autoPlay) video.play().catch(() => {});
          }
          return;
        }

        const player = new Hls({
          autoStartLoad: Boolean(autoPlay),
          // Never fetch more pixels than the player shows
          capLevelToPlayerSize: true,
          // Stay about half a minute ahead, like streaming sites, instead of filling up to 60 MB
          maxBufferLength: 20,
          maxMaxBufferLength: 40,
          backBufferLength: 60,
        });
        // Start where the viewer is (a chapter jump seeks before playing), not at 0:00
        const start = () => player.startLoad(video.currentTime > 0 ? video.currentTime : -1);
        if (!autoPlay) {
          video.addEventListener('play', start, { once: true });
          video.addEventListener('seeking', start, { once: true });
        }

        player.on(Hls.Events.ERROR, (_event, data) => {
          if (!data.fatal) return;
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) player.startLoad();
          else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) player.recoverMediaError();
          else player.destroy();
        });
        if (autoPlay) {
          player.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => {});
          });
        }

        player.loadSource(src);
        player.attachMedia(video);
        destroy = () => {
          video.removeEventListener('play', start);
          video.removeEventListener('seeking', start);
          player.destroy();
        };
      })
      .catch(() => {
        // The player chunk failed to load: let browsers with native HLS try directly
        if (!cancelled && video.canPlayType('application/vnd.apple.mpegurl')) video.src = src;
      });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [src, hls, autoPlay]);

  return <video ref={videoRef} src={hls ? undefined : src} autoPlay={hls ? undefined : autoPlay} {...rest} />;
});

export default StreamVideo;
