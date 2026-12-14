import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Messages } from '@/messages';
import { EMAIL, SKILLS, LINKEDIN } from '@/conf';
import { External } from '../../Shared';
import { Sculpture } from './Sculpture';

export function Hero({ hero, nav }: { hero: Messages['Hero']; nav: Messages['Nav'] }) {
  return (
    <>
      <section className="opening" aria-labelledby="offer">
        <p className="role">{nav.ROLE}</p>
        <h1 id="offer">
          <span>{hero.TITLE[0]}</span> <span>{hero.TITLE[1]}</span>
        </h1>
        <p className="proof">{hero.PROOF}</p>
        <Sculpture label={hero.ROTATE} />
        <p className="intro">{hero.INTRO}</p>
        <p className="compact example">{hero.EXAMPLE}</p>
        <a className="primary email-action" href={'mailto:' + EMAIL}>
          {nav.EMAIL_ME}
          <ArrowUpRight />
        </a>
        <a className="compact jump" href="#work">
          {hero.WORK} <ArrowDown />
        </a>
        <p className="reach">{hero.REACH}</p>
      </section>
      <nav className="links" aria-label={hero.LINKS}>
        <a href="#work">
          {hero.JUMP}
          <ArrowDown />
        </a>
        <External href={SKILLS}>{hero.SKILLS}</External>
        <External href={LINKEDIN}>LinkedIn</External>
      </nav>
    </>
  );
}
