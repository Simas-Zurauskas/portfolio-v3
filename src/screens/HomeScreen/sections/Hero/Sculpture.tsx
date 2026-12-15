'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export function Sculpture({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    import('./probe')
      .then(({ mountProbe }) => {
        if (!disposed && canvas.current) cleanup = mountProbe(canvas.current);
      })
      .catch(() => {
        /* The poster remains visible when WebGL or its bundle is unavailable. */
      });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return (
    <div className="sculpture">
      <Image priority unoptimized src="/images/probe.webp" width={1160} height={1160} alt="" />
      <canvas ref={canvas} role="img" aria-label={label} tabIndex={-1} />
    </div>
  );
}
