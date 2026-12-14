import { ArrowUpRight, Plus } from 'lucide-react';
import type { ReactNode } from 'react';

type Entry = { title: string; text: string; role?: string };

export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight />
    </a>
  );
}
export function Row({ entry, children, id }: { entry: Entry; children?: ReactNode; id?: string }) {
  return (
    <div className="row" id={id}>
      {entry.role ? (
        <hgroup>
          <h3>{entry.title}</h3>
          <p>{entry.role}</p>
        </hgroup>
      ) : (
        <h3>{entry.title}</h3>
      )}
      <div>
        <p>{entry.text}</p>
        {children}
      </div>
    </div>
  );
}
export function Disclosure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="disclosure">
      <summary>
        {label}
        <Plus />
      </summary>
      {children}
    </details>
  );
}
export function List({ items }: { items: Entry[] }) {
  return (
    <dl>
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
