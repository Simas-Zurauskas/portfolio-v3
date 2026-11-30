'use client';

import React from 'react';
import styled from 'styled-components';
import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components';
import { Service } from './types';
import { ServiceItemWithParallax } from './comps';

const Content = styled.div`
  width: 100%;
  max-width: 1100px;
`;

const ServicesList = styled.div`
  display: flex;
  flex-direction: column;
`;

type ServiceI18nKey = 'AI' | 'CONSULTING' | 'INTERNAL' | 'MOBILE' | 'EXISTING';

const servicesBase: Array<{
  key: ServiceI18nKey;
  index: Service['index'];
  tech: Service['tech'];
  projectCount?: Service['projectCount'];
}> = [
  { key: 'AI', index: '01', tech: ['LangGraph', 'OpenAI', 'Anthropic', 'RAG'], projectCount: 8 },
  { key: 'CONSULTING', index: '02', tech: ['Claude Code', 'Codex', 'Playwright'] },
  { key: 'INTERNAL', index: '03', tech: ['React', 'Node.js', 'PostgreSQL', 'MongoDB'] },
  { key: 'MOBILE', index: '04', tech: ['Next.js', 'React Native', 'Expo', 'AWS'] },
  { key: 'EXISTING', index: '05', tech: ['TypeScript', 'Node.js', 'GitHub Actions'] },
];

export const ServicesSection: React.FC = () => {
  const t = useTranslations('Services');

  const title = t.raw('TITLE') as Array<Array<{ text: string; type?: 'normal' | 'accent' | 'muted' }>>;

  const services: Service[] = servicesBase.map((s) => ({
    ...s,
    title: t(`ITEMS.${s.key}.TITLE`),
    description: t(`ITEMS.${s.key}.DESCRIPTION`),
  }));

  return (
    <SectionWrapper
      id="services"
      index="01"
      title={title}
      sidebarText={t('SIDEBAR_LEFT')}
    >
      <Content>
        <ServicesList>
          {services.map((service) => (
            <ServiceItemWithParallax key={service.index} service={service} />
          ))}
        </ServicesList>
      </Content>
    </SectionWrapper>
  );
};
