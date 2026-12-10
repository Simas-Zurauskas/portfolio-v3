'use client';

import React from 'react';
import styled from 'styled-components';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, User, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Project, CardSize } from '../types';
import { ImageSlider } from './ImageSlider';

interface StyledCardProps {
  $size?: CardSize;
}

const getGridSpan = (size?: CardSize) => {
  switch (size) {
    case 'large':
      return `
        grid-column: span 5;
        grid-row: span 1;
      `;
    case 'wide':
      return `
        grid-column: span 3;
      `;
    case 'tall':
      return `
        grid-column: span 2;
        grid-row: span 2;
      `;
    default:
      // regular cards span 2 columns
      return `
        grid-column: span 2;
      `;
  }
};

const Card = styled(motion.article)<StyledCardProps>`
  position: relative;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.hex.border};
  border-radius: 2px;
  overflow: hidden;
  /* Clear the fixed nav when a link scrolls to this card. A card that has not been revealed yet
     still sits 70px lower (its own and the section's entrance offsets), so the margin covers both. */
  scroll-margin-top: 140px;
  transition: border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);

  ${({ $size }) => getGridSpan($size)}

  /* Large card, desktop: the text sits under the image in two columns.
     Left: what it is, the role and the links. Right: the account of the work. */
  @media (min-width: 1025px) {
    &[data-size='large'] .project-card__content {
      display: grid;
      grid-template-columns: minmax(240px, 4fr) 8fr;
      grid-template-areas:
        'header desc'
        'role desc'
        'footer high'
        'footer tech';
      align-items: start;
      gap: 14px clamp(32px, 5vw, 64px);
      padding: 36px 40px 40px;
    }

    &[data-size='large'] .project-card__header {
      grid-area: header;
    }

    &[data-size='large'] .project-card__title {
      font-size: 2rem;
      letter-spacing: -0.03em;
    }

    &[data-size='large'] .project-card__role {
      grid-area: role;
      padding: 0;
      border-bottom: none;
    }

    &[data-size='large'] .project-card__footer {
      grid-area: footer;
      align-self: end;
      margin-top: 8px;
      padding-top: 0;
      border-top: none;
    }

    &[data-size='large'] .project-card__description {
      grid-area: desc;
      max-width: 64ch;
      font-size: 1.0625rem;
      line-height: 1.7;
    }

    &[data-size='large'] .project-card__highlights {
      grid-area: high;
      margin-top: 4px;
    }

    &[data-size='large'] .project-card__tech {
      grid-area: tech;
      margin-top: 0;
      padding-top: 4px;
    }
  }

  /* 4-column grid window: a span-5 card would create a phantom 0px implicit track */
  @media (max-width: 1200px) and (min-width: 1025px) {
    grid-column: ${({ $size }) => ($size === 'large' ? 'span 4' : 'span 2')};
  }

  @media (max-width: 1024px) {
    grid-column: ${({ $size }) => ($size === 'large' ? 'span 3' : $size === 'wide' ? 'span 2' : 'span 1')};
    grid-row: span 1;
    display: flex;
    flex-direction: column;
  }

  @media (max-width: 768px) {
    grid-column: ${({ $size }) => ($size === 'large' || $size === 'wide' ? 'span 2' : 'span 1')};
  }

  @media (max-width: 600px) {
    grid-column: span 1;
    grid-row: span 1;
    display: flex;
    flex-direction: column;
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${({ theme }) => theme.hex.muted};
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);

      .project-card__image {
        transform: scale(1.05);
      }
    }
  }

  .project-card {
    &__image-container {
      position: relative;
      width: 100%;
      aspect-ratio: ${({ $size }) => ($size === 'large' ? '16/10' : $size === 'tall' ? '16/12' : '16/9')};
      background: ${({ theme }) => theme.colors.surfaceAlt};
      overflow: hidden;
      border-bottom: 1px solid ${({ theme }) => theme.colors.border};

      /* A large card opens with its intro image across the full width */
      ${({ $size }) =>
        $size === 'large' &&
        `
        aspect-ratio: 16/9;
      `}

      /* Grid pattern background */
      &::before {
        content: '';
        position: absolute;
        inset: 0;
        background-image: linear-gradient(${({ theme }) => theme.hex.muted}25 1px, transparent 1px),
          linear-gradient(90deg, ${({ theme }) => theme.hex.muted}25 1px, transparent 1px);
        background-size: 20px 20px;
        opacity: 1;
        z-index: 0;
        mask-image: radial-gradient(ellipse 80% 70% at center, black 30%, transparent 80%);
        -webkit-mask-image: radial-gradient(ellipse 80% 70% at center, black 30%, transparent 80%);
      }

      /* Subtle inner shadow for depth */
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        box-shadow: inset 0 0 0 1px ${({ theme }) => theme.hex.foreground}12;
        pointer-events: none;
        z-index: 3;
      }
    }

    &__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* The claim this piece of work supports, first in the row of badges */
    &__claim {
      display: inline-flex;
      align-items: center;
      padding: 5px 10px;
      font-size: 0.75rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.background};
      background: ${({ theme }) => theme.colors.foreground};
      border: 1px solid ${({ theme }) => theme.colors.foreground};
      border-radius: 2px;
    }

    &__complexity {
      position: absolute;
      top: 16px;
      right: 16px;
      display: flex;
      gap: 2px;
      z-index: 15;
    }

    &__star {
      width: 12px;
      height: 12px;
      color: ${({ theme }) => theme.colors.accent};
      fill: ${({ theme }) => theme.colors.accent};

      &--empty {
        fill: transparent;
        opacity: 0.3;
      }
    }

    &__content {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: ${({ $size }) => ($size === 'large' ? '32px' : '20px')};
      flex: 1;
      background: ${({ theme }) => theme.colors.surface};

      @media (max-width: 600px) {
        padding: 20px;
      }
    }

    &__header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }

    &__title {
      font-size: ${({ $size }) => ($size === 'large' ? '1.75rem' : $size === 'wide' ? '1.5rem' : '1.125rem')};
      font-weight: 700;
      color: ${({ theme }) => theme.colors.foreground};
      letter-spacing: -0.02em;
      line-height: 1.2;
      transition: color 0.3s ease;
    }

    &__role {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px 0;
      border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    }

    &__role-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      font-size: 0.75rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.accent};
      background: ${({ theme }) => theme.hex.accent}12;
      border: 1px solid ${({ theme }) => theme.hex.accent}30;
      border-radius: 2px;

      svg {
        width: 11px;
        height: 11px;
        opacity: 0.9;
      }
    }

    &__role-team {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px;
      font-size: 0.75rem;
      font-weight: 500;
      color: ${({ theme }) => theme.colors.muted};
      background: ${({ theme }) => theme.colors.surfaceAlt};
      border: 1px solid ${({ theme }) => theme.colors.border};
      border-radius: 2px;

      svg {
        width: 11px;
        height: 11px;
        opacity: 0.7;
      }
    }

    &__role-scope {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-left: auto;

      @media (max-width: 600px) {
        margin-left: 0;
        width: 100%;
        margin-top: 4px;
      }
    }

    &__scope-tag {
      padding: 3px 8px;
      font-size: 0.55rem;
      font-weight: 600;
      letter-spacing: 0.03em;
      color: ${({ theme }) => theme.colors.muted};
      background: transparent;
      border: 1px solid ${({ theme }) => theme.hex.border};
      border-radius: 2px;
      transition: border-color 0.2s ease, color 0.2s ease;

      @media (hover: hover) {
        &:hover {
          border-color: ${({ theme }) => theme.hex.muted}60;
          color: ${({ theme }) => theme.colors.foreground};
        }
      }
    }

    &__description {
      font-size: ${({ $size }) => ($size === 'large' ? '0.9375rem' : '0.875rem')};
      line-height: 1.6;
      color: ${({ theme }) => theme.colors.muted};
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    &__tech {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: auto;
      padding-top: 12px;
    }

    &__tech-tag {
      padding: 4px 10px;
      font-size: 0.75rem;
      font-weight: 500;
      color: ${({ theme }) => theme.colors.muted};
      background: ${({ theme }) => theme.colors.surface};
      border: 1px solid ${({ theme }) => theme.colors.border};
      transition: border-color 0.2s ease, color 0.2s ease;

      /* Phones: one quiet line of text instead of a wall of chips */
      @media (max-width: 600px) {
        padding: 0;
        font-size: 0.8125rem;
        background: none;
        border: none;

        &:not(:last-child)::after {
          content: ' ·';
        }
      }

      @media (hover: hover) {
        &:hover {
          border-color: ${({ theme }) => theme.hex.foreground}40;
          color: ${({ theme }) => theme.colors.foreground};
        }
      }
    }

    &__highlights {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 8px;
      padding-top: 12px;
      border-top: 1px solid ${({ theme }) => theme.colors.border};

      /* Phones: the description already carries these points */
      @media (max-width: 600px) {
        display: none;
      }
    }

    &__highlight {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.muted};

      &::before {
        content: '';
        width: 4px;
        height: 4px;
        background: ${({ theme }) => theme.colors.accent};
        border-radius: 50%;
        flex-shrink: 0;
      }
    }

    /* The unnamed client platform has no screens: three figures take the image's place */
    &__image-container--figures {
      aspect-ratio: auto;
    }

    &__figures {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0 clamp(24px, 4vw, 56px);
      padding: clamp(28px, 3.6vw, 44px) clamp(24px, 3.4vw, 40px) clamp(24px, 3vw, 36px);
      color: ${({ theme }) => theme.colors.foreground};

      @media (max-width: 760px) {
        grid-template-columns: 1fr;
        gap: 18px;
      }
    }

    &__figure {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding-top: 16px;
      border-top: 1.5px solid ${({ theme }) => theme.colors.foreground};
    }

    &__figure-value {
      font-size: clamp(2rem, 4.2vw, 3.25rem);
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }

    &__figure-label {
      font-size: 0.875rem;
      line-height: 1.4;
      color: ${({ theme }) => theme.colors.muted};
    }

    &__figures-note {
      grid-column: 1 / -1;
      margin-top: clamp(18px, 2.4vw, 28px);
      font-size: 0.8125rem;
      line-height: 1.5;
      color: ${({ theme }) => theme.colors.muted};
    }

    &__footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;

      @media (max-width: 600px) {
        flex-wrap: nowrap;
        gap: 8px;
      }
      margin-top: auto;
      padding-top: 16px;
      border-top: 1px solid ${({ theme }) => theme.colors.border};
    }

    &__link-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.03em;
      color: ${({ theme }) => theme.colors.foreground};
      background: transparent;
      border: 1px solid ${({ theme }) => theme.colors.border};
      border-radius: 2px;
      cursor: pointer;
      text-decoration: none;
      transition:
        background 0.3s ease,
        border-color 0.3s ease,
        color 0.3s ease,
        transform 0.3s ease,
        box-shadow 0.3s ease;
      min-height: 44px; /* Touch-friendly target */

      /* Phones: the links share one row */
      @media (max-width: 600px) {
        flex: 1 1 0;
        justify-content: center;
        padding: 12px 14px;
        font-size: 0.875rem;
      }

      @media (hover: hover) {
        &:hover {
          background: ${({ theme }) => theme.colors.accent};
          border-color: ${({ theme }) => theme.colors.accent};
          color: ${({ theme }) => theme.colors.background};
          transform: translateY(-1px);
          box-shadow: 0 4px 12px ${({ theme }) => theme.hex.accent}30;
        }
      }

      &:active {
        transform: translateY(0);
      }

      svg {
        width: 14px;
        height: 14px;
        transition: transform 0.3s ease;
      }

      @media (hover: hover) {
        &:hover svg {
          transform: translateX(2px);
        }
      }
    }
  }
`;

