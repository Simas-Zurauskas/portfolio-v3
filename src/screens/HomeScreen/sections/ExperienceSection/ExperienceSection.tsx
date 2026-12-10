'use client';

import React from 'react';
import styled from 'styled-components';
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components';

const Content = styled.div`
  width: 100%;
  max-width: 1200px;
`;

const Roles = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1.5px solid ${({ theme }) => theme.colors.foreground};

  .role {
    display: grid;
    grid-template-columns: minmax(180px, 260px) 1fr;
    gap: 12px 40px;
    padding: clamp(24px, 3vw, 36px) 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    @media (max-width: 760px) {
      grid-template-columns: 1fr;
    }

    &__date {
      padding-top: 5px;
      font-family: var(--font-geist-mono), ui-monospace, monospace;
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.muted};
      font-variant-numeric: tabular-nums;

      @media (max-width: 760px) {
        padding-top: 0;
      }
    }

    &__title {
      font-size: clamp(1.25rem, 2.2vw, 1.625rem);
      font-weight: 800;
      line-height: 1.2;
      letter-spacing: -0.02em;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__company {
      margin-top: 6px;
      font-size: 0.9375rem;
      color: ${({ theme }) => theme.colors.muted};

      strong {
        font-weight: 600;
        color: ${({ theme }) => theme.colors.foreground};
      }
    }

    &__points {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin: 16px 0 0;
      padding: 0;
      list-style: none;
    }

    &__point {
      position: relative;
      max-width: 68ch;
      padding-left: 18px;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: ${({ theme }) => theme.colors.muted};

      &::before {
        content: '';
        position: absolute;
        top: 0.7em;
        left: 0;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: ${({ theme }) => theme.colors.accent};
      }
    }
  }
`;

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px 40px;
  margin: clamp(28px, 4vw, 44px) 0 0;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }

  .fact {
    &__label {
      margin-bottom: 8px;
      font-size: 0.875rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__text {
      max-width: 44ch;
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

type Role = { role: string; company: string; meta: string; date: string; points: string[] };
type TitleLines = Array<Array<{ text: string; type?: 'normal' | 'accent' | 'muted' }>>;

export const ExperienceSection: React.FC = () => {
  const t = useTranslations('Experience');
  const title = t.raw('TITLE') as TitleLines;
  const roles = t.raw('ROLES') as Role[];

  return (
    <SectionWrapper id="experience" title={title} sidebarText={t('SIDEBAR_LEFT')} alternate>
      <Content>
        <Roles>
          {roles.map((role) => (
            <li className="role" key={`${role.role}-${role.date}`}>
              <span className="role__date">{role.date}</span>
              <div>
                <h3 className="role__title">{role.role}</h3>
                <p className="role__company">
                  <strong>{role.company}</strong> · {role.meta}
                </p>
                <ul className="role__points">
                  {role.points.map((point) => (
                    <li className="role__point" key={point}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </Roles>

        <Facts>
          <div>
            <dt className="fact__label">{t('RANGE.LABEL')}</dt>
            <dd className="fact__text">{t('RANGE.TEXT')}</dd>
          </div>
          <div>
            <dt className="fact__label">{t('STACK.LABEL')}</dt>
            <dd className="fact__text">{t('STACK.TEXT')}</dd>
          </div>
          <div>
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
        </Facts>
      </Content>
    </SectionWrapper>
  );
};
