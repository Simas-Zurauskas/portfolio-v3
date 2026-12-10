'use client';

import React from 'react';
import styled from 'styled-components';
import { useTranslations } from 'next-intl';
import { Button, SectionWrapper } from '@/components';

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(32px, 4.5vw, 56px);
  width: 100%;
  max-width: 1200px;
`;

/* The three ways of working, in the order I can start them */
const Ways = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1.5px solid ${({ theme }) => theme.colors.foreground};

  .way {
    display: grid;
    grid-template-columns: minmax(240px, 5fr) 7fr;
    align-items: baseline;
    gap: 8px 40px;
    padding: clamp(16px, 2vw, 22px) 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    @media (max-width: 760px) {
      grid-template-columns: 1fr;
    }

    &__title {
      font-size: clamp(1.25rem, 2vw, 1.5rem);
      font-weight: 800;
      line-height: 1.2;
      letter-spacing: -0.02em;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__text {
      max-width: 52ch;
      font-size: 1.0625rem;
      line-height: 1.65;
      color: ${({ theme }) => theme.colors.muted};

      @media (max-width: 480px) {
        font-size: 1rem;
      }
    }
  }
`;

const Label = styled.h3`
  margin-bottom: 16px;
  font-size: 0.875rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.foreground};
`;

const Offers = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin: 0;
  padding: 0;
  list-style: none;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.hex.border};
  border-radius: 2px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }

  .offer {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: clamp(20px, 2.8vw, 30px);
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    &:nth-child(odd) {
      border-right: 1px solid ${({ theme }) => theme.colors.border};
    }

    &:nth-last-child(-n + 2) {
      border-bottom: none;
    }

    @media (max-width: 760px) {
      &:nth-child(odd) {
        border-right: none;
      }

      &:nth-last-child(2) {
        border-bottom: 1px solid ${({ theme }) => theme.colors.border};
      }
    }

    &__title {
      font-size: clamp(1.125rem, 1.6vw, 1.3125rem);
      font-weight: 800;
      line-height: 1.3;
      letter-spacing: -0.01em;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__text {
      max-width: 48ch;
      font-size: 0.9375rem;
      line-height: 1.6;
      color: ${({ theme }) => theme.colors.muted};
    }
  }
`;

const Terms = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px 32px;
  margin: 0;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }

  .term {
    padding-top: 14px;
    border-top: 1px solid ${({ theme }) => theme.colors.border};

    &__title {
      font-size: 0.9375rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__text {
      margin: 6px 0 0;
      font-size: 0.875rem;
      line-height: 1.6;
      color: ${({ theme }) => theme.colors.muted};
    }
  }
`;

type Item = { title: string; text: string };
type TitleLines = Array<Array<{ text: string; type?: 'normal' | 'accent' | 'muted' }>>;

export const HireSection: React.FC = () => {
  const t = useTranslations('Hire');
  const title = t.raw('TITLE') as TitleLines;
  const ways = t.raw('WAYS') as Item[];
  const offers = t.raw('OFFERS') as Item[];
  const terms = t.raw('TERMS') as Item[];

  return (
    <SectionWrapper id="hire" title={title} sidebarText={t('SIDEBAR_LEFT')}>
      <Content>
        <Ways>
          {ways.map((way) => (
            <li className="way" key={way.title}>
              <span className="way__title">{way.title}</span>
              <span className="way__text">{way.text}</span>
            </li>
          ))}
        </Ways>

        <div>
          <Label>{t('OFFERS_LABEL')}</Label>
          <Offers>
            {offers.map((offer) => (
              <li className="offer" key={offer.title}>
                <span className="offer__title">{offer.title}</span>
                <span className="offer__text">{offer.text}</span>
              </li>
            ))}
          </Offers>
        </div>

        <div>
          <Label>{t('TERMS_LABEL')}</Label>
          <Terms>
            {terms.map((term) => (
              <div className="term" key={term.title}>
                <dt className="term__title">{term.title}</dt>
                <dd className="term__text">{term.text}</dd>
              </div>
            ))}
          </Terms>
        </div>

        <div>
          <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            {t('CTA')}
          </Button>
        </div>
      </Content>
    </SectionWrapper>
  );
};
