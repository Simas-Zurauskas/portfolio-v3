'use client';

import React, { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Printer, Mail, Globe, MapPin, Linkedin, Github, Phone } from 'lucide-react';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

import type { ProjectEntry, SectionId, VariantId } from './types';
import { cvVariants, variants } from './cvData';
import {
  ContactBar,
  ContactItem,
  ContactRow,
  Controls,
  CVContainer,
  EducationItem,
  EducationList,
  EducationMeta,
  EducationTitle,
  ExperienceCompany,
  ExperienceDate,
  ExperienceHeader,
  ExperienceItem,
  ExperienceList,
  ExperiencePoint,
  ExperiencePoints,
  ExperienceRole,
  Header,
  LanguagesContainer,
  Name,
  PageWrapper,
  PrintButton,
  ProjectDesc,
  ProjectHeader,
  ProjectItem,
  ProjectLink,
  ProjectMeta,
  ProjectName,
  ProjectsList,
  PRINT_MARGIN,
  Section,
  SectionNote,
  SectionTitle,
  SkillCategory,
  SkillLabel,
  SkillList,
  SkillsContainer,
  Summary,
  Title,
  VariantButton,
} from './styles';

const ProjectBlock: React.FC<{ project: ProjectEntry }> = ({ project }) => (
  <ProjectItem>
    <ProjectHeader>
      <ProjectName>
        {project.name}
        {project.linkUrl && project.linkLabel && <ProjectLink href={project.linkUrl}>{project.linkLabel}</ProjectLink>}
      </ProjectName>
      <ProjectMeta>{project.meta}</ProjectMeta>
    </ProjectHeader>
    <ProjectDesc>{project.description}</ProjectDesc>
  </ProjectItem>
);

const DEFAULT_ORDER: SectionId[] = ['summary', 'skills', 'experience', 'projects', 'systems', 'education'];

export const CVPageClient: React.FC = () => {
  const cvRef = useRef<HTMLDivElement>(null);
  const [activeVariant, setActiveVariant] = useState<VariantId>('general');
  const cv = cvVariants[activeVariant];

  const handlePrint = useReactToPrint({
    contentRef: cvRef,
    // Also the PDF's Title field, so every copy carries the same name.
    documentTitle: 'Simas-Zurauskas-CV',
    // Layout rules for print live in styles.ts (@media print). Only the page box is set here.
    pageStyle: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
      @page {
        size: A4;
        margin: ${PRINT_MARGIN};
      }
      @media print {
        html,
        body {
          background: #ffffff !important;
        }
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        }
      }
    `,
  });

  const sections: Record<SectionId, React.ReactNode> = {
    summary: (
      <Section>
        <SectionTitle>Summary</SectionTitle>
        <Summary>{cv.summary}</Summary>
      </Section>
    ),
    skills: (
      <Section>
        <SectionTitle>Skills</SectionTitle>
        <SkillsContainer>
          {cv.skills.map((group) => (
            <SkillCategory key={group.category}>
              <SkillLabel>{group.category}: </SkillLabel>
              <SkillList>{group.items.join(', ')}</SkillList>
            </SkillCategory>
          ))}
        </SkillsContainer>
      </Section>
    ),
    experience: (
      <Section>
        <SectionTitle>Experience</SectionTitle>
        <ExperienceList>
          {cv.experience.map((e) => (
            <ExperienceItem key={`${e.company}-${e.role}-${e.date}`}>
              <ExperienceHeader>
                <ExperienceRole>{e.role}</ExperienceRole>
                <ExperienceDate>{e.date}</ExperienceDate>
              </ExperienceHeader>
              <ExperienceCompany>{e.company}</ExperienceCompany>
              <ExperiencePoints>
                {e.points.map((p) => (
                  <ExperiencePoint key={p}>{p}</ExperiencePoint>
                ))}
              </ExperiencePoints>
            </ExperienceItem>
          ))}
        </ExperienceList>
      </Section>
    ),
    projects: (
      <Section>
        <SectionTitle>{cv.projects.length > 1 ? 'Own products' : 'Own product'}</SectionTitle>
        <ProjectsList>
          {cv.projects.map((p) => (
            <ProjectBlock key={p.name} project={p} />
          ))}
        </ProjectsList>
      </Section>
    ),
    systems: (
      <Section>
        <SectionTitle>How I work with agents</SectionTitle>
        {cv.systemsNote && (
          <SectionNote>
            {cv.systemsNote}
            {cv.systemsLinkUrl && cv.systemsLinkLabel && (
              <>
                {' '}
                <a href={cv.systemsLinkUrl}>{cv.systemsLinkLabel}</a>
              </>
            )}
          </SectionNote>
        )}
        <ProjectsList>
          {cv.systems.map((p) => (
            <ProjectBlock key={p.name} project={p} />
          ))}
        </ProjectsList>
      </Section>
    ),
    education: (
      <Section>
        <SectionTitle>Education and languages</SectionTitle>
        <EducationList>
          {cv.education.map((e) => (
            <EducationItem key={`${e.title}-${e.meta}`}>
              <EducationTitle>{e.title}</EducationTitle>
              <EducationMeta>{e.meta}</EducationMeta>
            </EducationItem>
          ))}
          <LanguagesContainer>{cv.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</LanguagesContainer>
        </EducationList>
      </Section>
    ),
  };

  return (
    <PageWrapper>
      <Controls>
        {variants.map((v) => (
          <VariantButton key={v.id} $active={activeVariant === v.id} onClick={() => setActiveVariant(v.id)}>
            {v.label}
          </VariantButton>
        ))}
        <PrintButton onClick={() => handlePrint()}>
          <Printer />
          Print / Save PDF
        </PrintButton>
      </Controls>

      <CVContainer ref={cvRef}>
        {/* Header */}
        <Header>
          <Name>{cv.header.name}</Name>
          <Title>{cv.header.title}</Title>
        </Header>

        {/* Contact */}
        <ContactBar>
          <ContactRow>
            <ContactItem>
              <MapPin />
              <span>{cv.contact.location}</span>
            </ContactItem>
            <ContactItem>
              <Mail />
              <a href={`mailto:${cv.contact.email}`}>{cv.contact.email}</a>
            </ContactItem>
            {cv.contact.phone && (
              <ContactItem>
                <Phone />
                <a href={`tel:${cv.contact.phone.replaceAll(' ', '')}`}>{cv.contact.phone}</a>
              </ContactItem>
            )}
          </ContactRow>
          <ContactRow>
            <ContactItem>
              <Globe />
              <a href={cv.contact.websiteUrl}>{cv.contact.websiteLabel}</a>
            </ContactItem>
            <ContactItem>
              <Linkedin />
              <a href={cv.contact.linkedinUrl}>{cv.contact.linkedinLabel}</a>
            </ContactItem>
            <ContactItem>
              <Github />
              <a href={cv.contact.githubUrl}>{cv.contact.githubLabel}</a>
            </ContactItem>
          </ContactRow>
        </ContactBar>

        {(cv.sections ?? DEFAULT_ORDER).map((id) => (
          <React.Fragment key={id}>{sections[id]}</React.Fragment>
        ))}
      </CVContainer>
    </PageWrapper>
  );
};
