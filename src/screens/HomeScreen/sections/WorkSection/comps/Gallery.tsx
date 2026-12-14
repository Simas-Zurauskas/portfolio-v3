'use client';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, Images, X, Maximize2, Minimize2 } from 'lucide-react';

export function Gallery({ title, images, label }: { title: string; images: readonly string[]; label?: string }) {
  const t = useTranslations('Work');
  const nav = useTranslations('Nav');
  const linkLabel = label ?? t('GALLERY');
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const start = useRef(0);

  function move(delta: number) {
    setZoomed(false);
    setIndex((i) => (i === null ? null : (i + delta + images.length) % images.length));
  }

  return (
    <>
      <button
        ref={trigger}
        className="gallery-link"
        type="button"
        aria-haspopup="dialog"
        aria-label={title + ' · ' + linkLabel}
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
      >
        {linkLabel}
        <Images />
      </button>
      <dialog
        ref={dialog}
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
          if (e.target === dialog.current) dialog.current.close();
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
            start.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (zoomed) return;
            const dx = e.changedTouches[0].clientX - start.current;
            if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
          }}
        >
          {index !== null && (
            <button
              type="button"
              className="gallery-image"
              aria-label={zoomed ? t('FIT') : t('ZOOM')}
              aria-pressed={zoomed}
              onClick={(event) => {
                const button = event.currentTarget;
                const slide = button.parentElement!;
                const rect = button.getBoundingClientRect();
                const image = button.querySelector('img')!;
                const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
                const x = event.detail ? event.clientX - rect.left - rect.width / 2 : 0;
                const y = event.detail ? event.clientY - rect.top - rect.height / 2 : 0;
                if (!zoomed) {
                  requestAnimationFrame(() => {
                    slide.scrollLeft = (slide.scrollWidth - slide.clientWidth) / 2 + x / scale;
                    slide.scrollTop = (slide.scrollHeight - slide.clientHeight) / 2 + y / scale;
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
                src={'/images/proj/' + images[index]}
                alt={title + ' · ' + t('IMAGE', { number: index + 1, total: images.length })}
              />
            </button>
          )}
        </div>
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
