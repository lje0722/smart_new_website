import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { ContactCta } from '../../components/ContactCta';
import { TutorList } from '../../components/TutorList';

/**
 * Tutors — Smart Hakwon
 * Converted from the Claude Design artboard "Tutors.dc.html".
 */
export default function TutorsPage() {
  return (
    <Layout locale="en" page="tutors">
      <section className="page-hero">
        <Link className="crumb" to="/">Home /{' '}<b>Tutors</b></Link>
        <h1>Meet our tutors</h1>
        <p>Highly experienced and knowledgeable educators, dedicated to personalised education tailored to each student's needs.</p>
      </section>
      <TutorList locale="en" />
      <ContactCta locale="en" />
    </Layout>
  );
}
