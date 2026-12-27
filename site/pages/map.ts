// The small maps of the museum, drawn by the build: the frame of the country, a net of whole degrees, and the places
// as points with their names. No picture and no tile stands behind them, and they need no script.
import { config } from '#engine/tools/lib/config.mjs';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import type { Area, R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

const W = 320;
const STEP = 2;

/** Where the name of a point stands: at its right, else at its left, and a long name above it. A letter is at most 8 units wide. */
function nameAt(x: number, name: string): { dx: number; dy: number; anchor?: 'end' | 'middle' } {
  const wide = name.length * 8 + 8;
  if (x + wide <= W) return { dx: 8, dy: 5 };
  if (x - wide >= 0) return { dx: -8, dy: 5, anchor: 'end' };
  return { dx: 0, dy: -10, anchor: 'middle' };
}

/** One small map with some points; `main` is drawn larger, and the names stand beside the points. */
export function smallMap(points: readonly { r: R; main?: boolean }[], label: string): Raw | '' {
  const [west, south, east, north] = config().map.frame as [number, number, number, number];
  const shrink = Math.cos(((south + north) / 2) * Math.PI / 180);
  const H = Math.round(W * (north - south) / ((east - west) * shrink));
  const x = (lon: number): number => Math.round(((lon - west) / (east - west)) * W * 10) / 10;
  const y = (lat: number): number => Math.round(((north - lat) / (north - south)) * H * 10) / 10;
  const drawn = points.filter((p) => p.r.geo && p.r.geo[1] >= west && p.r.geo[1] <= east && p.r.geo[0] >= south && p.r.geo[0] <= north);
  if (!drawn.length) return '';
  const lines: Raw[] = [];
  for (let lon = Math.ceil(west / STEP) * STEP; lon <= east; lon += STEP) lines.push(h`<line class="map-grid" x1="${x(lon)}" y1="0" x2="${x(lon)}" y2="${H}"/>${x(lon) + 44 <= W ? h`<text class="map-deg" x="${x(lon) + 3}" y="${H - 4}">${t('c.map.east', lon)}</text>` : ''}`);
  for (let lat = Math.ceil(south / STEP) * STEP; lat <= north; lat += STEP) lines.push(h`<line class="map-grid" x1="0" y1="${y(lat)}" x2="${W}" y2="${y(lat)}"/><text class="map-deg" x="3" y="${y(lat) - 3}">${t('c.map.north', lat)}</text>`);
  return h`<svg class="smallmap" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}"><rect class="map-frame" x="1" y="1" width="${W - 2}" height="${H - 2}"/>${lines}${
    drawn.map((p) => { const [lat, lon] = p.r.geo!; const at = nameAt(x(lon), p.r.label); return h`<circle class="map-point${p.main ? ' map-main' : ''}" cx="${x(lon)}" cy="${y(lat)}" r="${p.main ? 5 : 3.5}"/><text class="map-name" x="${x(lon) + at.dx}" y="${y(lat) + at.dy}"${at.anchor ? h` text-anchor="${at.anchor}"` : ''}>${p.r.label}</text>`; })}</svg>`;
}

/** The records of an area that the map shows: its places and monuments with a sure position. */
export const mapped = (store: Store, a: Area): R[] => (store.inArea.get(a.id) ?? []).filter((r) => (r.cls === 'place' || r.cls === 'monument') && r.geo && hasPage(store, r) && !r.flags?.includes('doubtful-position'));

/** The small map of one part of the country. */
export const areaMap = (store: Store, a: Area): Raw | '' => smallMap(mapped(store, a).filter((r) => r.cls === 'place').map((r) => ({ r })), t('c.map.area.label', a.label));

/** The small map of one record: its point, and the cities of its part of the country around it. */
export function pointMap(store: Store, r: R): Raw | '' {
  const others = (store.byClass.get('place') ?? []).filter((p) => p.id !== r.id && p.geo && p.imp === 1 && r.cls !== 'place');
  return smallMap([...others.map((p) => ({ r: p })), { r, main: true }], t('c.map.point.label', r.label));
}