// Animation variants
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const t = useTranslations('Work');
  const { id, title, description, industry, tech, highlights, images, ground, figures, figuresNote, size, links, role } =
    project;
  const isLargeCard = size === 'large' || size === 'tall';
  const slideImages = images && images.length > 0 ? images : [];
  const isSolo = role.teamSize === 1;
  const hasTeam = typeof role.teamSize === 'number' && role.teamSize > 1;

  return (
    <Card variants={cardVariants} $size={size} data-size={size} id={`work-${id}`}>
      <div
        className={`project-card__image-container ${
          figures && figures.length > 0 ? 'project-card__image-container--figures' : ''
        }`}
      >
        {figures && figures.length > 0 ? (
          <div className="project-card__figures">
            {figures.map((figure) => (
              <div className="project-card__figure" key={figure.label}>
                <span className="project-card__figure-value">{figure.value}</span>
                <span className="project-card__figure-label">{figure.label}</span>
              </div>
            ))}
            {figuresNote && <span className="project-card__figures-note">{figuresNote}</span>}
          </div>
        ) : (
          <ImageSlider images={slideImages} alt={title} ground={ground} />
        )}
      </div>

      <div className="project-card__content">
        <div className="project-card__header">
          <h3 className="project-card__title">{title}</h3>
        </div>

        <div className="project-card__role">
          <span className="project-card__claim">{industry}</span>
          <span className="project-card__role-badge">
            {isSolo ? <User /> : <Users />}
            {t(`ROLES.${role.title}`)}
          </span>
          {hasTeam && (
            <span className="project-card__role-team">
              <Users />
              {t('TEAM_OF', { count: role.teamSize ?? 0 })}
            </span>
          )}
        </div>

        <p className="project-card__description">{description}</p>

        {isLargeCard && highlights.length > 0 && (
          <div className="project-card__highlights">
            {highlights.slice(0, 3).map((highlight, idx) => (
              <span key={idx} className="project-card__highlight">
                {highlight}
              </span>
            ))}
          </div>
        )}

        <div className="project-card__tech">
          {tech.slice(0, isLargeCard ? 6 : 4).map((t) => (
            <span key={t} className="project-card__tech-tag">
              {t}
            </span>
          ))}
        </div>

        {links && links.length > 0 && (
          <div className="project-card__footer">
            {links.map((link) => (
              <a
                key={link.href}
                className="project-card__link-btn"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(`LINK.${link.labelKey}`)}
                <ExternalLink aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};
