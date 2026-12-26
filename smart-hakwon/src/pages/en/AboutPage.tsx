import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { ContactCta } from '../../components/ContactCta';
import aboutImg from '../../assets/about-classroom.webp';

/**
 * About — Smart Hakwon
 * Converted from the Claude Design artboard "About.dc.html".
 */
export default function AboutPage() {
  return (
    <Layout locale="en" page="about" title="About — Smart Hakwon">
      <section className="about-hero">
        <div className="wrap">
          <Link className="crumb" to="/">Home /{' '}<b>About</b></Link>
          <span className="eyebrow">About Smart Hakwon</span>
          <h1>IB and IGCSE Math for International School Students</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <img className="about-photo" src={aboutImg} alt="A Smart Hakwon tutor teaching students in a classroom" width="1999" height="786" />
          <div className="about-intro">
            <p className="about-lead">Founded in 2016, Smart Hakwon has specialised in IB and IGCSE Math since 2017.</p>
            <div className="about-body">
              <p>We teach students from Grade 5 to 12 in classes arranged by grade and level. IB classes are also arranged by school and exam session.</p>
            </div>
          </div>
          <div className="about-facts">
            <div><b>Taught by our director</b><span>Imperial College London Mathematics graduate with 15+ years of teaching. Leads key IB and IGCSE classes</span></div>
            <div><b>30+ regular classes</b><span>From G5 to G12, by grade and subject</span></div>
            <div><b>IB classes by school</b><span>From G11, paced for schools such as UWC and OFS</span></div>
            <div><b>Support beyond class</b><span>Study room and Zoom Dok, our online study room</span></div>
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap vision">
          <div>
            <span className="eyebrow">Our belief</span>
            <h2 className="serif">Vision</h2>
          </div>
          <div className="vision-text">
            <p className="big">Children want to do better than they currently are and have the potential to improve.</p>
            <p>We consider it a fundamental principle to communicate and connect with them to instill a belief that they can succeed. We believe there are still many ways to support our students, and we continuously strive to find those methods.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">What sets us apart</span>
            <h2>Why Smart Hakwon?</h2>
          </div>
          <div className="grid g2">
            <div className="why-card">
              <div className="why-top">
                <span className="num">01</span>
                <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" /></svg></div>
              </div>
              <h3>Specialization in IB/IGCSE Math</h3>
              <p>Our expertise lies in delivering comprehensive education in IB/IGCSE math, ensuring that students develop a strong foundation in this subject. With a focus on quality teaching and personalized attention, we aim to enhance students' understanding and performance in this critical area of study.</p>
            </div>
            <div className="why-card">
              <div className="why-top">
                <span className="num">02</span>
                <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5V6a2 2 0 0 1 2-2h13v14.5" /><path d="M6 19.5h13" /><path d="M4 19.5A2 2 0 0 0 6 21.5" /></svg></div>
              </div>
              <h3>Continuous Learning and Improvement</h3>
              <p>We are committed to continuously enhancing our teaching methodologies and staying updated with the latest educational practices.</p>
              <p>Through regular professional development and educational research, we strive to provide an enriching learning experience for our students.</p>
            </div>
          </div>
        </div>
      </section>
      <ContactCta locale="en" />
    </Layout>
  );
}
