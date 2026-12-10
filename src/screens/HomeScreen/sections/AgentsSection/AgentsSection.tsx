'use client';

import React from 'react';
import styled from 'styled-components';
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components';

const REPO_URL = 'https://github.com/Simas-Zurauskas/agent-skills';

/* The section is text set with care: a real process as numbered steps, the standards behind each
   stage, and two more places the method was used. A pipeline diagram and a panel of large numbers
   with dot charts were tried here first and removed as decoration. */

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(36px, 5vw, 64px);
  width: 100%;
  max-width: 1200px;
`;

const Lead = styled.p`
  max-width: 62ch;
  margin-top: -16px;
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.muted};

  @media (max-width: 480px) {
    margin-top: -8px;
    font-size: 1rem;
    line-height: 1.6;
  }
`;

const BlockHead = styled.div`
  display: grid;
  grid-template-columns: minmax(240px, 5fr) 7fr;
  align-items: baseline;
  gap: 8px 40px;
  padding-bottom: clamp(18px, 2.4vw, 26px);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }

  .block {
    &__label {
      font-size: clamp(1.375rem, 2.4vw, 1.75rem);
      font-weight: 800;
      line-height: 1.2;
      letter-spacing: -0.025em;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__intro {
      max-width: 62ch;
      font-size: 1.0625rem;
      line-height: 1.7;
      color: ${({ theme }) => theme.colors.foreground};
    }
  }
`;

/* A real sequence, so it is numbered */
const Steps = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
  border-top: 1.5px solid ${({ theme }) => theme.colors.foreground};

  .step {
    display: grid;
    grid-template-columns: minmax(240px, 5fr) 7fr;
    align-items: baseline;
    gap: 6px 40px;
    padding: clamp(18px, 2.2vw, 24px) 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    counter-increment: step;

    @media (max-width: 760px) {
      grid-template-columns: 1fr;
    }

    &__title {
      display: flex;
      align-items: baseline;
      gap: 14px;
      font-size: clamp(1.125rem, 1.7vw, 1.3125rem);
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: -0.015em;
      color: ${({ theme }) => theme.colors.foreground};

      &::before {
        content: counter(step);
        flex-shrink: 0;
        width: 1.4em;
        font-family: var(--font-geist-mono), ui-monospace, monospace;
        font-size: 0.875rem;
        font-weight: 500;
        letter-spacing: 0;
        color: ${({ theme }) => theme.colors.accent};
      }
    }

    &__text {
      max-width: 62ch;
      font-size: 1rem;
      line-height: 1.7;
      color: ${({ theme }) => theme.colors.muted};
    }
  }
`;

/* Sits in the same text column as the steps above it */
const Outcome = styled.div`
  display: grid;
  grid-template-columns: minmax(240px, 5fr) 7fr;
  gap: 0 40px;
  padding-top: clamp(18px, 2.4vw, 26px);

  p {
    grid-column: 2;
    max-width: 62ch;
    font-size: 1.0625rem;
    font-weight: 600;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.foreground};
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;

    p {
      grid-column: 1;
    }
  }
`;

const Panel = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.hex.border};
  border-radius: 2px;

  .panel {
    &__head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 6px 24px;
      padding: 20px clamp(20px, 3vw, 32px);
      border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    }

    &__label {
      font-size: 1.0625rem;
      font-weight: 700;
      letter-spacing: -0.01em;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__note {
      max-width: 62ch;
      margin-top: 6px;
      font-size: 0.9375rem;
      line-height: 1.6;
      color: ${({ theme }) => theme.colors.muted};
    }

    &__link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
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
        transition: transform 0.2s ease;
      }

      @media (hover: hover) {
        &:hover {
          text-decoration-color: ${({ theme }) => theme.colors.accent};

          svg {
            transform: translate(2px, -2px);
          }
        }
      }
    }
  }
`;

const Standards = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;

  .standard {
    display: grid;
    grid-template-columns: minmax(170px, 240px) 1fr;
    gap: 6px 32px;
    padding: 20px clamp(20px, 3vw, 32px);
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    &:last-child {
      border-bottom: none;
    }

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
    }

    &__stage {
      font-size: 1rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__name {
      display: block;
      margin-top: 4px;
      font-family: var(--font-geist-mono), ui-monospace, monospace;
      font-size: 0.8125rem;
      color: ${({ theme }) => theme.colors.muted};
    }

    &__text {
      max-width: 62ch;
      font-size: 0.9375rem;
      line-height: 1.6;
      color: ${({ theme }) => theme.colors.muted};
    }
  }
`;

const Also = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1.5px solid ${({ theme }) => theme.colors.foreground};

  .also {
    display: grid;
    grid-template-columns: minmax(240px, 5fr) 7fr;
    align-items: baseline;
    gap: 6px 40px;
    padding: clamp(18px, 2.2vw, 24px) 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    @media (max-width: 760px) {
      grid-template-columns: 1fr;
    }

    &__title {
      font-size: clamp(1.125rem, 1.7vw, 1.3125rem);
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: -0.015em;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__text {
      max-width: 62ch;
      font-size: 1rem;
      line-height: 1.7;
      color: ${({ theme }) => theme.colors.muted};
    }
  }
`;

type Row = { title: string; text: string };
type Standard = { stage: string; name: string; text: string };
type TitleLines = Array<Array<{ text: string; type?: 'normal' | 'accent' | 'muted' }>>;

export const AgentsSection: React.FC = () => {
  const t = useTranslations('Agents');
  const title = t.raw('TITLE') as TitleLines;
  const steps = t.raw('PROCESS.STEPS') as Row[];
  const standards = t.raw('STANDARDS.ITEMS') as Standard[];
  const also = t.raw('ALSO.ITEMS') as Row[];

  return (
    <SectionWrapper id="agents" title={title} sidebarText={t('SIDEBAR_LEFT')}>
      <Content>
        <Lead>{t('LEAD')}</Lead>

        <div>
          <BlockHead>
            <h3 className="block__label">{t('PROCESS.LABEL')}</h3>
            <p className="block__intro">{t('PROCESS.INTRO')}</p>
          </BlockHead>
          <Steps>
            {steps.map((step) => (
              <li className="step" key={step.title}>
                <span className="step__title">{step.title}</span>
                <span className="step__text">{step.text}</span>
              </li>
            ))}
          </Steps>
          <Outcome>
            <p>{t('PROCESS.OUTCOME')}</p>
          </Outcome>
        </div>

        <Panel>
          <div className="panel__head">
            <div>
              <h3 className="panel__label">{t('STANDARDS.LABEL')}</h3>
              <p className="panel__note">{t('STANDARDS.NOTE')}</p>
            </div>
            <a className="panel__link" href={REPO_URL} target="_blank" rel="noopener noreferrer">
              {t('STANDARDS.LINK')}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <Standards>
            {standards.map((standard) => (
              <li className="standard" key={standard.stage}>
                <div>
                  <span className="standard__stage">{standard.stage}</span>
                  <span className="standard__name">{standard.name}</span>
                </div>
                <p className="standard__text">{standard.text}</p>
              </li>
            ))}
          </Standards>
        </Panel>

        <div>
          <BlockHead>
            <h3 className="block__label">{t('ALSO.LABEL')}</h3>
          </BlockHead>
          <Also>
            {also.map((item) => (
              <li className="also" key={item.title}>
                <span className="also__title">{item.title}</span>
                <span className="also__text">{item.text}</span>
              </li>
            ))}
          </Also>
        </div>
      </Content>
    </SectionWrapper>
  );
};
