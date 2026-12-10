'use client';

import React from 'react';
import styled from 'styled-components';
import { motion, Variants } from 'framer-motion';
import { SectionWrapper } from '@/components';
import { useTranslations } from 'next-intl';
import { Project, ProjectFigure, ProjectRole } from './types';
import { ProjectCard } from './comps';

const Content = styled.div`
  width: 100%;
  max-width: 1200px;
`;

const Intro = styled.p`
  max-width: 60ch;
  margin: -16px 0 40px;
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.muted};

  @media (max-width: 480px) {
    margin: -8px 0 28px;
    font-size: 1rem;
    line-height: 1.6;
  }
`;

/* Client AI work that cannot be shown: a plain list under the cards */
const More = styled.div`
  margin-top: 20px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.hex.border};
  border-radius: 2px;

  .more {
    &__head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 4px 24px;
      padding: 18px clamp(20px, 3vw, 32px);
      border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    }

    &__label {
      font-size: 0.875rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__note {
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.muted};
    }

    &__list {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      margin: 0;
      padding: 0;
      list-style: none;

      @media (max-width: 900px) {
        grid-template-columns: 1fr;
      }
    }

    &__item {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: clamp(20px, 2.6vw, 28px) clamp(20px, 3vw, 32px);
      border-right: 1px solid ${({ theme }) => theme.colors.border};

      &:last-child {
        border-right: none;
      }

      @media (max-width: 900px) {
        border-right: none;
        border-bottom: 1px solid ${({ theme }) => theme.colors.border};

        &:last-child {
          border-bottom: none;
        }
      }
    }

    &__title {
      font-size: 1.0625rem;
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: -0.01em;
      color: ${({ theme }) => theme.colors.foreground};
    }

    &__text {
      font-size: 0.9375rem;
      line-height: 1.6;
      color: ${({ theme }) => theme.colors.muted};
    }
  }
`;

const BentoGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-flow: dense;
  gap: 20px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

type ProjectId = 'repperoni' | 'kas-pirmas' | 'strive' | 'internal-tool' | 'cyber-platform';

type ProjectBase = Omit<Project, 'description' | 'industry' | 'highlights' | 'figures' | 'figuresNote'> & {
  id: ProjectId;
};

// Role definitions for each project
const projectRoles: Record<ProjectId, ProjectRole> = {
  repperoni: {
    title: 'CO_CREATOR',
    scope: ['Product', 'AI Agent Workflow', 'Mobile', 'Backend', 'Design', 'App Store'],
    teamSize: 2,
  },
  'kas-pirmas': {
    title: 'SOLO',
    scope: ['Product', 'Mobile', 'Backend', 'Content Pipeline', 'Design', 'App Store'],
    teamSize: 1,
  },
  strive: {
    title: 'SOLO',
    scope: ['Frontend', 'Backend', 'AI', 'DevOps'],
    teamSize: 1,
  },
  'internal-tool': {
    title: 'SOLO',
    scope: ['Product', 'Frontend', 'Backend', 'Hosting', 'AI audit'],
    teamSize: 1,
  },
  'cyber-platform': {
    title: 'MAIN_ENGINEER',
    scope: ['Frontend', 'Backend', 'Reports'],
  },
};

// Each product opens with its own composed hero image; the store screens follow.
// `ground` is the image set's own background colour, sampled from its edges.

