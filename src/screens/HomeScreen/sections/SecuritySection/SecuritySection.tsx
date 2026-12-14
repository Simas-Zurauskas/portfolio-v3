import type { Messages } from '@/messages';
import { List } from '../../Shared';

export function SecuritySection({ copy }: { copy: Messages['Security'] }) {
  return (
    <section className="chapter security" id="security" aria-labelledby="security-title">
      <div>
        <h2 id="security-title">{copy.TITLE}</h2>
        <p>{copy.INTRO}</p>
      </div>
      <div className="desktop">
        <List items={copy.ITEMS} />
      </div>
      <div className="compact">
        <List items={copy.ITEMS.map((item, index) => ({ title: item.title, text: copy.SHORT[index] }))} />
      </div>
    </section>
  );
}
