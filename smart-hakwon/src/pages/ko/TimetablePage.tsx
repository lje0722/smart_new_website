import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { CurriculumTimetable } from '../../components/CurriculumTimetable';
import { TimetableActions } from '../../components/TimetableActions';
import { TuitionFees } from '../../components/TuitionFees';
import { timetableTimetableKo } from '../../content/timetables';

/**
 * 시간표 — Smart Hakwon
 * Converted from the Claude Design artboard "Timetable-ko.dc.html".
 */
export default function TimetablePage() {
  return (
    <Layout locale="ko" page="timetable" title="시간표 — Smart Hakwon">
      <section className="page-hero tt-hero">
        <Link className="crumb" to="/ko">홈 /{' '}<b>시간표</b></Link>
        <h1>정규반 시간표</h1>
        <p className="sub">2026년 8월–2027년 6월 · 주 1회 120분 수업</p>
      </section>
      <section className="section tint" id="timetable">
        <div className="wrap">
          <CurriculumTimetable locale="ko" bands={timetableTimetableKo} />
          <TuitionFees locale="ko" />
          <TimetableActions locale="ko" />
          <div className="notes">
            <div className="note"><b>A, B, C반은 무엇인가요?</b>일부 학년은 단계에 따라 A, B, C 등으로 반을 나눕니다. 어느 반이 맞을지 모르시면 자녀의 학년과 학교를 알려주세요. 맞는 반을 안내해 드립니다.</div>
            <div className="note"><b>"Nov"반이란?</b>1월에 학기를 시작하는 학교(ACSI, SJII, HCIS 등) 학생을 위한 반입니다. 3명 이상 모이면 반이 열리니, 시간표에 없는 학년도 문의해 주세요.</div>
            <div className="note"><b>반 인원</b>반 인원은 과정에 따라 3~10명입니다.</div>
            <div className="note"><b>등록 방법</b>카카오톡(smarthakwon) 또는 WhatsApp(+65 8382 1389)으로 문의해 주세요. 각 반은 최소 인원이 모이면 개강합니다.</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
