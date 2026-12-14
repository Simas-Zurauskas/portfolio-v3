'use client';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';

export function Film({ name }: { name: string }) {
  const { resolvedTheme } = useTheme();
  const [square, setSquare] = useState<boolean>();
  useEffect(() => {
    const query = window.matchMedia('(max-width: 680px)');
    const update = () => setSquare(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const base = '/images/work/' + name;
  // The server can't know a saved preference. Let CSS choose the first frame
  // and defer the video source until the browser has resolved the theme.
  if (square === undefined) {
    return (
      <div
        className="film"
        aria-hidden="true"
        style={
          {
            '--light-poster': `url(${base}.webp)`,
            '--light-small': `url(${base}-small.webp)`,
            '--dark-small': `url(${base}-dark-small.webp)`,
            '--dark-poster': `url(${base}-dark.webp)`,
          } as React.CSSProperties
        }
      />
    );
  }
  const path = base + (resolvedTheme === 'dark' ? '-dark' : '') + (square ? '-small' : '');
  return <Loop key={path} path={path} />;
}

function Loop({ path }: { path: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    video.muted = true;
    video.defaultMuted = true;
    const resume = () => {
      if (video.paused && !document.hidden)
        void video.play().catch(() => {
          /* Retry on visibility or the next gesture. */
        });
    };
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) resume();
    });
    observer.observe(video);
    const events = new AbortController();
    const { signal } = events;
    video.addEventListener(
      'pause',
      () => {
        if (visible && !video.error) resume();
      },
      { signal },
    );
    window.addEventListener('pageshow', resume, { signal });
    document.addEventListener('visibilitychange', resume, { signal });
    document.addEventListener('pointerup', resume, { signal });
    document.addEventListener('keydown', resume, { signal });
    resume();
    return () => {
      events.abort();
      observer.disconnect();
    };
  }, []);
  return (
    <video
      ref={ref}
      className="film"
      aria-hidden="true"
      poster={path + '.webp'}
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      width={1280}
      height={960}
    >
      <source src={path + '.mp4'} type="video/mp4" />
    </video>
  );
}
