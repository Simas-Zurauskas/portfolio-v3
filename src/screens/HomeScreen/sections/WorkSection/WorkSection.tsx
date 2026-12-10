'use client';

import React from 'react';
import styled from 'styled-components';
import { motion, Variants } from 'framer-motion';
import { SectionWrapper } from '@/components';
import { useTranslations } from 'next-intl';
import { Project, ProjectRole } from './types';
import { ProjectCard } from './comps';

const Content = styled.div`
  width: 100%;
  max-width: 1200px;
`;

const Disclaimer = styled.p`
  font-size: 0.8rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
  margin: 8px 0 16px;
  max-width: 600px;
`;

const Industries = styled.details`
  margin-top: 32px;
  max-width: 900px;

  summary {
    width: fit-content;
    padding: 10px 0;
    font-weight: 600;
    cursor: pointer;
  }

  .work-industries {
    &__chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    &__chip {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 8px 12px;
      font-size: 0.65rem;
      font-weight: 650;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${({ theme }) => theme.colors.muted};
      background: ${({ theme }) => theme.colors.surface};
      border: 1px solid ${({ theme }) => theme.colors.border};
      border-radius: 2px;
      white-space: nowrap;
      transition:
        transform 0.2s ease,
        border-color 0.2s ease,
        background 0.2s ease,
        color 0.2s ease,
        box-shadow 0.2s ease;

      @media (hover: hover) {
        &:hover {
          border-color: ${({ theme }) => theme.hex.foreground}22;
          color: ${({ theme }) => theme.colors.foreground};
          transform: translateY(-1px);
        }
      }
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

type ProjectId = 'repperoni' | 'kas-pirmas' | 'strive' | 'withinly' | 'mcr' | 'dara' | 'uk-tax' | 'circle-of-trust';

type ProjectBase = Omit<Project, 'description' | 'industry' | 'highlights'> & { id: ProjectId };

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
  withinly: {
    title: 'TECH_LEAD',
    scope: ['Frontend', 'Backend', 'AI', 'DevOps'],
    teamSize: 2,
  },
  mcr: {
    title: 'SOLO',
    scope: ['Mobile', 'Backend', 'CMS', 'App Store'],
    teamSize: 1,
  },
  dara: {
    title: 'SOLO',
    scope: ['Frontend', 'AI Integration'],
    teamSize: 1,
  },
  'uk-tax': {
    title: 'AI_ENGINEER',
    scope: ['Frontend AI', 'Backend AI'],
    teamSize: 1,
  },
  'circle-of-trust': {
    title: 'MOBILE_LEAD',
    scope: ['Mobile Frontend'],
    teamSize: 2,
  },
};

const projectsBase: ProjectBase[] = [
  {
    id: 'repperoni',
    title: 'Repperoni',
    tech: ['React Native', 'Expo', 'Supabase', 'Cloudflare Workers', 'Astro', 'AI Agents'],
    role: projectRoles.repperoni,
    size: 'large',
    link: 'https://repperoni.com',
    images: [
      '/images/proj/repperoni_screens_1.png',
      '/images/proj/repperoni_hero.png',
      '/images/proj/repperoni_screens_2.png',
    ],
  },
  {
    id: 'strive',
    title: 'Strive Learning',
    tech: ['Next.js', 'LangGraph', 'OpenAI', 'Stripe', 'MongoDB'],
    role: projectRoles.strive,
    size: 'large',
    link: 'https://www.strive-learning.com',
    images: [
      '/images/proj/strive_1.png',
      '/images/proj/strive_2.png',
      '/images/proj/strive_3.png',
      '/images/proj/strive_4.png',
      '/images/proj/strive_5.png',
      '/images/proj/strive_6.png',
    ],
  },
  {
    id: 'kas-pirmas',
    title: 'Kas Pirmas',
    tech: ['React Native', 'Expo', 'Supabase', 'SQLite', 'Python', 'RevenueCat'],
    role: projectRoles['kas-pirmas'],
    size: 'large',
    link: 'https://kaspirmas.lt',
    images: ['/images/proj/kas_pirmas_1.png', '/images/proj/kas_pirmas_2.png', '/images/proj/kas_pirmas_3.png'],
  },
  {
    id: 'withinly',
    title: 'Withinly',
    tech: ['Next.js', 'LangGraph', 'OpenAI', 'Pinecone', 'Stripe'],
    role: projectRoles.withinly,
    size: 'wide',
    link: 'https://withinly.app',
    images: ['/images/proj/withinly_1.png', '/images/proj/withinly_2.png', '/images/proj/withinly_3.png'],
  },
  {
    id: 'mcr',
    title: "Manchester's Finest",
    tech: ['React Native', 'Expo', 'MongoDB', 'RevenueCat'],
    role: projectRoles.mcr,
    images: ['/images/proj/mcr_phone.png'],
  },
  {
    id: 'dara',
    title: 'Dara Intellitech',
    tech: ['Next.js', 'Puppeteer', 'LangGraph', 'TypeScript'],
    role: projectRoles.dara,
    images: ['/images/proj/dara_1.png'],
  },
  {
    id: 'uk-tax',
    title: 'WiseMind AI',
    tech: ['Next.js', 'LangGraph', 'OpenAI', 'MongoDB', 'Stripe'],
    role: projectRoles['uk-tax'],
    size: 'wide',
    link: 'https://app.wisemindai.co.uk',
    images: ['/images/proj/wise_mind_1.png'],
  },
  {
    id: 'circle-of-trust',
    title: 'Circle of Trust',
    tech: ['React Native', 'GraphQL', 'Firebase', 'Branch.io'],
    role: projectRoles['circle-of-trust'],
    size: 'large',
    images: ['/images/proj/cot_4.png', '/images/proj/cot_1.png', '/images/proj/cot_2.png', '/images/proj/cot_3.png'],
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
    description: t(`PROJECTS.${p.id}.DESCRIPTION`),
    industry: t(`PROJECTS.${p.id}.INDUSTRY`),
    highlights: (t.raw(`PROJECTS.${p.id}.HIGHLIGHTS`) as unknown as string[]) || [],
  }));
  const industries = (t.raw('INDUSTRIES.ITEMS') as unknown as Array<{ label: string; featured?: boolean }>) || [];

  return (
    <SectionWrapper
      id="work"
      index="02"
      title={title}
      sidebarText={t('SIDEBAR_LEFT')}
      alternate
    >
      <Content>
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

        <Industries>
          <summary>{t('INDUSTRIES.TITLE')}</summary>
          <Disclaimer>{t('DISCLAIMER')}</Disclaimer>
          <div className="work-industries__chips">
            {industries.map((item) => (
              <span key={item.label} className="work-industries__chip">
                {item.label}
              </span>
            ))}
          </div>
        </Industries>
      </Content>
    </SectionWrapper>
  );
};
