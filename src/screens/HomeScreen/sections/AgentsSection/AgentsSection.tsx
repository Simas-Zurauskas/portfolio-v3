import type { Messages } from '@/messages';
import { SKILLS } from '@/conf';
import { External, List } from '../../Shared';

export function AgentsSection({ copy, skills }: { copy: Messages['Agents']; skills: string }) {
  return (
    <section className="chapter brief" id="agents" aria-labelledby="agents-title">
      <div>
        <h2 id="agents-title">{copy.TITLE}</h2>
        <p>{copy.INTRO}</p>
      </div>
      <div>
        <List items={copy.ITEMS} />
        <div className="resources">
          <External href={SKILLS}>{skills}</External>
        </div>
      </div>
    </section>
  );
}
