import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { CurriculumTimetable } from '../../components/CurriculumTimetable';
import { TimetableActions } from '../../components/TimetableActions';
import { TuitionFees } from '../../components/TuitionFees';
import { CmsStatus } from '../../components/CmsStatus';
import { toBands } from '../../content/timetables';
import { useCollection, usePageText } from '../../lib/wixCms';

/**
 * 시간표 — Smart Hakwon
 * Converted from the Claude Design artboard "Timetable-ko.dc.html".
 */
export default function TimetablePage() {
  const rows = useCollection('Timetable');
  const period = usePageText('timetable-period', 'ko');
  return (
    <Layout locale="ko" page="timetable">
      <section className="page-hero tt-hero">
        <Link className="crumb" to="/ko">홈 /{' '}<b>시간표</b></Link>
        <h1>정규반 시간표</h1>
        <p className="sub">{(period ? `${period} · ` : '') + '주 1회 120분 수업'}</p>
      </section>
      <section className="section tint" id="timetable">
        <div className="wrap">
          {rows && rows !== 'error' ? (
            <CurriculumTimetable locale="ko" bands={toBands(rows, 'ko', 'regular')} />
          ) : (
            <CmsStatus locale="ko" error={rows === 'error'} />
          )}
          <TuitionFees locale="ko" />
          <TimetableActions locale="ko" />
          <div className="notes">
            <div className="note"><b>S, A, B, C반은 무엇인가요?</b>학생의 학습 수준에 맞는 수업을 제공하기 위해 수준별로 반을 운영하고 있습니다. 레벨테스트 결과를 바탕으로 학생의 수학적 이해도와 학습 수준에 가장 적합한 반으로 배정합니다.</div>
            <div className="note"><b>"Nov"반이란?</b>1월에 학기를 시작하는 학교(ACSI, SJII, HCIS 등) 학생을 위한 반입니다. 3명 이상 모이면 반이 열리니, 시간표에 없는 학년도 문의해 주세요.</div>
            <div className="note"><b>반 인원</b>반 인원은 과정에 따라 3~10명입니다.</div>
            <div className="note"><b>등록 방법</b>카카오톡(smarthakwon) 또는 WhatsApp(+65 8382 1389)으로 문의해 주세요. 각 반은 최소 인원이 모이면 개강합니다.</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