const projectsBase: ProjectBase[] = [
  {
    id: 'repperoni',
    title: 'Repperoni',
    tech: ['React Native', 'Expo', 'Supabase', 'Cloudflare Workers', 'Astro', 'AI Agents'],
    role: projectRoles.repperoni,
    size: 'large',
    ground: '#243fac',
    links: [
      { labelKey: 'VISIT_SITE', href: 'https://repperoni.com' },
      { labelKey: 'GOOGLE_PLAY', href: 'https://play.google.com/store/apps/details?id=com.repperoni' },
    ],
    images: [
      '/images/proj/repperoni_hero.png',
      '/images/proj/repperoni_screens_1.png',
      '/images/proj/repperoni_screens_2.png',
    ],
  },
  {
    id: 'strive',
    title: 'Strive',
    tech: ['Next.js', 'LangGraph', 'OpenAI', 'Stripe', 'MongoDB'],
    role: projectRoles.strive,
    size: 'large',
    ground: '#244a3b',
    links: [{ labelKey: 'VISIT_SITE', href: 'https://www.strive-learning.com' }],
    // Strive's own showcase covers (Strive/showcase-covers), re-laid out at 16:9 and rendered at 2x
    images: [
      '/images/proj/strive-cover-1.webp',
      '/images/proj/strive-cover-2.webp',
      '/images/proj/strive-cover-3.webp',
      '/images/proj/strive-cover-4.webp',
      '/images/proj/strive-cover-5.webp',
    ],
  },
  {
    id: 'kas-pirmas',
    title: 'Kas Pirmas',
    tech: ['React Native', 'Expo', 'Supabase', 'SQLite', 'Python', 'RevenueCat'],
    role: projectRoles['kas-pirmas'],
    size: 'large',
    ground: '#123d2d',
    links: [
      { labelKey: 'VISIT_SITE', href: 'https://kaspirmas.lt' },
      { labelKey: 'GOOGLE_PLAY', href: 'https://play.google.com/store/apps/details?id=lt.kurybiniskodas.ket' },
    ],
    // The first image is a cover composed for this site in the app's store style (design-src/kas-pirmas).
    images: ['/images/proj/kas-pirmas-cover.webp', '/images/proj/kas_pirmas_2.png', '/images/proj/kas_pirmas_3.png'],
  },
  {
    // A client's internal tool. The firm is not named and no real screen or figure is shown:
    // the covers are rebuilt in English with invented data (design-src/internal-tool).
    id: 'internal-tool',
    title: 'Internal tool',
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AWS'],
    role: projectRoles['internal-tool'],
    size: 'large',
    ground: '#0d2538',
    images: [
      '/images/proj/tool-cover-1.webp',
      '/images/proj/tool-cover-2.webp',
      '/images/proj/tool-cover-3.webp',
      '/images/proj/tool-cover-4.webp',
    ],
  },
  {
    // Client under NDA: no name, no screens. The card shows figures in place of screens.
    id: 'cyber-platform',
    title: 'Cyber-risk platform',
    tech: ['TypeScript', 'React', 'Apollo GraphQL', 'Node.js', 'AWS Fargate', 'Cypress'],
    role: projectRoles['cyber-platform'],
    size: 'large',
  },
];

// Animation variants
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

export const WorkSection: React.FC = () => {
  const t = useTranslations('Work');
  const title = t.raw('TITLE') as Array<Array<{ text: string; type?: 'normal' | 'accent' | 'muted' }>>;
  const projects: Project[] = projectsBase.map((p) => ({
    ...p,
    title: p.id === 'cyber-platform' || p.id === 'internal-tool' ? t(`PROJECTS.${p.id}.TITLE`) : p.title,
    description: t(`PROJECTS.${p.id}.DESCRIPTION`),
    industry: t(`PROJECTS.${p.id}.INDUSTRY`),
    highlights: (t.raw(`PROJECTS.${p.id}.HIGHLIGHTS`) as unknown as string[]) || [],
    ...(p.id === 'cyber-platform'
      ? {
          figures: t.raw('PROJECTS.cyber-platform.FIGURES') as unknown as ProjectFigure[],
          figuresNote: t('PROJECTS.cyber-platform.NDA'),
        }
      : {}),
  }));

  return (
    <SectionWrapper
      id="work"
      title={title}
      sidebarText={t('SIDEBAR_LEFT')}
      alternate
    >
      <Content>
        <Intro>{t('INTRO')}</Intro>
        <BentoGrid
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={gridVariants}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </BentoGrid>

        <More>
          <div className="more__head">
            <span className="more__label">{t('MORE.LABEL')}</span>
            <span className="more__note">{t('MORE.NOTE')}</span>
          </div>
          <ul className="more__list">
            {(t.raw('MORE.ITEMS') as unknown as Array<{ title: string; text: string }>).map((item) => (
              <li className="more__item" key={item.title}>
                <span className="more__title">{item.title}</span>
                <span className="more__text">{item.text}</span>
              </li>
            ))}
          </ul>
        </More>
      </Content>
    </SectionWrapper>
  );
};
