import type { ClassRow } from '../lib/wixCms';
import type { Locale } from './site';

/**
 * Shapes the class rows of the Wix CMS ("Timetable", "IntensiveTimetable") into tables.
 * Edit classes in the Wix dashboard, not here — the pages render them through
 * <GradeTabs> / <ScheduleTable>. Tuition fees are still edited here.
 * Column keys double as CSS classes (c1 = course, gr = grade, cl = class,
 * dy = day, tm = time, tut = tutor) which drive the mobile card layout.
 */

export interface ScheduleColumn {
  key: string;
  label: string;
}

export interface ScheduleBand {
  id: string;
  label: string;
  /** Tab text on phones; the full label is used when missing. */
  short?: string;
  columns: ScheduleColumn[];
  rows: Record<string, string>[];
  /** Optional per-table column widths (CSS grid-template-columns). */
  gridTemplateColumns?: string;
}

/** Tuition fees per 120-minute lesson (SGD), shown under the regular timetable. */
export const tuitionFees: { grades: string; fee: string }[] = [
  { grades: 'G11–12', fee: 'S$130' },
  { grades: 'G9–10', fee: 'S$110' },
  { grades: 'G7–8', fee: 'S$100' },
  { grades: 'G5–6', fee: 'S$95' },
];

/** Class names left out on phones: empty ones and ones that only repeat the course name. */
export const phoneHiddenClasses = ['—', 'G10 Advanced', 'G10 선행반'];

/** Regroups grade bands into one tab per grade (G12, G11, …), in row order. */
export function splitByGrade(bands: ScheduleBand[]): ScheduleBand[] {
  const byGrade = new Map<string, ScheduleBand>();
  for (const band of bands) {
    for (const row of band.rows) {
      const existing = byGrade.get(row.gr);
      if (existing) existing.rows.push(row);
      else byGrade.set(row.gr, { ...band, id: row.gr, label: row.gr, rows: [row] });
    }
  }
  return [...byGrade.values()];
}

const labels = {
  ko: { ib: 'G11–12 · IB 수학', igcse: 'G9–10 · IGCSE 수학', lower: 'G5–G8 수학', c1: '과목', gr: '학년', cl: '반', dy: '요일', tm: '시간', tut: '강사' },
  en: { ib: 'G11–12 · IB Math', igcse: 'G9–10 · IGCSE Math', lower: 'G5–G8 Math', c1: 'Course', gr: 'Grade', cl: 'Class', dy: 'Day', tm: 'Time', tut: 'Tutor' },
};

const bandShort = { ib: 'IB', igcse: 'IGCSE', lower: 'G5–G8' };

const englishDays: Record<string, string> = { 월: 'Mon', 화: 'Tue', 수: 'Wed', 목: 'Thu', 금: 'Fri', 토: 'Sat', 일: 'Sun' };

/** The tab of a grade: G11 and up, G9–10, or below. */
function bandOf(grade: string): keyof typeof bandShort {
  const n = Number(grade.replace(/\D/g, ''));
  return n >= 11 ? 'ib' : n >= 9 ? 'igcse' : 'lower';
}

/** Groups CMS rows into the tabs of the regular or the intensive timetable. */
export function toBands(rows: ClassRow[], locale: Locale, kind: 'regular' | 'intensive'): ScheduleBand[] {
  const t = labels[locale];
  const pick = (ko?: string, en?: string) => (locale === 'ko' ? ko || en : en || ko) || '—';
  const keys = kind === 'regular' ? (['c1', 'gr', 'cl', 'dy', 'tm', 'tut'] as const) : (['gr', 'c1', 'dy', 'tm', 'tut'] as const);
  const columns = keys.map((key) => ({ key, label: key === 'dy' && kind === 'intensive' && locale === 'en' ? 'Days' : t[key] }));
  return (['ib', 'igcse', 'lower'] as const)
    .map((id) => ({
      id,
      label: t[id],
      short: bandShort[id],
      columns,
      gridTemplateColumns: kind === 'intensive' ? '.5fr 1.6fr 1.2fr 1.2fr .8fr' : undefined,
      rows: rows
        .filter((r) => bandOf(r.grade) === id)
        .map((r) => ({
          c1: pick(r.courseKo, r.courseEn),
          gr: r.grade,
          cl: pick(r.classKo, r.classEn),
          dy: locale === 'en' ? r.day.replace(/[월화수목금토일]/g, (d) => englishDays[d]) : r.day,
          tm: r.time,
          tut: r.tutor,
        })),
    }))
    .filter((b) => b.rows.length > 0);
}
