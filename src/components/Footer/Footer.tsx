import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { Messages } from '@/messages';
import { GITHUB, LINKEDIN } from '@/conf';

type Props = { nav: Messages['Nav']; recaptcha: Messages['Contact']['RECAPTCHA'] };

export function Footer({ nav, recaptcha }: Props) {
  return (
    <footer>
      <p>
        © {new Date().getFullYear()} Simas Žurauskas
        <small>
          {recaptcha.PROTECTED_BY}{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            {recaptcha.PRIVACY}
          </a>
          {' · '}
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
            {recaptcha.TERMS}
          </a>
        </small>
      </p>
      <a href={GITHUB} target="_blank" rel="noopener noreferrer">
        GitHub <ArrowUpRight />
      </a>
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
        LinkedIn <ArrowUpRight />
      </a>
      <a href="#top">
        {nav.TOP} <ArrowUp />
      </a>
    </footer>
  );
}
