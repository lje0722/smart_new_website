import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { CurriculumTimetable } from '../../components/CurriculumTimetable';
import { TimetableActions } from '../../components/TimetableActions';
import { TuitionFees } from '../../components/TuitionFees';
import { CmsStatus } from '../../components/CmsStatus';
import { toBands } from '../../content/timetables';
import { useCollection, usePageText } from '../../lib/wixCms';

/**
 * Timetable — Smart Hakwon
 * Converted from the Claude Design artboard "Timetable.dc.html".
 */
export default function TimetablePage() {
  const rows = useCollection('Timetable');
  const period = usePageText('timetable-period', 'en');
  return (
    <Layout locale="en" page="timetable">
      <section className="page-hero tt-hero">
        <Link className="crumb" to="/">Home /{' '}<b>Timetable</b></Link>
        <h1>Regular Timetable</h1>
        <p className="sub">{(period ? `${period} · ` : '') + 'Once a week, 120 minutes per class'}</p>
      </section>
      <section className="section tint" id="timetable">
        <div className="wrap">
          {rows && rows !== 'error' ? (
            <CurriculumTimetable locale="en" bands={toBands(rows, 'en', 'regular')} />
          ) : (
            <CmsStatus locale="en" error={rows === 'error'} />
          )}
          <TuitionFees locale="en" />
          <TimetableActions locale="en" />
          <div className="notes">
            <div className="note"><b>What do S, A, B and C mean?</b>We run classes by level so that each student is taught at the right level. Based on the level test result, we place each student in the class that best fits their understanding of math and current level.</div>
            <div className="note"><b>What are "Nov" classes?</b>For students at schools that start in January, such as ACSI, SJII and HCIS. A class opens with 3 or more students, so please ask us if your child's grade is not listed.</div>
            <div className="note"><b>Class size</b>Classes have 3 to 10 students, depending on the course.</div>
            <div className="note"><b>How to register</b>Message us on KakaoTalk (smarthakwon) or WhatsApp (+65 8382 1389). Each class opens once it reaches the minimum number of students.</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
