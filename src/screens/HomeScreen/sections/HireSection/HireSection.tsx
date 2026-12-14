import { ArrowDown, Download } from 'lucide-react';
import type { Messages } from '@/messages';
import { Row, Disclosure, List } from '../../Shared';

export function HireSection({ copy }: { copy: Messages['Hire'] }) {
  return (
    <section className="chapter" id="hire">
      <h2>{copy.TITLE}</h2>
      <div className="row consulting">
        <h3 className="desktop">{copy.WAYS[0].title}</h3>
        <div>
          <p className="desktop">{copy.WAYS[0].text}</p>
          <p className="compact">{copy.SHORT}</p>
          <p className="compact remote">{copy.REMOTE}</p>
          <Disclosure label={copy.OFFERS_LABEL}>
            <List items={copy.OFFERS} />
          </Disclosure>
          <Disclosure label={copy.TERMS_LABEL}>
            <List items={copy.TERMS} />
          </Disclosure>
          <div className="compact">
            <Disclosure label={copy.OTHER}>
              <p>{copy.TEAM}</p>
              <a href="/Simas-Zurauskas-CV.pdf" download type="application/pdf">
                {copy.CV} <Download aria-hidden="true" />
              </a>
            </Disclosure>
          </div>
          <a className="desktop" href="#contact">
            {copy.CTA}
            <ArrowDown />
          </a>
        </div>
      </div>
      <div className="desktop">
        <Row entry={copy.WAYS[1]} />
        <Row entry={copy.WAYS[2]}>
          <a href="/Simas-Zurauskas-CV.pdf" download type="application/pdf">
            {copy.CV}
            <Download aria-hidden="true" />
          </a>
        </Row>
      </div>
    </section>
  );
}
