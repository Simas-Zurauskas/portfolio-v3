import type { Messages } from '@/messages';
import { List } from '../../Shared';

export function SecuritySection({ copy }: { copy: Messages['Security'] }) {
  return (
    <section className="chapter security" id="security" aria-labelledby="security-title">
      <div>
        <h2 id="security-title">{copy.TITLE}</h2>
        <p>{copy.INTRO}</p>
      </div>
      <List items={copy.ITEMS} />
    </section>
  );
}
