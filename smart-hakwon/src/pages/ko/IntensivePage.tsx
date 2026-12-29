import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { ContactCta } from '../../components/ContactCta';
import { GradeTabs } from '../../components/GradeTabs';
import { CmsStatus } from '../../components/CmsStatus';
import { toBands } from '../../content/timetables';
import { useCollection, usePageText } from '../../lib/wixCms';

/**
 * 방학 특강 — Smart Hakwon
 * Converted from the Claude Design artboard "Summer-ko.dc.html".
 */
export default function IntensivePage() {
  const rows = useCollection('IntensiveTimetable');
  const title = usePageText('intensive-title', 'ko');
  return (
    <Layout locale="ko" page="intensive">
      <section className="page-hero">
        <Link className="crumb" to="/ko">홈 /{' '}<b>방학 특강</b></Link>
        <h1>방학 특강</h1>
        <p>Grade 5–12 대상 방학 기간 IB·IGCSE 수학 집중 과정 (온라인·학원 수업).</p>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">시간표</span>
            <h2>{title || '\u00a0'}</h2>
          </div>
          {rows && rows !== 'error' ? (
            <GradeTabs ariaLabel="학년 선택" bands={toBands(rows, 'ko', 'intensive')} />
          ) : (
            <CmsStatus locale="ko" error={rows === 'error'} />
          )}
          <div className="notes">
            <div className="note"><b>등록 안내</b>카카오톡(smarthakwon) 또는 전화 8382-1389로 문의해 주세요. 정규반 재원생이 우선 등록되며, 일부 반은 개강 전 마감될 수 있습니다.</div>
          </div>
        </div>
      </section>
      <ContactCta locale="ko" />
    </Layout>
  );
}
