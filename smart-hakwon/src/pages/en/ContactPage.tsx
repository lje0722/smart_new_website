import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { contact, ui } from '../../content/site';
import { KakaoButton } from '../../components/KakaoButton';
import { DemoForm } from '../../components/DemoForm';

/**
 * Contact — Smart Hakwon
 * Converted from the Claude Design artboard "Contact.dc.html".
 */
export default function ContactPage() {
  return (
    <Layout locale="en" page="contact">
      <section className="page-hero">
        <Link className="crumb" to="/">Home /{' '}<b>Contact</b></Link>
        <h1>Contact us</h1>
        <p>Questions about classes, placement or the timetable — we're happy to help.</p>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="info">
            <span className="eyebrow">Contact</span>
            <h2>Contact details and how to find us</h2>
            <p lang="ko" style={{ margin: 0, color: "#3B4A63" }}>KakaoTalk is the fastest way to reach us. KakaoTalk ID{' '}<b style={{ color: "var(--navy)" }}>smarthakwon</b></p>
            <a className="row" href={"https://www.google.com/maps/search/?api=1&query=545+Orchard+Road+%2308-10+Far+East+Shopping+Centre+Singapore+238882"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
  <circle cx="12" cy="9.5" r="2.3" />
</svg><span>545 Orchard Road, #08-10,<br />Far East Shopping Centre, Singapore 238882<br /><b className="link">Open in Google Maps →</b></span></a>
            <a className="row" href="tel:+6583821389"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2C9.5 21 3 14.5 3 6a2 2 0 0 1 2-2Z" /></svg><span>+65 8382 1389{' '}<span style={{ color: "var(--muted)" }}>(Call · WhatsApp)</span></span></a>
            <a className="row" href="mailto:enquiry@smarthakwon.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16v12H4V6Z" /><path d="M4 7l8 6 8-6" /></svg><span>enquiry@smarthakwon.com</span></a>
            <div className="chips"><a className="btn btn-primary btn-sm" href={contact.whatsappUrl} data-cta="whatsapp-contact-page">WhatsApp</a><KakaoButton locale="en" className="btn btn-ghost btn-sm" cta="kakao-contact-page">{ui['en'].kakaoButton}</KakaoButton></div>
            {contact.mapEmbedUrl && <iframe className="map" src={contact.mapEmbedUrl} title="Map to Smart Hakwon" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
            <p className="visit"><b style={{ color: "var(--navy)" }}>Getting here</b><br />Nearest MRT: Orchard (NS22 / TE14). We are on level 8 of Far East Shopping Centre, unit #08-10. Please note this is not Far East Plaza on Scotts Road.</p>
            {contact.hours.en && <p className="visit"><b style={{ color: "var(--navy)" }}>Opening hours</b><br />{contact.hours.en}</p>}
          </div>
          <DemoForm name="contact" locale="en" className="f">
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-first">Name</label>
                <input id="c-first" autoComplete="name" name="c-first" />
              </div>
              <div className="fld">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" type="email" autoComplete="email" name="c-email" />
              </div>
            </div>
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-phone">Contact number</label>
                <input id="c-phone" type="tel" autoComplete="tel" name="c-phone" />
              </div>
              <div className="fld">
                <label htmlFor="c-rel">Relationship to student</label>
                <select id="c-rel" name="c-rel">
                  <option value="학부모">Parent</option>
                  <option value="학생">Student</option>
                  <option value="기타">Other</option>
                </select>
              </div>
            </div>
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-grade">Grade</label>
                <input id="c-grade" placeholder="e.g. G10" name="c-grade" />
              </div>
              <div className="fld">
                <label htmlFor="c-school">School</label>
                <input id="c-school" placeholder="e.g. UWC Dover" name="c-school" />
              </div>
            </div>
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-subject">Subject</label>
                <input id="c-subject" placeholder="e.g. IB Math AA HL" name="c-subject" />
              </div>
              <div className="fld">
                <label htmlFor="c-source">How did you hear about us? *</label>
                <select id="c-source" name="c-source" required>
                  <option value="">Please select</option>
                  <option value="지인 소개">Friend or family</option>
                  <option value="구글 검색">Google Search</option>
                  <option value="구글 지도">Google Maps</option>
                  <option value="네이버 블로그">Naver Blog</option>
                  <option value="인스타그램">Instagram</option>
                  <option value="간판">Street sign</option>
                  <option value="기타">Other</option>
                </select>
              </div>
            </div>
            <div className="fld">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="c-msg" />
            </div>
            <p className="consent">By submitting, you agree to our{' '}<Link to="/privacy">Privacy Policy</Link>{' '}(PDPA).</p>
            <button className="btn btn-primary" type="submit">Send Enquiry</button>
          </DemoForm>
        </div>
      </section>
    </Layout>
  );
}
