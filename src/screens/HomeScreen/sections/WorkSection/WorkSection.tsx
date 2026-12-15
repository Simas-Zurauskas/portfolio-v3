import type { Locale } from '@/types';
import type { Messages } from '@/messages';
import { Disclosure, External, List } from '../../Shared';
import { Gallery } from './comps/Gallery';
import { AppShowcase } from './comps/AppShowcase';
import { Film } from './comps/Film';

const featured = [
  {
    id: 'strive',
    film: 'strive',
    url: 'https://www.strive-learning.com',
    images: [1, 2, 3, 4, 5].map((i) => 'strive-cover-' + i + '.webp'),
    screens: [
      'strive-ui-lesson',
      'strive-ui-curriculum',
      'strive-ui-science',
      'strive-ui-recall',
      'strive-ui-dashboard',
    ],
  },
  {
    id: 'repperoni',
    film: 'rep',
    url: 'https://repperoni.com',
    app: 'com.repperoni',
    appStore: 'https://apps.apple.com/app/id6821567565',
    images: ['repperoni_hero.png', 'repperoni_screens_1.png', 'repperoni_screens_2.png'],
    screens: ['rep-room', 'rep-home', 'rep-logpad', 'rep-rundown'],
  },
  {
    id: 'kas-pirmas',
    film: 'kas',
    url: 'https://kaspirmas.lt',
    app: 'lt.kurybiniskodas.ket',
    images: ['kas-pirmas-cover.webp', 'kas_pirmas_2.png', 'kas_pirmas_3.png'],
    screens: ['kp-testas', 'kp-atsakymas', 'kp-mokytis', 'kp-klaidos'],
  },
] as const;
const tool = [1, 2, 3, 4].map((i) => 'tool-cover-' + i + '.webp');
const toolScreens = ['tool-lead', 'tool-payouts', 'tool-projects', 'tool-engineer'];
type Work = Messages['Work'];
type WorkProps = { copy: Work; locale: Locale };

function PayrollPreview({ copy, locale }: WorkProps) {
  const euro = new Intl.NumberFormat(locale === 'lt' ? 'lt-LT' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
    useGrouping: true,
  });
  return (
    <span className="payroll" aria-hidden="true">
      <span className="payslip">
        <span>
          Rasa V. <b>{copy.APPROVED}</b>
        </span>
        <span>
          {copy.PAY} <strong>{euro.format(1840)}</strong>
        </span>
        <span>
          {copy.BONUS} <strong>{euro.format(300)}</strong>
        </span>
        <span>
          {copy.TOTAL} <strong>{euro.format(2140)}</strong>
        </span>
      </span>
      <small>{copy.SAMPLE}</small>
    </span>
  );
}

function Product({ project, copy, locale }: { project: (typeof featured)[number]; copy: Work; locale: Locale }) {
  const entry = copy.PROJECTS[project.film];
  return (
    <article className={project.film === 'strive' ? 'lead' : 'app-panel'} id={'work-' + project.id}>
      <Film name={project.film} />
      <div className="caption">
        <p className="meta">{entry.category}</p>
        <h3>{entry.title}</h3>
        <p className="desktop">{entry.text}</p>
        <p className="desktop">{entry.detail}</p>
        <div className="compact">
          <p>{entry.summary}</p>
          <Disclosure label={entry.note}>
            <p>{entry.more}</p>
          </Disclosure>
        </div>
        <div className="resources">
          <External href={project.url}>{entry.title}</External>
          {'appStore' in project && locale === 'en' && <External href={project.appStore}>{copy.APP_STORE}</External>}
          {'app' in project && (
            <External href={'https://play.google.com/store/apps/details?id=' + project.app}>Google Play</External>
          )}
          <Gallery images={project.images} screens={project.screens} title={entry.title} />
        </div>
      </div>
    </article>
  );
}

export function WorkSection({ copy, locale }: WorkProps) {
  const { tool: internal, risk } = copy.PROJECTS;
  return (
    <section id="work" className="chapter">
      <h2>{copy.TITLE}</h2>
      <div className="projects">
        <Product project={featured[0]} copy={copy} locale={locale} />
        <h3 className="compact apps-title">{copy.APPS}</h3>
        <AppShowcase titles={[copy.PROJECTS.rep.title, copy.PROJECTS.kas.title]}>
          <Product project={featured[1]} copy={copy} locale={locale} />
          <Product project={featured[2]} copy={copy} locale={locale} />
        </AppShowcase>
        <div className="row" id="work-internal-tool">
          <div className="tool-side">
            <h3 className="desktop">{internal.title}</h3>
            <div className="compact">
              <p className="meta">{internal.context}</p>
              <h3>{internal.heading}</h3>
              <p>{internal.summary}</p>
            </div>
            <Gallery title={internal.title} images={tool} screens={toolScreens} label={internal.gallery}>
              <PayrollPreview copy={copy} locale={locale} />
            </Gallery>
          </div>
          <div className="desktop">
            <p>{internal.text}</p>
            <p>{internal.detail}</p>
          </div>
        </div>
        <div className="row" id="work-cyber-platform">
          <hgroup>
            <h3>{risk.title}</h3>
            <p className="desktop">{risk.role}</p>
            <p className="compact">{risk.context}</p>
          </hgroup>
          <div>
            <p className="desktop">{risk.text}</p>
            <p className="desktop">{risk.detail}</p>
            <div className="compact">
              <p>{risk.summary}</p>
              <Disclosure label={risk.topic}>
                <p>{risk.text}</p>
              </Disclosure>
            </div>
          </div>
        </div>
      </div>
      <div className="other">
        <h3>{copy.MORE}</h3>
        <p className="other-note">{copy.MORE_NOTE}</p>
        <div className="desktop">
          <List items={copy.ITEMS} />
        </div>
        <div className="compact">
          <List items={copy.ITEMS.slice(0, 3)} />
          <details className="disclosure">
            <summary>
              <span>{copy.EXPAND}</span>
              <span>{copy.COLLAPSE}</span>
              <span aria-hidden="true">+</span>
            </summary>
            <List items={copy.ITEMS.slice(3)} />
          </details>
        </div>
      </div>
    </section>
  );
}
