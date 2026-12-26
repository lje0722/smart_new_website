import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GradeTabs } from './GradeTabs';
import { ScheduleTable } from './ScheduleTable';
import { ui, type Locale } from '../content/site';
import { splitByGrade, type ScheduleBand } from '../content/timetables';

interface CurriculumTimetableProps {
  locale: Locale;
  bands: ScheduleBand[];
}

/**
 * Timetable grouped by curriculum. Picking a curriculum lists all its classes
 * under one heading per grade; the grade buttons narrow the list to one grade.
 * `?course=igcse` in the URL opens that curriculum first (used by the home page cards).
 */
export function CurriculumTimetable({ locale, bands }: CurriculumTimetableProps) {
  const t = ui[locale];
  const [params] = useSearchParams();
  return (
    <GradeTabs
      ariaLabel={t.curriculum}
      bands={bands}
      compact
      initialId={params.get('course')}
      renderPanel={(band, panelProps) => (
        <div role="tabpanel" {...panelProps}>
          <GradeGroups key={band.id} band={band} allLabel={t.allGrades} ariaLabel={t.grade} />
        </div>
      )}
    />
  );
}

function GradeGroups({ band, allLabel, ariaLabel }: { band: ScheduleBand; allLabel: string; ariaLabel: string }) {
  const [grade, setGrade] = useState<string | null>(null);
  const groups = splitByGrade([band]);
  const options = [{ id: null, label: allLabel }, ...groups.map((g) => ({ id: g.id, label: g.label }))];

  return (
    <>
      <div className="grade-filter" role="group" aria-label={ariaLabel}>
        {options.map((o) => (
          <button key={o.label} type="button" className="chip" aria-pressed={grade === o.id} onClick={() => setGrade(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
      {groups
        .filter((g) => grade === null || g.id === grade)
        .map((g) => (
          <section className="grade-group" key={g.id} aria-label={g.label}>
            <h2>{g.label}</h2>
            <ScheduleTable band={{ ...g, columns: g.columns.filter((c) => c.key !== 'gr'), gridTemplateColumns: '1.5fr 1.4fr .6fr 1fr .9fr' }} />
          </section>
        ))}
    </>
  );
}
