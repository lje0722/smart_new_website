import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { CurriculumTimetable } from '../../components/CurriculumTimetable';
import { TimetableActions } from '../../components/TimetableActions';
import { timetableTimetableEn } from '../../content/timetables';

/**
 * Timetable — Smart Hakwon
 * Converted from the Claude Design artboard "Timetable.dc.html".
 */
export default function TimetablePage() {
  return (
    <Layout locale="en" page="timetable" title="Timetable — Smart Hakwon">
      <section className="page-hero">
        <Link className="crumb" to="/">Home /{' '}<b>Timetable</b></Link>
        <h1>Regular timetable · Aug – Dec 2026</h1>
        <p>Pick a curriculum, then a grade, to see every regular class, day, time and tutor.</p>
        <span className="pill">Once a week · 120 minutes per class</span>
      </section>
      <section className="section tint" id="timetable">
        <div className="wrap">
          <CurriculumTimetable locale="en" bands={timetableTimetableEn} />
          <TimetableActions locale="en" />
          <div className="notes">
            <div className="note"><b>What do A, B and C mean?</b>Some grades have more than one level, shown as A, B or C. Not sure which one fits? Tell us your child's grade and school and we will suggest a class.</div>
            <div className="note" id="fees"><b>Fees</b>Fees depend on the course. Message us with your child's grade for the exact fee.</div>
            <div className="note"><b>What are "Nov" classes?</b>For students taking the IB in the November session — January-intake schools such as ACSI, SJII and HCIS.</div>
            <div className="note"><b>Class size</b>Classes have 7 to 15 students, depending on the course.</div>
            <div className="note"><b>How to register</b>Message us on KakaoTalk (smarthakwon) or WhatsApp (+65 8382 1389). Each class opens once it reaches the minimum number of students.</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
