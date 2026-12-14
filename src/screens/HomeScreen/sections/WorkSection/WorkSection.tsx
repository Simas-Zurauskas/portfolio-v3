import type { Messages } from '@/messages';
import { External, List, Row } from '../../Shared';
import { Gallery } from './comps/Gallery';
import { Film } from './comps/Film';

const featured = [
  {
    id: 'strive',
    film: 'strive',
    url: 'https://www.strive-learning.com',
    images: [1, 2, 3, 4, 5].map((i) => 'strive-cover-' + i + '.webp'),
  },
  {
    id: 'repperoni',
    film: 'rep',
    url: 'https://repperoni.com',
    app: 'com.repperoni',
    images: ['repperoni_hero.png', 'repperoni_screens_1.png', 'repperoni_screens_2.png'],
  },
  {
    id: 'kas-pirmas',
    film: 'kas',
    url: 'https://kaspirmas.lt',
    app: 'lt.kurybiniskodas.ket',
    images: ['kas-pirmas-cover.webp', 'kas_pirmas_2.png', 'kas_pirmas_3.png'],
  },
] as const;
const tool = [1, 2, 3, 4].map((i) => 'tool-cover-' + i + '.webp');

export function WorkSection({ copy }: { copy: Messages['Work'] }) {
  const projects = copy.PROJECTS;
  return (
    <section id="work" className="chapter">
      <h2>{copy.TITLE}</h2>
      <div className="projects">
        {featured.map((project) => {
          const entry = projects[project.film];
          return (
            <article id={'work-' + project.id} key={project.id}>
              <Film name={project.film} />
              <div className="caption">
                <p className="meta">{entry.category}</p>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
                <p>{entry.detail}</p>
                <div className="resources">
                  <External href={project.url}>{entry.title}</External>
                  {'app' in project && (
                    <External href={'https://play.google.com/store/apps/details?id=' + project.app}>
                      Google Play
                    </External>
                  )}
                  <Gallery images={project.images} title={entry.title} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <Row id="work-internal-tool" entry={projects.tool}>
        <p>{projects.tool.detail}</p>
        <Gallery title={projects.tool.title} images={tool} label={projects.tool.gallery} />
      </Row>
      <Row id="work-cyber-platform" entry={projects.risk}>
        <p>{projects.risk.detail}</p>
      </Row>
      <div className="other">
        <h3>{copy.MORE}</h3>
        <List items={copy.ITEMS} />
      </div>
    </section>
  );
}
