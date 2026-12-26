import type { Locale } from '../content/site';
import { tuitionFees } from '../content/timetables';

const copy: Record<Locale, { title: string; unit: string }> = {
  en: { title: 'Fees', unit: 'Per 120-minute lesson · Singapore dollars' },
  ko: { title: '수강료', unit: '1회 120분 수업 기준 · 싱가포르 달러' },
};

/** Fee box under the regular timetable. The same for every curriculum tab; `#fees` links here. */
export function TuitionFees({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="fees" id="fees" aria-labelledby="fees-title">
      <div className="fees-head">
        <h2 id="fees-title">{t.title}</h2>
        <span>{t.unit}</span>
      </div>
      <dl>
        {tuitionFees.map((f) => (
          <div key={f.grades}>
            <dt>{f.grades}</dt>
            <dd>{f.fee}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
