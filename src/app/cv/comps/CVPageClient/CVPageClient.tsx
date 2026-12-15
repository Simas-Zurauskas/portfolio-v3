'use client';

import React, { useState } from 'react';
import { Download } from 'lucide-react';

import { cvFont } from '../../fonts/cvFont';

import type { CVLang, ProjectEntry } from './types';
import { cvByLang, cvLangs } from './cvData';
import {
  CVContainer,
  ContactBar,
  ContactItem,
  ContactRow,
  Controls,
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
  ExportNote,
  Header,
  LanguagesContainer,
  Name,
  PageWrapper,
  PrintButton,
  PrintPage,
  ProjectDesc,
  ProjectHeader,
  ProjectItem,
  ProjectLink,
  ProjectMeta,
  ProjectName,
  ProjectsList,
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

type Props = { initialLang?: CVLang };

export const CVPageClient: React.FC<Props> = ({ initialLang = 'en' }) => {
  const [lang, setLang] = useState<CVLang>(initialLang);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const cv = cvByLang[lang];
  const fileName = lang === 'en' ? 'Simas-Zurauskas-CV.pdf' : 'Simas-Zurauskas-CV-LT.pdf';

  // The PDF is rendered on the dev server by headless Chrome (src/app/cv/pdf/route.ts), so every
  // export has the same page box, footer, fonts and file name, whatever browser asks for it.
  const downloadPdf = async () => {
    setExporting(true);
    setExportError(null);
    try {
      const res = await fetch(`/cv/pdf?lang=${lang}`);
      if (!res.ok) throw new Error(await res.text());
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setExportError(error instanceof Error ? error.message : 'The PDF could not be made.');
    } finally {
      setExporting(false);
    }
  };

  const sections = {
    summary: (
      <Section>
        <SectionTitle>{cv.labels.summary}</SectionTitle>
        <Summary>{cv.summary}</Summary>
      </Section>
    ),
    skills: (
      <Section>
        <SectionTitle>{cv.labels.skills}</SectionTitle>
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
        <SectionTitle>{cv.labels.experience}</SectionTitle>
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
        <SectionTitle>{cv.labels.projects}</SectionTitle>
        <ProjectsList>
          {cv.projects.map((p) => (
            <ProjectBlock key={p.name} project={p} />
          ))}
        </ProjectsList>
      </Section>
    ),
    systems: (
      <Section>
        <SectionTitle>{cv.labels.systems}</SectionTitle>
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
        <SectionTitle>{cv.labels.education}</SectionTitle>
        <EducationList>
          {cv.education.map((e) => (
            <EducationItem key={`${e.title}-${e.meta}`}>
              <EducationTitle>{e.title}</EducationTitle>
              <EducationMeta>{e.meta}</EducationMeta>
            </EducationItem>
          ))}
          <LanguagesContainer>{cv.languages}</LanguagesContainer>
        </EducationList>
      </Section>
    ),
  };

  return (
    <PageWrapper>
      <PrintPage $font={cvFont.style.fontFamily} $name={cv.header.name} $page={cv.labels.page} />
      <Controls>
        {cvLangs.map((l) => (
          <VariantButton
            key={l.id}
            lang={l.id}
            $active={lang === l.id}
            aria-pressed={lang === l.id}
            onClick={() => setLang(l.id)}
          >
            {l.label}
          </VariantButton>
        ))}
        <PrintButton
          href={`/cv/pdf?lang=${lang}`}
          onClick={(e) => {
            e.preventDefault();
            void downloadPdf();
          }}
          aria-disabled={exporting}
        >
          <Download aria-hidden />
          {exporting ? 'Making PDF…' : 'Download PDF'}
        </PrintButton>
      </Controls>
      {exportError && <ExportNote role="alert">{exportError}</ExportNote>}

      <CVContainer data-cv lang={cv.lang}>
        {/* Header */}
        <Header>
          <Name>{cv.header.name}</Name>
          <Title>{cv.header.title}</Title>
        </Header>

        {/* Contact */}
        <ContactBar>
          <ContactRow>
            <ContactItem>
              <span>{cv.contact.location}</span>
            </ContactItem>
            <ContactItem>
              <a href={`mailto:${cv.contact.email}`}>{cv.contact.email}</a>
            </ContactItem>
          </ContactRow>
          <ContactRow>
            <ContactItem>
              <a href={cv.contact.websiteUrl}>{cv.contact.websiteLabel}</a>
            </ContactItem>
            <ContactItem>
              <a href={cv.contact.linkedinUrl}>{cv.contact.linkedinLabel}</a>
            </ContactItem>
            <ContactItem>
              <a href={cv.contact.githubUrl}>{cv.contact.githubLabel}</a>
            </ContactItem>
          </ContactRow>
        </ContactBar>

        {sections.summary}
        {sections.skills}
        {sections.experience}
        {sections.projects}
        {sections.systems}
        {sections.education}
      </CVContainer>
    </PageWrapper>
  );
};
