'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export function AppShowcase({ titles, children }: { titles: string[]; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const rail = track.current!;
    const showLinkedApp = () => {
      if (!rail.clientWidth) return;
      const index = Array.from(rail.children).findIndex((app) => app.id === location.hash.slice(1));
      if (index === -1) return;
      rail.scrollTo({ left: index * rail.clientWidth, behavior: 'instant' });
      setActive(index);
    };
    showLinkedApp();
    window.addEventListener('hashchange', showLinkedApp);
    return () => window.removeEventListener('hashchange', showLinkedApp);
  }, []);

  return (
    <>
      <div className="app-choices">
        {titles.map((title, index) => (
          <button
            key={title}
            type="button"
            aria-pressed={active === index}
            onClick={() => {
              const rail = track.current!;
              rail.scrollTo({ left: index * rail.clientWidth });
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div
        className="app-track"
        ref={track}
        onScroll={(event) => {
          const rail = event.currentTarget;
          if (!rail.clientWidth) return;
          const index = Math.round(rail.scrollLeft / rail.clientWidth);
          if (active === index || !rail.children[index]) return;
          rail.children[active].querySelector('details[open]')?.removeAttribute('open');
          setActive(index);
        }}
      >
        {children}
      </div>
    </>
  );
}
