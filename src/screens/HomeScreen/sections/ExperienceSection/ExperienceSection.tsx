'use client';

import React from 'react';
import styled from 'styled-components';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components';

/*
 * Background. A short account of where the experience comes from, without employer names or a job-by-job
 * timeline: those are in the CV, which is sent on request. Beside it, the facts a reader looks up: languages,
 * stack, education and how to get the CV.
 */

const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(40px, 6vw, 96px);
  align-items: start;
  width: 100%;
  max-width: 1200px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const Lead = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  p {
    max-width: 62ch;
    margin: 0;
    font-size: clamp(1.0625rem, 1.35vw, 1.1875rem);
    line-height: 1.65;
    color: ${({ theme }) => theme.colors.muted};
    text-wrap: pretty;
  }

  p:first-child {
    color: ${({ theme }) => theme.colors.foreground};
  }
`;

const Facts = styled.dl`
  margin: 0;
  border-top: 1.5px solid ${({ theme }) => theme.colors.foreground};

  .fact {
    padding: 20px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    &__label {
      margin-bottom: 6px;
      font-size: 0.875rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__text {
      max-width: 48ch;
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: ${({ theme }) => theme.colors.muted};
    }

    &__link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      margin-bottom: -12px;
      font-size: 0.875rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.foreground};
      text-decoration: underline;
      text-decoration-color: ${({ theme }) => theme.colors.border};
      text-decoration-thickness: 1.5px;
      text-underline-offset: 5px;
      transition: text-decoration-color 0.2s ease;

      svg {
        width: 15px;
        height: 15px;
        color: ${({ theme }) => theme.colors.accent};
      }

      @media (hover: hover) {
        &:hover {
          text-decoration-color: ${({ theme }) => theme.colors.accent};
        }
      }
    }
  }
`;

type TitleLines = Array<Array<{ text: string; type?: 'normal' | 'accent' | 'muted' }>>;

export const ExperienceSection: React.FC = () => {
  const t = useTranslations('Experience');
  const title = t.raw('TITLE') as TitleLines;
  const lead = t.raw('LEAD') as string[];

  const toContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('contact');
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <SectionWrapper id="experience" title={title} sidebarText={t('SIDEBAR_LEFT')} alternate>
      <Content>
        <Lead>
          {lead.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Lead>

        <Facts>
          <div className="fact">
            <dt className="fact__label">{t('RANGE.LABEL')}</dt>
            <dd className="fact__text">{t('RANGE.TEXT')}</dd>
          </div>
          <div className="fact">
            <dt className="fact__label">{t('STACK.LABEL')}</dt>
            <dd className="fact__text">{t('STACK.TEXT')}</dd>
          </div>
          <div className="fact">
            <dt className="fact__label">{t('EDUCATION.LABEL')}</dt>
            <dd className="fact__text">
              {t('EDUCATION.TEXT')}
              <br />
              <a className="fact__link" href="/certificate.pdf" target="_blank" rel="noopener noreferrer">
                {t('EDUCATION.LINK')}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div className="fact">
            <dt className="fact__label">{t('CV.LABEL')}</dt>
            <dd className="fact__text">
              {t('CV.TEXT')}
              <br />
              <a className="fact__link" href="#contact" onClick={toContact}>
                {t('CV.LINK')}
                <ArrowRight aria-hidden="true" />
              </a>
            </dd>
          </div>
        </Facts>
      </Content>
    </SectionWrapper>
  );
};
