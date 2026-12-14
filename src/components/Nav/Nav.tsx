'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { ArrowUpRight, Check, Menu, Monitor, Moon, Sun, SunMoon, X } from 'lucide-react';
import { EMAIL, SKILLS, LINKEDIN } from '@/conf';

const themes = [
  ['system', Monitor],
  ['light', Sun],
  ['dark', Moon],
] as const;

function ThemePicker({ inline = false }: { inline?: boolean }) {
  const t = useTranslations('Nav');
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = themes.find(([id]) => mounted && id === theme)?.[0] ?? 'system';
  const Icon = current === 'system' ? SunMoon : current === 'dark' ? Moon : Sun;
  const choices = (
    <div className="theme-choices" role="group" aria-label={t('THEME')}>
      {themes.map(([id, OptionIcon]) => (
        <button
          type="button"
          key={id}
          aria-pressed={current === id}
          onClick={(event) => {
            const picker = event.currentTarget.closest('details')!;
            setTheme(id);
            if (inline) return;
            picker.open = false;
            picker.querySelector('summary')?.focus({ preventScroll: true });
          }}
        >
          <OptionIcon aria-hidden="true" />
          {t(id)}
          {current === id && <Check aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
  if (inline) return choices;
  return (
    <details className="appearance">
      <summary aria-label={t('THEME') + ', ' + t(current)} title={t('THEME')}>
        <Icon aria-hidden="true" />
      </summary>
      {mounted && <meta name="theme-color" content={resolvedTheme === 'dark' ? '#101114' : '#ffffff'} />}
      {choices}
    </details>
  );
}

export function Nav({ skills }: { skills: string }) {
  const locale = useLocale();
  const t = useTranslations('Nav');
  const header = useRef<HTMLElement>(null);
  const lt = locale === 'lt';
  useEffect(() => {
    document.documentElement.lang = locale;
    const close = (e: Event) => {
      header.current?.querySelectorAll('details[open]').forEach((item) => {
        if (!item.contains(e.target as Node)) item.removeAttribute('open');
      });
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, [locale]);
  const language = (
    <a
      className="locale"
      href={lt ? '/' : '/lt'}
      hrefLang={lt ? 'en' : 'lt'}
      lang={lt ? 'en' : 'lt'}
      aria-label={lt ? 'English' : 'Lietuviškai'}
      onClick={(event) => {
        const current = Array.from(document.querySelectorAll('main [id^="work-"], main .chapter'))
          .reverse()
          .find((el) => {
            const { top, bottom, left } = el.getBoundingClientRect();
            const position = Math.max(110, parseFloat(getComputedStyle(el).scrollMarginTop) + 1);
            return top <= position && bottom > position && left >= -1 && left < innerWidth;
          });
        event.currentTarget.hash = current?.id ?? '';
      }}
    >
      <span className="desktop">{lt ? 'EN' : 'LT'}</span>
      <span className="compact">
        {lt ? 'English' : 'Lietuviškai'} <ArrowUpRight />
      </span>
    </a>
  );
  const links = (
    <>
      <a href="#work">{t('WORK')}</a>
      <a href="#security">{t('SECURITY')}</a>
      <a href="#experience">{t('EXPERIENCE')}</a>
      <a href="#hire">{t('HIRE')}</a>
    </>
  );
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        const open = e.currentTarget.querySelector<HTMLDetailsElement>('details[open]');
        if (open) {
          open.open = false;
          open.querySelector('summary')?.focus();
        }
      }}
    >
      <a className="signature" href="#top">
        Simas Žurauskas
      </a>
      <nav aria-label={t('MAIN')}>{links}</nav>
      <ThemePicker />
      {language}
      <a className="direct" href={'mailto:' + EMAIL}>
        {t('EMAIL_ME')} <ArrowUpRight />
      </a>
      <details className="menu">
        <summary>
          <span>
            <span>{t('MENU')}</span> <Menu />
          </span>
          <span>
            <span>{t('CLOSE')}</span> <X />
          </span>
        </summary>
        <div className="menu-panel">
          <nav aria-label={t('MAIN')} onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}>
            {links}
            <a href="#contact">{t('CONTACT')}</a>
          </nav>
          <div className="preferences">
            <span>{t('LANGUAGE')}</span>
            {language}
            <ThemePicker inline />
          </div>
          <div className="profiles">
            <a href={SKILLS} target="_blank" rel="noopener noreferrer">
              {skills} <ArrowUpRight />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </div>
      </details>
    </header>
  );
}
