import { useEffect, useState } from 'react';

/**
 * Reads Wix CMS collections as an anonymous site visitor (Wix Headless REST).
 * Docs: https://dev.wix.com/docs/go-headless/authentication/visitors/authenticate-visitors-rest
 *       https://dev.wix.com/docs/api-reference/business-solutions/cms/data-items/query-data-items
 *
 * The client ID is a public OAuth client ID (no secret), safe to ship in the browser.
 * It belongs to the Wix site that holds the collections. Change it when the live site moves.
 */
const WIX_CLIENT_ID = '400c2230-7803-4b57-bffa-410b2643d6bd';

let saved: { token: Promise<string>; expires: number } | null = null;

async function requestToken(): Promise<string> {
  const r = await fetch('https://www.wixapis.com/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ clientId: WIX_CLIENT_ID, grantType: 'anonymous' }),
  });
  if (!r.ok) throw new Error(`Wix token request failed (${r.status})`);
  return ((await r.json()) as { access_token: string }).access_token;
}

/** A visitor token, renewed every three hours (Wix lets it live for four). */
export function visitorToken(): Promise<string> {
  if (!saved || Date.now() > saved.expires) {
    const token = requestToken();
    saved = { token, expires: Date.now() + 3 * 60 * 60 * 1000 };
    token.catch(() => (saved = null));
  }
  return saved.token;
}

async function queryCollection<T>(collectionId: string, sortField: string): Promise<T[]> {
  const token = await visitorToken();
  const r = await fetch('https://www.wixapis.com/wix-data/v2/items/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: token },
    body: JSON.stringify({
      dataCollectionId: collectionId,
      query: { sort: [{ fieldName: sortField, order: 'ASC' }], paging: { limit: 1000 } },
    }),
  });
  if (!r.ok) throw new Error(`Wix CMS query failed (${r.status})`);
  const j: { dataItems?: { data: T }[] } = await r.json();
  return (j.dataItems ?? []).map((i) => i.data);
}

/** One class in the "Timetable" or "IntensiveTimetable" collection. */
export interface ClassRow {
  grade: string;
  courseKo?: string;
  courseEn?: string;
  classKo?: string;
  classEn?: string;
  /** Written in Korean ("토", "월 / 수 / 금"); translated for the English pages. */
  day: string;
  time: string;
  tutor: string;
}

/** One person in the "Tutors" collection. */
export interface TutorRow {
  _id: string;
  name: string;
  nickname?: string;
  director?: boolean;
  photo?: string;
  roleKo?: string;
  roleEn?: string;
  /** One line per bullet. */
  bioKo?: string;
  bioEn?: string;
}

/** Texts that change every term, in the "PageText" collection. */
export interface PageTextRow {
  key: string;
  ko?: string;
  en?: string;
}

interface Collections {
  Timetable: ClassRow;
  IntensiveTimetable: ClassRow;
  Tutors: TutorRow;
  PageText: PageTextRow;
}

type Tables = { [K in keyof Collections]: Collections[K][] };

const query = <K extends keyof Collections>(id: K) =>
  queryCollection<Collections[K]>(id, id === 'PageText' ? 'key' : 'sortOrder');

/** All tables at once. The Wix server calls this to put them inside the page as JSON (`#wix-cms`). */
export async function loadAllTables(): Promise<Tables> {
  const [Timetable, IntensiveTimetable, Tutors, PageText] = await Promise.all([
    query('Timetable'),
    query('IntensiveTimetable'),
    query('Tutors'),
    query('PageText'),
  ]);
  return { Timetable, IntensiveTimetable, Tutors, PageText };
}

/** Tables that came with the page; empty on the local dev server. */
const embedded: Partial<Tables> =
  typeof document === 'undefined' ? {} : JSON.parse(document.getElementById('wix-cms')?.textContent || '{}');

const cache = new Map<string, Promise<unknown[]>>();

function load<K extends keyof Collections>(id: K): Promise<Collections[K][]> {
  let p = cache.get(id);
  if (!p) {
    p = query(id);
    p.catch(() => cache.delete(id));
    cache.set(id, p);
  }
  return p as Promise<Collections[K][]>;
}

/**
 * Rows of a collection: `null` while loading, `'error'` when Wix cannot be reached.
 * Rows that came with the page show at once, then are replaced by the latest ones.
 */
export function useCollection<K extends keyof Collections>(id: K): Collections[K][] | null | 'error' {
  const [rows, setRows] = useState<Collections[K][] | null | 'error'>(embedded[id] ?? null);
  useEffect(() => {
    let live = true;
    load(id).then(
      (r) => live && setRows(r),
      () => live && setRows((shown) => shown ?? 'error'),
    );
    return () => {
      live = false;
    };
  }, [id]);
  return rows;
}

/** One text from "PageText"; empty until it is loaded. */
export function usePageText(key: string, locale: 'ko' | 'en'): string {
  const rows = useCollection('PageText');
  if (!rows || rows === 'error') return '';
  return rows.find((r) => r.key === key)?.[locale] ?? '';
}

/** Web address of a CMS picture, cut to the given size (Wix stores `wix:image://v1/<file>/<name>#…`). */
export function imageUrl(photo: string, width: number, height: number): string {
  const file = photo.match(/^wix:image:\/\/v1\/([^/]+)/)?.[1] ?? photo.match(/static\.wixstatic\.com\/media\/([^/?#]+)/)?.[1];
  if (!file) return photo;
  return `https://static.wixstatic.com/media/${file}/v1/fill/w_${width},h_${height},al_t,q_85/photo.jpg`;
}
