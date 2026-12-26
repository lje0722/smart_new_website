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
 * under one heading per grade.
 * `?course=igcse` in the URL opens that curriculum first (used by the home page cards).
 */
export function CurriculumTimetable({ locale, bands }: CurriculumTimetableProps) {
  const t = ui[locale];
  const [params] = useSearchParams();
  return (
    <GradeTabs
      ariaLabel={t.curriculum}
      bands={bands}
      initialId={params.get('course')}
      renderPanel={(band, panelProps) => (
        <div role="tabpanel" key={band.id} {...panelProps}>
          <GradeGroups key={band.id} band={band} />
        </div>
      )}
    />
  );
}

function GradeGroups({ band }: { band: ScheduleBand }) {
  return (
    <>
      {splitByGrade([band]).map((g) => (
        <section className="grade-group" key={g.id} aria-label={g.label}>
          <div className="grade-head">
            <h2>{g.label}</h2>
          </div>
          <ScheduleTable band={{ ...g, columns: g.columns.filter((c) => c.key !== 'gr'), gridTemplateColumns: '1.5fr 1.4fr .6fr 1fr .9fr' }} />
        </section>
      ))}
    </>
  );
}
