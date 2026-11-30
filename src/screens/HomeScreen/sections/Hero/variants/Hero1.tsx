'use client';

import { useRef } from 'react';
import styled from 'styled-components';
import { motion, useInView, useReducedMotion, Variants } from 'framer-motion';
import { COUNT_DOMAINS, COUNT_PROJECTS, COUNT_YEARS } from '@/conf';
import { Button } from '@/components';
import { useTranslations } from 'next-intl';

const Section = styled.section`
  position: relative;
  padding: clamp(112px, 11vw, 172px) 20px clamp(52px, 6vw, 88px);
  overflow: hidden;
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

    &__title-line {
      display: block;

      &:first-child {
        overflow: hidden;
        padding-bottom: 0.05em;
      }

      &:nth-child(2) {
        color: ${({ theme }) => theme.colors.accent};
      }
    }

    &__description {
      max-width: 49ch;
      font-size: 1.125rem;
      line-height: 1.7;
      color: ${({ theme }) => theme.colors.muted};

      @media (max-width: 480px) {
        font-size: 1rem;
        line-height: 1.6;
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

    &__metrics {
      display: flex;
      gap: clamp(24px, 3vw, 40px);
      max-width: 480px;
      padding-top: 24px;
      border-top: 1px solid ${({ theme }) => theme.colors.border};
    }

    &__metric {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }

    &__metric-value {
      font-size: 1.25rem;
      font-weight: 800;
      line-height: 1;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__metric-label {
      font-size: 0.6rem;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: ${({ theme }) => theme.colors.muted};
    }

  }


`;

// Animation easing (same cadence as live hero)
const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const revealUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: smoothEase,
    },
  },
};

const slideInVariants: Variants = {
  hidden: { x: '-100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: smoothEase,
    },
  },
};

export const Hero1 = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const t = useTranslations('Hero');
  const reduce = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const show = reduce || isInView;

  const metrics = [
    { value: COUNT_YEARS, label: t('METRICS.YEARS') },
    { value: COUNT_PROJECTS, label: t('METRICS.PROJECTS') },
    { value: COUNT_DOMAINS, label: t('METRICS.DOMAINS') },
  ];

  return (
    <Section ref={sectionRef}>
      <motion.div
        className="hero1__body"
        initial={reduce ? false : 'hidden'}
        animate={show ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        <motion.h1
          className="hero1__title"
          variants={revealUpVariants}
          aria-label={`${t('TITLE_LINE1')} ${t('TITLE_ACCENT')}${t('TITLE_SKETCH')}`}
        >
          <span className="hero1__title-line" aria-hidden="true">
            <motion.span style={{ display: 'inline-block' }} variants={slideInVariants}>
              {t('TITLE_LINE1')}
            </motion.span>
          </span>
          <span className="hero1__title-line" aria-hidden="true">
            <motion.span style={{ display: 'inline-block' }} variants={slideInVariants}>
              {t('TITLE_ACCENT')}{t('TITLE_SKETCH')}
            </motion.span>
          </span>
        </motion.h1>

        <motion.p className="hero1__description" variants={revealUpVariants}>
          {t('DESCRIPTION')}
        </motion.p>

        <motion.div className="hero1__cta-row" variants={revealUpVariants}>
          <Button
            size="lg"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('CTA_PRIMARY')}
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('CTA_SECONDARY')}
          </Button>
        </motion.div>

        <motion.div className="hero1__metrics" variants={revealUpVariants}>
          {metrics.map((m) => (
            <div className="hero1__metric" key={m.label}>
              <span className="hero1__metric-value">{m.value}+</span>
              <span className="hero1__metric-label">{m.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

    </Section>
  );
};
