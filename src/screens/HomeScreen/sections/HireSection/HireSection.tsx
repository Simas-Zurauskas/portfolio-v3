import { ArrowUpRight, Download } from 'lucide-react';
import type { Messages } from '@/messages';
import type { Locale } from '@/types';
import { EMAIL } from '@/conf';
import { Row, Disclosure, List } from '../../Shared';

// Exported from /cv with Download PDF, one file per language.
const cvFile: Record<Locale, string> = { en: '/Simas-Zurauskas-CV.pdf', lt: '/Simas-Zurauskas-CV-LT.pdf' };

export function HireSection({ copy, emailMe, locale }: { copy: Messages['Hire']; emailMe: string; locale: Locale }) {
  const cv = (
    <a href={cvFile[locale]} download type="application/pdf">
      {copy.CV} <Download aria-hidden="true" />
    </a>
  );
  return (
    <section className="chapter" id="hire">
      <h2>{copy.TITLE}</h2>
      <div className="row consulting">
        <h3 className="desktop">{copy.OFFERS_LABEL}</h3>
        <div>
          <List items={copy.OFFERS} />
          <Disclosure label={copy.TERMS_LABEL}>
            <List items={copy.TERMS} />
          </Disclosure>
          <div className="compact">
            <Disclosure label={copy.OTHER}>
              <List items={copy.WAYS} />
              {cv}
            </Disclosure>
          </div>
          <a className="primary" href={'mailto:' + EMAIL}>
            {emailMe}
            <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="desktop">
        <Row entry={copy.WAYS[0]} />
        <Row entry={copy.WAYS[1]}>{cv}</Row>
      </div>
    </section>
  );
}
