import styled, { createGlobalStyle } from 'styled-components';

// A modern Harvard layout in the website's type and colours (wiki-port/ui/pf-me.md): centred name, one
// contact block, ruled capital section headings, the role in bold with its date on the right,
// plain bullets. Ink and greys only; the site keeps its teal for focus and feedback.
const cv = {
  page: '#ffffff',
  ink: '#151619',
  secondary: '#52555d',
  rule: '#d5d7dc',
} as const;

// --cv-font holds the family name next/font generates for the CV's own Hanken Grotesk files.
const FONT_STACK = `var(--cv-font), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;

// A4 page margins: top and sides, then the bottom, which also holds the running footer.
// The on-screen sheet uses the same values as padding, so text wraps on screen exactly as
// it does in the exported PDF.
export const PRINT_MARGIN = '13mm 14mm 15mm';
const FOOTER_SIZE = '7.5pt';

// The page box and its running footer. Chrome draws @page margin boxes from version 131, in the
// exported PDF and in the print dialog (when the dialog's own headers and footers are off).
export const PrintPage = createGlobalStyle<{ $font: string; $name: string; $page: [string, string] }>`
  :root {
    --cv-font: ${({ $font }) => $font};
  }

  @page {
    size: A4;
    margin: ${PRINT_MARGIN};

    @bottom-left {
      content: '${({ $name }) => $name}';
      font: 400 ${FOOTER_SIZE} ${FONT_STACK};
      color: ${cv.secondary};
      vertical-align: middle;
    }
    @bottom-right {
      content: '${({ $page }) => $page[0]}' counter(page) '${({ $page }) => $page[1]}' counter(pages);
      font: 400 ${FOOTER_SIZE} ${FONT_STACK};
      color: ${cv.secondary};
      vertical-align: middle;
    }
  }

  @media print {
    html,
    body {
      background: ${cv.page} !important;
      margin: 0;
    }
    body {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
`;

// ─── The tool around the sheet (screen only) ───────────────────

export const PageWrapper = styled.div`
  min-height: 100vh;
  background: #f3f4f6;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  font-family: ${FONT_STACK};

  @media print {
    min-height: 0;
    padding: 0;
    background: none;
    display: block;
  }
`;

export const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  align-items: center;

  @media print {
    display: none;
  }
`;

export const VariantButton = styled.button<{ $active?: boolean }>`
  min-height: 40px;
  padding: 8px 16px;
  background: ${({ $active }) => ($active ? cv.ink : cv.page)};
  color: ${({ $active }) => ($active ? cv.page : cv.ink)};
  border: 1px solid ${({ $active }) => ($active ? cv.ink : cv.rule)};
  border-radius: 99px;
  font: 500 14px/1 ${FONT_STACK};
  cursor: pointer;

  &:hover {
    border-color: ${cv.ink};
  }
  &:focus-visible {
    outline: 2px solid #007967;
    outline-offset: 2px;
  }
`;

export const PrintButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  margin-left: 8px;
  padding: 8px 20px;
  background: ${cv.ink};
  color: ${cv.page};
  border-radius: 99px;
  font: 500 14px/1 ${FONT_STACK};
  text-decoration: none;

  &[aria-disabled='true'] {
    opacity: 0.6;
    pointer-events: none;
  }
  &:focus-visible {
    outline: 2px solid #007967;
    outline-offset: 2px;
  }
  svg {
    width: 16px;
    height: 16px;
  }
`;

export const ExportNote = styled.p`
  margin: -12px 0 0;
  font: 400 13px/1.4 ${FONT_STACK};
  color: ${cv.secondary};

  @media print {
    display: none;
  }
`;

// ─── The sheet ─────────────────────────────────────────────────

export const CVContainer = styled.div`
  width: 210mm;
  min-height: 297mm;
  background: ${cv.page};
  box-shadow:
    0 1px 3px rgba(0, 0, 0, 0.06),
    0 8px 32px rgba(0, 0, 0, 0.06);
  padding: ${PRINT_MARGIN};
  font-family: ${FONT_STACK};
  font-size: 13.5px;
  line-height: 1.46;
  color: ${cv.ink};
  font-variant-numeric: tabular-nums;

  * {
    font-family: ${FONT_STACK};
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  @media print {
    width: auto;
    min-height: 0;
    padding: 0;
    box-shadow: none;
  }
`;

export const Header = styled.header`
  text-align: center;
`;

export const Name = styled.h1`
  font-size: 28px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: ${cv.ink};
  margin: 0;
`;

export const Title = styled.h2`
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  color: ${cv.secondary};
  margin: 4px 0 0;
`;

// Two centred rows, how to reach me and where to look, separated by middle dots.
export const ContactBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  margin: 10px 0 22px;
  font-size: 13px;
  color: ${cv.secondary};
`;

export const ContactRow = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
`;

export const ContactItem = styled.span`
  & + &::before {
    content: '·';
    margin: 0 9px;
    color: ${cv.secondary};
  }
`;

export const Section = styled.section`
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const SectionTitle = styled.h3`
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
  color: ${cv.ink};
  text-transform: uppercase;
  /* Wider tracking makes PDF text extraction split the heading into single letters. */
  letter-spacing: 0.04em;
  margin: 0 0 9px;
  padding-bottom: 4px;
  border-bottom: 1px solid ${cv.ink};
  break-after: avoid;
`;

export const SectionNote = styled.p`
  font-size: 13px;
  color: ${cv.secondary};
  text-wrap: pretty;
  margin: 0 0 9px;

  a {
    color: ${cv.ink};
    white-space: nowrap;
  }
`;

export const Summary = styled.p`
  text-wrap: pretty;
  margin: 0;
`;

// ─── Skills ────────────────────────────────────────────────────

export const SkillsContainer = styled.div``;

export const SkillCategory = styled.div`
  margin-bottom: 2px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const SkillLabel = styled.span`
  font-weight: 600;
`;

export const SkillList = styled.span``;

// ─── Experience ────────────────────────────────────────────────

export const ExperienceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ExperienceItem = styled.div``;

// Name and meta rows share one baseline, which also keeps PDF text extraction in reading order.
export const ExperienceHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  break-after: avoid;
`;

export const ExperienceRole = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: ${cv.ink};
  margin: 0;
`;

export const ExperienceDate = styled.span`
  font-size: 13px;
  color: ${cv.secondary};
  white-space: nowrap;
`;

export const ExperienceCompany = styled.p`
  font-size: 13px;
  color: ${cv.secondary};
  margin: 0 0 4px;
  break-after: avoid;
`;

export const ExperiencePoints = styled.ul`
  margin: 0;
  padding: 0 0 0 14px;
  list-style: none;
`;

export const ExperiencePoint = styled.li`
  text-wrap: pretty;
  margin-bottom: 3px;
  position: relative;
  /* A bullet moves to the next page whole. Check where page 1 ends: a role should not split. */
  break-inside: avoid;

  &::before {
    content: '•';
    position: absolute;
    left: -12px;
    color: ${cv.secondary};
  }
  &:last-child {
    margin-bottom: 0;
  }
`;

// ─── Own products and agent skills ─────────────────────────────

export const ProjectsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ProjectItem = styled.div`
  break-inside: avoid;
`;

export const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 1px;
`;

export const ProjectName = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: ${cv.ink};
  margin: 0;
`;

export const ProjectLink = styled.a`
  margin-left: 9px;
  font-size: 12.5px;
  font-weight: 400;
  color: ${cv.secondary} !important;
`;

export const ProjectMeta = styled.span`
  font-size: 13px;
  color: ${cv.secondary};
  white-space: nowrap;
`;

export const ProjectDesc = styled.p`
  text-wrap: pretty;
  margin: 0;
`;

// ─── Education and languages ───────────────────────────────────

export const EducationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const EducationItem = styled.div`
  display: flex;
  align-items: baseline;
  gap: 9px;
`;

export const EducationTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: ${cv.ink};
  margin: 0;
  white-space: nowrap;
`;

export const EducationMeta = styled.p`
  font-size: 13px;
  color: ${cv.secondary};
  margin: 0;
`;

export const LanguagesContainer = styled.div``;
