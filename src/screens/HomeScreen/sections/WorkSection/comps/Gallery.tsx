'use client';
import { useRef, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, Images, X, Maximize2, Minimize2, ZoomIn, ZoomOut } from 'lucide-react';

type GalleryProps = {
  title: string;
  images: readonly string[];
  screens: readonly string[];
  label?: string;
  children?: ReactNode;
};

export function Gallery({ title, images: covers, screens, label, children }: GalleryProps) {
  const [individual, setIndividual] = useState(false);
  const images = individual ? screens : covers;
  const t = useTranslations('Work');
  const nav = useTranslations('Nav');
  const linkLabel = label ?? t('GALLERY');
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);

  function move(delta: number) {
    setZoomed(false);
    setIndex((i) => (i === null ? null : (i + delta + images.length) % images.length));
  }

  return (
    <>
      <button
        ref={trigger}
        className={children ? 'gallery-link preview' : 'gallery-link'}
        type="button"
        aria-haspopup="dialog"
        aria-label={title + ' · ' + linkLabel}
        onClick={() => {
          setIndividual(window.matchMedia('(max-width: 900px)').matches);
          setIndex(0);
          dialog.current?.showModal();
        }}
      >
        {children}
        <span>
          {linkLabel} <Images />
        </span>
      </button>
      <dialog
        ref={dialog}
        data-screens={individual ? (children ? 'wide' : 'portrait') : undefined}
        className={expanded ? 'expanded' : undefined}
        aria-label={title}
        onClose={() => {
          setIndex(null);
          setExpanded(false);
          setZoomed(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(e) => {
          if (zoomed) return;
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const { left, right, top, bottom } = e.currentTarget.getBoundingClientRect();
          if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) {
            e.currentTarget.close();
          }
        }}
      >
        <div className="gallery-head">
          <strong>{title}</strong>
          <button
            type="button"
            aria-label={expanded ? t('EXIT_FULL') : t('FULL')}
            title={expanded ? t('EXIT_FULL') : t('FULL')}
            onClick={() => {
              setZoomed(false);
              setExpanded(!expanded);
            }}
          >
            {expanded ? <Minimize2 /> : <Maximize2 />}
          </button>
          <button
            type="button"
            className="gallery-close"
            aria-label={t('CLOSE')}
            onClick={() => dialog.current?.close()}
          >
            {nav('CLOSE')} <X />
          </button>
        </div>
        <div
          className="slide"
          key={index}
          onTouchStart={(e) => {
            const { clientX: x, clientY: y } = e.touches[0];
            start.current = !zoomed && e.touches.length === 1 ? { x, y } : null;
          }}
          onTouchCancel={() => {
            start.current = null;
          }}
          onTouchEnd={(e) => {
            const origin = start.current;
            start.current = null;
            if (!origin || zoomed || e.touches.length) return;
            const dx = e.changedTouches[0].clientX - origin.x;
            const dy = e.changedTouches[0].clientY - origin.y;
            if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
          }}
        >
          {index !== null && (
            <button
              type="button"
              ref={preview}
              className="gallery-image"
              aria-label={zoomed ? t('FIT') : t('ZOOM')}
              aria-pressed={zoomed}
              onClick={(event) => {
                const button = event.currentTarget;
                const slide = button.parentElement!;
                const rect = button.getBoundingClientRect();
                const image = button.querySelector('img')!;
                if (!image.naturalWidth) return;
                const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
                const x = event.detail ? event.clientX - rect.left - rect.width / 2 : 0;
                const y = event.detail ? event.clientY - rect.top - rect.height / 2 : 0;
                if (!zoomed) {
                  requestAnimationFrame(() => {
                    const zoom = Math.min(image.width / image.naturalWidth, image.height / image.naturalHeight) / scale;
                    slide.scrollLeft = (slide.scrollWidth - slide.clientWidth) / 2 + x * zoom;
                    slide.scrollTop = (slide.scrollHeight - slide.clientHeight) / 2 + y * zoom;
                  });
                }
                setZoomed(!zoomed);
              }}
            >
              <Image
                unoptimized
                width={2560}
                height={1440}
                loading="eager"
                src={'/images/proj/' + (individual ? 'mobile/' + images[index] + '.webp' : images[index])}
                alt={title + ' · ' + t('IMAGE', { number: index + 1, total: images.length })}
              />
            </button>
          )}
        </div>
        {individual && (
          <button
            type="button"
            className="gallery-zoom"
            aria-label={zoomed ? t('FIT') : t('ZOOM')}
            onClick={() => preview.current?.click()}
          >
            {zoomed ? <ZoomOut /> : <ZoomIn />}
          </button>
        )}
        <div className="gallery-nav">
          <button aria-label={t('PREVIOUS')} onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">{index !== null && t('IMAGE', { number: index + 1, total: images.length })}</span>
          <button aria-label={t('NEXT')} onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
