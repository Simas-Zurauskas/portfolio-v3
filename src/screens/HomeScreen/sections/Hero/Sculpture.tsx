'use client';
import { useEffect, useRef } from 'react';

// Portrait phones hide the sculpture (Page.tsx). This query matches them, so they skip the
// poster download and the WebGL bundle.
const HIDDEN = '(max-width: 559px), (max-width: 680px) and (min-height: 501px)';
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export function Sculpture({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const hidden = matchMedia(HIDDEN);
    const mount = () => {
      if (hidden.matches || cleanup !== undefined) return;
      cleanup = () => {};
      import('./probe')
        .then(({ mountProbe }) => {
          if (!disposed && canvas.current) cleanup = mountProbe(canvas.current);
        })
        .catch(() => {
          /* The poster remains visible when WebGL or its bundle is unavailable. */
        });
    };
    mount();
    // A phone turned to landscape shows the sculpture beside the headline.
    hidden.addEventListener('change', mount);
    return () => {
      disposed = true;
      hidden.removeEventListener('change', mount);
      cleanup?.();
    };
  }, []);
  return (
    <div className="sculpture">
      <picture>
        <source media={HIDDEN} srcSet={BLANK} />
        <img src="/images/probe.webp" width={1160} height={1160} alt="" fetchPriority="high" decoding="async" />
      </picture>
      <canvas ref={canvas} role="img" aria-label={label} tabIndex={-1} />
    </div>
  );
}
