import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { ContactCta } from '../../components/ContactCta';
import { GradeTabs } from '../../components/GradeTabs';
import { CmsStatus } from '../../components/CmsStatus';
import { toBands } from '../../content/timetables';
import { useCollection, usePageText } from '../../lib/wixCms';

/**
 * Intensive Class — Smart Hakwon
 * Converted from the Claude Design artboard "Summer.dc.html".
 */
export default function IntensivePage() {
  const rows = useCollection('IntensiveTimetable');
  const title = usePageText('intensive-title', 'en');
  return (
    <Layout locale="en" page="intensive">
      <section className="page-hero">
        <Link className="crumb" to="/">Home /{' '}<b>Intensive Class</b></Link>
        <h1>Intensive Class</h1>
        <p>Focused IB and IGCSE Math courses for Grade 5–12 during the school holidays, online and in-centre.</p>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">Schedule</span>
            <h2>{title || '\u00a0'}</h2>
          </div>
          {rows && rows !== 'error' ? (
            <GradeTabs ariaLabel="Grade band" bands={toBands(rows, 'en', 'intensive')} />
          ) : (
            <CmsStatus locale="en" error={rows === 'error'} />
          )}
          <div className="notes">
            <div className="note"><b>Registration</b>KakaoTalk (smarthakwon) or call 8382-1389. Current regular-course students get priority, and some classes may fill before the program starts.</div>
          </div>
        </div>
      </section>
      <ContactCta locale="en" />
    </Layout>
  );
}
