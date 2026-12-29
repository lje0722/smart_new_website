import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { ContactCta } from '../../components/ContactCta';
import { TutorList } from '../../components/TutorList';

/**
 * 강사진 — Smart Hakwon
 * Converted from the Claude Design artboard "Tutors-ko.dc.html".
 */
export default function TutorsPage() {
  return (
    <Layout locale="ko" page="tutors">
      <section className="page-hero">
        <Link className="crumb" to="/ko">홈 /{' '}<b>강사진</b></Link>
        <h1>강사진 소개</h1>
        <p>풍부한 경험과 전문성을 갖춘 강사진이 학생 한 명 한 명에게 맞춘 수업을 제공합니다.</p>
      </section>
      <TutorList locale="ko" />
      <ContactCta locale="ko" />
    </Layout>
  );
}
