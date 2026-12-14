import { ArrowDown, Download } from 'lucide-react';
import type { Messages } from '@/messages';
import { Row, Disclosure, List } from '../../Shared';

export function HireSection({ copy }: { copy: Messages['Hire'] }) {
  return (
    <section className="chapter" id="hire">
      <h2>{copy.TITLE}</h2>
      <Row entry={copy.WAYS[0]}>
        <Disclosure label={copy.OFFERS_LABEL}>
          <List items={copy.OFFERS} />
        </Disclosure>
        <Disclosure label={copy.TERMS_LABEL}>
          <List items={copy.TERMS} />
        </Disclosure>
        <a href="#contact">
          {copy.CTA}
          <ArrowDown />
        </a>
      </Row>
      <Row entry={copy.WAYS[1]} />
      <Row entry={copy.WAYS[2]}>
        <a href="/Simas-Zurauskas-CV.pdf" download type="application/pdf">
          {copy.CV}
          <Download aria-hidden="true" />
        </a>
      </Row>
    </section>
  );
}
