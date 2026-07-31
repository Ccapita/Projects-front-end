import { useEffect, useState } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function useVideoScrub(containerRef, videoRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let duration = 0;
    let currentTime = 0;
    let rafId;

    const onLoadedMetadata = () => {
      if (isFinite(video.duration)) duration = video.duration;
    };
    video.addEventListener('loadedmetadata', onLoadedMetadata);

    const computeProgress = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return 0;
      return clamp(-rect.top / scrollable, 0, 1);
    };

    const tick = () => {
      const targetProgress = computeProgress();
      setProgress(targetProgress);

      if (duration && isFinite(duration) && video.readyState >= 2) {
        const targetTime = targetProgress * duration;

        if (reducedMotion) {
          currentTime = targetTime;
          try {
            video.currentTime = currentTime;
          } catch {
            /* iOS can throw on seeks before the video is fully ready */
          }
        } else {
          currentTime += (targetTime - currentTime) * 0.1;
          if (Math.abs(targetTime - currentTime) > 0.01) {
            try {
              video.currentTime = currentTime;
            } catch {
              /* iOS can throw on seeks before the video is fully ready */
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      cancelAnimationFrame(rafId);
    };
  }, [containerRef, videoRef]);

  return progress;
}
