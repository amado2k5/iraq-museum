// The Catchline: the museum of Iraq. This file says which styles and scripts the site has, which classes are
// shown through a structure of the museum's own, and it writes every page (site/pages/).
import type { Museum } from '#engine/site/kit/museum.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { aboutPages } from './pages/about.ts';
import { landingPages } from './pages/landings.ts';
import { CLASS_INDEX } from './pages/addresses.ts';
import { azPages } from './pages/lists.ts';
import { recordPage } from './pages/records.ts';
import { seriesPages } from './pages/series.ts';
import { LOOK } from './pages/shell.ts';
import { deriveWays } from './pages/ways.ts';

/** The classes whose records have a page that `recordPage` writes. A story is a series and has its own pages. */
const RECORD_CLASSES = ['place', 'area', 'period', 'object', 'state', 'event', 'route', 'monument', 'person', 'group', 'work', 'topic', 'holder', 'source'];

const museum: Museum = {
  styles: { sheet: ['tokens.css', 'faces.css', 'site.css'] },
  ...LOOK,
  engineScripts: ['theme.js', 'search-keys.js', 'search-text.js'],
  classIndex: CLASS_INDEX,
  standsFor: {
    period: (r) => `/seat/${r.id.slice(r.id.indexOf('/') + 1)}/`,
    story: (r) => `/series/${r.id.slice(r.id.indexOf('/') + 1)}/`,
    topic: (r) => (r.kind === 'script' ? `/script/${r.id.slice(r.id.indexOf('/') + 1)}/` : null),
  },
  derive: deriveWays,
  pages(ctx) {
    landingPages(ctx);
    seriesPages(ctx);
    for (const cls of RECORD_CLASSES) for (const r of ctx.records(cls)) if (hasPage(ctx.store, r)) recordPage(ctx, r);
    azPages(ctx);
    aboutPages(ctx);
  },
};

export default museum;
