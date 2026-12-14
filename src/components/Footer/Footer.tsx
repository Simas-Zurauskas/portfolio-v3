import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { Messages } from '@/messages';
import { GITHUB, LINKEDIN } from '@/conf';

export function Footer({ nav }: { nav: Messages['Nav'] }) {
  return (
    <footer>
      <p>© {new Date().getFullYear()} Simas Žurauskas</p>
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
