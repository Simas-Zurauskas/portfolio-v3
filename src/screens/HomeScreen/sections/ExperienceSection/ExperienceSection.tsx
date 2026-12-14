import Image from 'next/image';
import type { Messages } from '@/messages';
import { External, List } from '../../Shared';

export function ExperienceSection({ copy }: { copy: Messages['Experience'] }) {
  return (
    <section className="chapter" id="experience">
      <h2>{copy.TITLE}</h2>
      <div className="profile">
        <figure>
          <Image unoptimized src="/images/simas.webp" width={1200} height={1490} alt="Simas Žurauskas" />
          <figcaption>{copy.LANGUAGES}</figcaption>
        </figure>
        <div>
          <p>{copy.LEAD}</p>
          <p>{copy.SIDE}</p>
          <List items={[copy.STACK, copy.EDUCATION]} />
          <div className="resources">
            <External href="/certificate.pdf">{copy.CERTIFICATE}</External>
          </div>
        </div>
      </div>
    </section>
  );
}
