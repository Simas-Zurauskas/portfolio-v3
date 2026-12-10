'use client';

import React from 'react';
import Image from 'next/image';
import styled from 'styled-components';
import { useReducedMotion } from 'framer-motion';
import { Button } from '@/components';
import { useTranslations } from 'next-intl';

/*
 * The first screen. The entrance is pure CSS and plays once on load: each headline line rises through its own
 * mask, the text and buttons settle in after it, the rule above the products draws out from the centre, and the
 * three products seat one after another. About 1.5 s in all, then the page is still. Nothing slides in from the
 * side and nothing changes colour. With reduced motion everything is simply there.
 */

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const Section = styled.section`
  position: relative;
  padding: clamp(112px, 11vw, 172px) 24px clamp(64px, 7vw, 104px);
  overflow: hidden;

  @media (max-width: 480px) {
    padding-inline: 20px;
  }
  background: ${({ theme }) => theme.colors.background};

  /* Noise texture overlay (same as live hero) */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E");
    opacity: 0.03;
    pointer-events: none;
    z-index: 1;
  }

  .hero1 {
    &__body {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      flex-direction: column;
      gap: 26px;
      margin-inline: auto;
      max-width: 960px;
      text-align: center;

      @media (max-width: 480px) {
        align-items: flex-start;
        gap: 22px;
        text-align: left;
      }
    }

    &__title {
      font-size: clamp(2.75rem, 7.4vw, 6.75rem);
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.04em;
      color: ${({ theme }) => theme.colors.foreground};
      white-space: nowrap;

      @media (max-width: 480px) {
        font-size: clamp(2rem, 9.5vw, 2.85rem);
      }
    }

    /* Each line is its own mask; the words rise through it */
    &__title-line {
      display: block;
      overflow: hidden;
      padding-bottom: 0.08em;
      margin-bottom: -0.08em;

      &:nth-child(2) {
        color: ${({ theme }) => theme.colors.accent};
      }
    }

    &__title-in {
      display: inline-block;
    }

    &__description {
      max-width: 58ch;
      font-size: 1.125rem;
      line-height: 1.7;
      color: ${({ theme }) => theme.colors.muted};
      text-wrap: pretty;

      @media (max-width: 480px) {
        font-size: 1rem;
        line-height: 1.6;
      }
    }

    &__availability {
      max-width: 60ch;
      margin-top: -10px;
      font-size: 1rem;
      font-weight: 600;
      line-height: 1.6;
      color: ${({ theme }) => theme.colors.foreground};
      text-wrap: balance;

      @media (max-width: 480px) {
        margin-top: -8px;
        font-size: 0.9375rem;
      }
    }

    &__cta-row {
      display: flex;
      gap: 16px;

      @media (max-width: 480px) {
        width: 100%;
        flex-direction: column;
        gap: 12px;

        button {
          width: 100%;
        }
      }
    }

    /* The three live products: the first screen's anchor, and a way into the work below */
    &__products {
      position: relative;
      display: flex;
      justify-content: center;
      gap: 12px clamp(24px, 4vw, 56px);
      width: 100%;
      max-width: 780px;
      margin-top: 14px;
      padding-top: 30px;

      /* The rule above the row, drawn as its own layer so it can be drawn out on entrance */
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: ${({ theme }) => theme.colors.border};
        transform-origin: 50% 50%;

        @media (max-width: 480px) {
          transform-origin: 0 50%;
        }
      }

      /* Phones: icon above name, spread to the rule's ends so the row lines up with the column above */
      @media (max-width: 640px) {
        justify-content: space-between;
        gap: 8px;
        margin-top: 4px;
        padding-top: 20px;
      }
    }

    &__product {
      --tile: 52px;
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 14px;
      min-height: 56px;
      color: ${({ theme }) => theme.colors.foreground};
      text-align: left;
      text-decoration: none;

      @media (max-width: 640px) {
        --tile: 48px;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
    }

    &__product-tile {
      position: relative;
      flex-shrink: 0;
      width: var(--tile);
      height: var(--tile);
      overflow: hidden;
      border-radius: 13px;
      box-shadow:
        0 1px 2px ${({ theme }) => theme.hex.foreground}26,
        0 6px 14px ${({ theme }) => theme.hex.foreground}1f;
      transition: transform 0.35s ${EASE};

      img {
        display: block;
        width: 100%;
        height: 100%;
      }
    }

    /* The name's own box is its mask */
    &__product-name {
      display: block;
      overflow: hidden;
      padding-bottom: 0.1em;
      margin-bottom: -0.1em;
      font-size: 1.0625rem;
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: -0.01em;
      white-space: nowrap;

      @media (max-width: 640px) {
        font-size: 0.9375rem;
      }
    }

    &__product-name-in {
      display: inline-block;
      text-decoration: underline;
      text-decoration-color: transparent;
      text-decoration-thickness: 1.5px;
      text-underline-offset: 4px;
      transition: text-decoration-color 0.2s ease;
    }

    &__product-status {
      display: block;
      font-size: 0.8125rem;
      line-height: 1.4;
      color: ${({ theme }) => theme.colors.muted};

      @media (max-width: 640px) {
        font-size: 0.75rem;
      }
    }

    @media (hover: hover) {
      &__product:hover .hero1__product-name-in {
        text-decoration-color: ${({ theme }) => theme.colors.accent};
      }

      &__product:hover .hero1__product-tile {
        transform: translateY(-2px);
      }
    }
  }

  /* ── The entrance ── */
  @media (prefers-reduced-motion: no-preference) {
    &[data-motion='on'] {
      .hero1__title-in {
        animation: hero-rise 1s ${EASE} 0.1s both;
      }

      .hero1__title-line:nth-child(2) .hero1__title-in {
        animation-delay: 0.19s;
      }

      .hero1__description,
      .hero1__availability,
      .hero1__cta-row {
        animation: hero-settle 0.9s ${EASE} both;
      }

      .hero1__description {
        animation-delay: 0.36s;
      }

      .hero1__availability {
        animation-delay: 0.44s;
      }

      .hero1__cta-row {
        animation-delay: 0.52s;
      }

      .hero1__products::before {
        animation: hero-rule 1.1s ${EASE} 0.6s both;
      }

      .hero1__product {
        --at: calc(0.78s + var(--i) * 0.09s);
      }

      .hero1__product-tile {
        animation: hero-seat 0.8s ${EASE} var(--at) both;
      }

      .hero1__product-name-in {
        animation: hero-rise 0.8s ${EASE} calc(var(--at) + 0.06s) both;
      }

      .hero1__product-status {
        animation: hero-settle 0.8s ${EASE} calc(var(--at) + 0.14s) both;
      }
    }
  }

  @keyframes hero-rise {
    from {
      transform: translateY(108%);
    }
    to {
      transform: translateY(0);
    }
  }

  @keyframes hero-settle {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes hero-rule {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  /* The icon comes up from just below its place and settles to full size; the shadow comes with it */
  @keyframes hero-seat {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.92);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;

// The three live products, in the order of the cards below. Each one scrolls to its card.
const PRODUCTS = [
  { id: 'repperoni', name: 'Repperoni', icon: '/images/reel/repperoni.webp', statusKey: 'ON_GOOGLE_PLAY' },
  { id: 'strive', name: 'Strive', icon: '/images/reel/strive.webp', statusKey: 'LIVE_ON_WEB' },
  { id: 'kas-pirmas', name: 'Kas Pirmas', icon: '/images/reel/kas-pirmas.webp', statusKey: 'ON_GOOGLE_PLAY' },
] as const;

export const Hero1 = () => {
  const t = useTranslations('Hero');
  const reduce = useReducedMotion();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const scrollToCard = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!document.getElementById(`work-${id}`)) return;
    e.preventDefault();
    scrollTo(`work-${id}`);
  };

  return (
    <Section data-motion="on">
      <div className="hero1__body">
        <h1 className="hero1__title" aria-label={`${t('TITLE_LINE1')} ${t('TITLE_ACCENT')}${t('TITLE_SKETCH')}`}>
          <span className="hero1__title-line" aria-hidden="true">
            <span className="hero1__title-in">{t('TITLE_LINE1')}</span>
          </span>
          <span className="hero1__title-line" aria-hidden="true">
            <span className="hero1__title-in">
              {t('TITLE_ACCENT')}
              {t('TITLE_SKETCH')}
            </span>
          </span>
        </h1>

        <p className="hero1__description">{t('DESCRIPTION')}</p>

        <p className="hero1__availability">{t('AVAILABILITY')}</p>

        <div className="hero1__cta-row">
          <Button size="lg" onClick={() => scrollTo('contact')}>
            {t('CTA_PRIMARY')}
          </Button>
          <Button variant="ghost" size="lg" onClick={() => scrollTo('work')}>
            {t('CTA_SECONDARY')}
          </Button>
        </div>

        <nav className="hero1__products" aria-label={t('PRODUCTS_LABEL')}>
          {PRODUCTS.map((product, i) => (
            <a
              key={product.id}
              className="hero1__product"
              href={`#work-${product.id}`}
              onClick={(e) => scrollToCard(e, product.id)}
              style={{ '--i': i } as React.CSSProperties}
            >
              <span className="hero1__product-tile">
                <Image src={product.icon} width={104} height={104} alt="" priority />
              </span>
              <span>
                <span className="hero1__product-name">
                  <span className="hero1__product-name-in">{product.name}</span>
                </span>
                <span className="hero1__product-status">{t(`PRODUCTS.${product.statusKey}`)}</span>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </Section>
  );
};
