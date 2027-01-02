import { url } from './url';

/**
 * Design versions shown side by side for review (D-007).
 * A is the canonical site at the root. B and C are full alternative designs under /b/ and /c/,
 * marked noindex with a canonical link to the matching A page.
 */
/** Design-review chrome is for local preview only; production builds hide it. */
export const showDesignPreview = import.meta.env.DEV;


export type VersionId = 'a' | 'b' | 'c';
export const versions: { id: VersionId; name: string; prefix: string; blurb: string }[] = [
  { id: 'a', name: 'Original', prefix: '', blurb: 'Teal and cream, card-based, the first design.' },
  { id: 'b', name: 'Editorial', prefix: '/b', blurb: 'Warm paper, serif type, numbered sections and lists instead of cards.' },
  { id: 'c', name: 'Modern', prefix: '/c', blurb: 'App-like: indigo, bento tiles, condition search, bottom tab bar on phones.' },
];

/** Link to a page inside one version, e.g. vurl('b', '/videos/') -> /SugataPhysio/b/videos/ */
export const vurl = (v: VersionId, path = '/') => url(`${versions.find((x) => x.id === v)!.prefix}${path}`);

/** The page path without base and version prefix, e.g. /SugataPhysio/c/about/ -> /about/ */
export function pagePath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  p = p.replace(/^\/(b|c)(?=\/|$)/, '');
  return p || '/';
}
