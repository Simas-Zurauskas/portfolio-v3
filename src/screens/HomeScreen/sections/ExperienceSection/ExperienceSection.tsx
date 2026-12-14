import Image from 'next/image';
import type { Messages } from '@/messages';
import { Disclosure, External, List } from '../../Shared';

export function ExperienceSection({ copy }: { copy: Messages['Experience'] }) {
  const credentials = (
    <>
      <List items={[copy.STACK, copy.EDUCATION]} />
      <div className="resources">
        <External href="/certificate.pdf">{copy.CERTIFICATE}</External>
      </div>
    </>
  );
  return (
    <section className="chapter" id="experience">
      <h2>{copy.TITLE}</h2>
      <div className="profile">
        <figure>
          <Image unoptimized src="/images/simas.webp" width={1200} height={1490} alt="Simas Žurauskas" />
          <figcaption>{copy.LANGUAGES}</figcaption>
        </figure>
        <div className="desktop">
          <p>{copy.LEAD}</p>
          <p>{copy.SIDE}</p>
          {credentials}
        </div>
        <div className="compact profile-name">
          <h3>Simas Žurauskas</h3>
          <p>{copy.LANGUAGES}</p>
        </div>
        <div className="compact bio">
          <p>{copy.PROFILE}</p>
          <p>{copy.OWNER}</p>
          <Disclosure label={copy.DETAILS}>{credentials}</Disclosure>
        </div>
      </div>
    </section>
  );
}
