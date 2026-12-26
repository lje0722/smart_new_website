import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { contact } from '../../content/site';
import heroImg from '../../assets/about-classroom.webp';
import studyRoomImg from '../../assets/study-room.webp';
import zoomDokImg from '../../assets/zoom-dok.webp';

/**
 * Home — Smart Hakwon
 * Converted from the Claude Design artboard "Main.dc.html".
 */
export default function HomePage() {
  return (
    <Layout locale="en" page="home" title="Home — Smart Hakwon">
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <span className="pill">ORCHARD ROAD, SINGAPORE · SINCE 2016</span>
            <h1>IB &amp; IGCSE Math, taught by people who know the syllabus</h1>
            <p className="ko" lang="ko">IB/IGCSE Math specialists since 2017 — regular classes for international-school students</p>
            <p className="lead">From Grade 5 to 12, from IGCSE Additional Math to IB Math AA HL. Regular classes meet once a week for 120 minutes.</p>
            <div className="actions"><Link className="btn btn-primary" to="/timetable">View Timetable</Link><Link className="btn btn-ghost" to="/contact">Contact Us</Link></div>
          </div>
          <img className="photo hero-img" src={heroImg} alt="A Smart Hakwon tutor teaching a class at the whiteboard" width="1999" height="786" />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2>Courses by Grade</h2>
          </div>
          <div className="grid g4">
            <Link className="card gate" to="/timetable?course=lower">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z" /><path d="M14 6l3 3" /></svg></div>
              <h3>G5–G8</h3>
              <p>Math and Pre-Algebra that prepare students for IGCSE.</p>
              <span className="link">See class times →</span>
            </Link>
            <Link className="card gate" to="/timetable?course=igcse">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20V4l16 16H4Z" /><path d="M8 16v-3l3 3H8Z" /></svg></div>
              <h3>G9–10 · IGCSE</h3>
              <p>Additional Math and Extended Math, with classes by level. An advanced class starts IB Math AA HL early.</p>
              <span className="link">See class times →</span>
            </Link>
            <Link className="card gate" to="/timetable?course=ib">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg></div>
              <h3>G11–12 · IB</h3>
              <p>Math AA HL and SL. Classes are split by school and exam session (UWC, OFS, November).</p>
              <span className="link">See class times →</span>
            </Link>
            <Link className="card gate" to="/intensive">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" /></svg></div>
              <h3>Holiday intensive</h3>
              <p>Focused courses for Grade 5–12 during the school holidays.</p>
              <span className="link">See intensive class →</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <div className="head">
            <h2>Why Smart Hakwon</h2>
          </div>
          <div className="grid g4">
            <div className="card">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" /></svg></div>
              <h3>IB &amp; IGCSE specialists</h3>
              <p>Focused on IB and IGCSE Math since 2017 — lessons follow the actual syllabus and assessment style.</p>
            </div>
            <div className="card">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <rect x="3" y="4.5" width="18" height="16" rx="2" />
  <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
</svg></div>
              <h3>Classes by grade and level</h3>
              <p>Some grades are split into levels such as A, B and C. In the IB years (G11–12), classes are also arranged by school, such as UWC and OFS, and by exam session.</p>
            </div>
            <div className="card">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5V6a2 2 0 0 1 2-2h13v14.5" /><path d="M6 19.5h13" /><path d="M4 19.5A2 2 0 0 0 6 21.5" /></svg></div>
              <h3>Tutors from top universities</h3>
              <p>Our tutors studied at Imperial College London, Oxford, Columbia and NUS. See each tutor's degrees and experience.</p>
              <Link className="link" to="/tutors">Meet the tutors →</Link>
            </div>
            <div className="card">
              <div className="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></svg></div>
              <h3>Final exam preparation</h3>
              <p>Unit-specific questions, curated notes, mock exams, final summaries and Tuesday tutorials before finals.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2>Support Beyond Class</h2>
          </div>
          <div className="grid g2">
            <div className="card study-card">
              <img src={studyRoomImg} alt="The Smart Hakwon study room, with rows of desks facing a window" width="1672" height="941" loading="lazy" />
              <div className="body">
                <h3>Study room</h3>
                <p>Our students can come in to study before or after class, or on days without a lesson.</p>
              </div>
            </div>
            <div className="card study-card">
              <div className="ai-photo">
                <img src={zoomDokImg} alt="A student writing math solutions at a desk during an online study session on a laptop" width="1536" height="1024" loading="lazy" />
                <span className="ai-label">AI image</span>
              </div>
              <div className="body">
                <h3>Zoom Dok: Online Study Room</h3>
                <p>We provide a supportive study environment for students at home. They set their own goals, study alongside their peers, and can ask tutors for help during each session.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">Testimonials</span>
            <h2>Listen to the stories of students who achieved their goals</h2>
          </div>
          <div className="testi">
            <p className="quote">“Smart Hakwon was a place where I nurtured and expanded my love for math, and had influenced my life in many ways.”</p>
            <p className="who">—{' '}<b>Kim</b>{' '}· Imperial College London · Mathematics</p>
            <details className="more">
              <summary>Read the full story{' '}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
              <div className="full">
                <p>I attended the Hakwon for around 2 and a half years, and every Saturday, I was excited to go meet Sunny and learn math. He always encouraged questions, and would ensure we got plenty of time every lesson to clear them up. I feel like it helped us target the specific things that were hindering our progress, but it also allowed us to listen to what other people found difficult, preparing us even more.</p>
                <p>As for exam prep, the plethora of unit specific questions available, as well as the carefully curated unit notes were very helpful. There were also many extra sessions to prepare for exams such as Mock exams, final summaries, and Tuesday Tutorial sessions, which allowed students to devote as much or as little time they needed.</p>
                <p>Ultimately, what makes Smart Hakwon a special place for me is Sunny’s care and attention to every student and their progress, where you truly feel encouraged and shameless in trying harder. He is a role model for all students, and also a friend who will always be there for you.</p>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <div className="head solo">
            <h2>Contact Us</h2>
            <p>Tell us your child's grade and school, and we will recommend a suitable class.</p>
            <div className="actions"><a className="btn btn-primary" href={contact.whatsappUrl}>WhatsApp</a><Link className="btn btn-ghost" to="/contact">Contact Page</Link></div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
