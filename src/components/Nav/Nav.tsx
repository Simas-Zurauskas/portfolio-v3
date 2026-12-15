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
          onClick={() => setTheme(id)}
        >
          <OptionIcon aria-hidden="true" />
          {t(id)}
          {current === id && <Check aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
  if (inline) return choices;
  const next = themes[(themes.findIndex(([id]) => id === current) + 1) % themes.length][0];
  return (
    <>
      <button
        type="button"
        className="appearance"
        aria-label={t('THEME') + ': ' + t(current)}
        title={t('THEME') + ': ' + t(current)}
        onClick={() => setTheme(next)}
      >
        <Icon aria-hidden="true" />
      </button>
      {mounted && <meta name="theme-color" content={resolvedTheme === 'dark' ? '#101114' : '#ffffff'} />}
    </>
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
  // The open menu covers the screen, so the page behind must not move. overflow stops it everywhere
  // except iOS, where a swipe the menu can't use itself still reaches the page.
  useEffect(() => {
    const menu = header.current!.querySelector<HTMLDetailsElement>('details.menu')!;
    const panel = menu.querySelector<HTMLElement>('.menu-panel')!;
    const root = document.documentElement;
    const compact = window.matchMedia('(max-width: 900px)');
    const hold = (e: TouchEvent) => {
      if (e.touches.length > 1) return;
      const scrolls = panel.scrollHeight > panel.clientHeight;
      if (!scrolls || !panel.contains(e.target as Node)) e.preventDefault();
    };
    const unlock = () => {
      root.style.overflow = '';
      document.removeEventListener('touchmove', hold);
    };
    const sync = () => {
      if (!compact.matches) menu.open = false;
      unlock();
      if (!menu.open) return;
      root.style.overflow = 'hidden';
      document.addEventListener('touchmove', hold, { passive: false });
    };
    menu.addEventListener('toggle', sync);
    compact.addEventListener('change', sync);
    return () => {
      menu.removeEventListener('toggle', sync);
      compact.removeEventListener('change', sync);
      unlock();
    };
  }, []);
  const language = (
    <a
      className="locale"
      href={lt ? '/' : '/lt'}
      hrefLang={lt ? 'en' : 'lt'}
      lang={lt ? 'en' : 'lt'}
      aria-label={lt ? 'EN, English' : 'LT, lietuviškai'}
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
      <a href="#agents">{t('AGENTS')}</a>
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
