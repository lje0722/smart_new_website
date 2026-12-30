import { Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { contact, ui } from '../../content/site';
import { KakaoButton } from '../../components/KakaoButton';
import { DemoForm } from '../../components/DemoForm';

/**
 * 상담 문의 — Smart Hakwon
 * Converted from the Claude Design artboard "Contact-ko.dc.html".
 */
export default function ContactPage() {
  return (
    <Layout locale="ko" page="contact">
      <section className="page-hero">
        <Link className="crumb" to="/ko">홈 /{' '}<b>상담 문의</b></Link>
        <h1>상담 문의</h1>
        <p>수업, 반 배정, 시간표 등 궁금한 점을 편하게 문의해 주세요.</p>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="info">
            <span className="eyebrow">상담 문의</span>
            <h2>연락처와 오시는 길</h2>
            <p lang="ko" style={{ margin: 0, color: "#3B4A63" }}>상담·등록은 카카오톡이 가장 빠릅니다. 카카오톡 ID{' '}<b style={{ color: "var(--navy)" }}>smarthakwon</b></p>
            <a className="row" href={"https://www.google.com/maps/search/?api=1&query=545+Orchard+Road+%2308-10+Far+East+Shopping+Centre+Singapore+238882"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
  <circle cx="12" cy="9.5" r="2.3" />
</svg><span>545 Orchard Road, #08-10,<br />Far East Shopping Centre, Singapore 238882<br /><b className="link">Google 지도에서 보기 →</b></span></a>
            <a className="row" href="tel:+6583821389"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2C9.5 21 3 14.5 3 6a2 2 0 0 1 2-2Z" /></svg><span>+65 8382 1389{' '}<span style={{ color: "var(--muted)" }}>(전화 · WhatsApp)</span></span></a>
            <a className="row" href="mailto:enquiry@smarthakwon.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3B6F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16v12H4V6Z" /><path d="M4 7l8 6 8-6" /></svg><span>enquiry@smarthakwon.com</span></a>
            <div className="chips"><a className="btn btn-primary btn-sm" href={contact.whatsappUrl} data-cta="whatsapp-contact-page">WhatsApp</a><KakaoButton locale="ko" className="btn btn-ghost btn-sm" cta="kakao-contact-page">{ui['ko'].kakaoButton}</KakaoButton></div>
            {contact.mapEmbedUrl && <iframe className="map" src={contact.mapEmbedUrl} title="스마트학원 위치 지도" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
            <p className="visit"><b style={{ color: "var(--navy)" }}>오시는 길</b><br />가까운 MRT는 Orchard역(NS22 / TE14)입니다. Far East Shopping Centre 8층 #08-10호로 오세요. Scotts Road의 Far East Plaza와는 다른 건물입니다.</p>
            {contact.hours.ko && <p className="visit"><b style={{ color: "var(--navy)" }}>운영 시간</b><br />{contact.hours.ko}</p>}
          </div>
          <DemoForm name="contact" locale="ko" className="f">
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-first">이름</label>
                <input id="c-first" autoComplete="name" name="c-first" />
              </div>
              <div className="fld">
                <label htmlFor="c-email">이메일</label>
                <input id="c-email" type="email" autoComplete="email" name="c-email" />
              </div>
            </div>
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-phone">연락처</label>
                <input id="c-phone" type="tel" autoComplete="tel" name="c-phone" />
              </div>
              <div className="fld">
                <label htmlFor="c-rel">학생과의 관계</label>
                <select id="c-rel" name="c-rel">
                  <option>학부모</option>
                  <option>학생</option>
                  <option>기타</option>
                </select>
              </div>
            </div>
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-grade">학년</label>
                <input id="c-grade" placeholder="예: G10" name="c-grade" />
              </div>
              <div className="fld">
                <label htmlFor="c-school">학교</label>
                <input id="c-school" placeholder="예: UWC Dover" name="c-school" />
              </div>
            </div>
            <div className="fr">
              <div className="fld">
                <label htmlFor="c-subject">과목</label>
                <input id="c-subject" placeholder="예: IB Math AA HL" name="c-subject" />
              </div>
              <div className="fld">
                <label htmlFor="c-source">어떻게 알게 되셨나요? *</label>
                <select id="c-source" name="c-source" required>
                  <option value="">선택해 주세요</option>
                  <option>지인 소개</option>
                  <option>구글 검색</option>
                  <option>구글 지도</option>
                  <option>네이버 블로그</option>
                  <option>인스타그램</option>
                  <option>간판</option>
                  <option>기타</option>
                </select>
              </div>
            </div>
            <div className="fld">
              <label htmlFor="c-msg">문의 내용</label>
              <textarea id="c-msg" name="c-msg" />
            </div>
            <p className="consent">제출하시면{' '}<Link to="/ko/privacy">개인정보처리방침</Link>{' '}(PDPA)에 동의하는 것으로 간주됩니다.</p>
            <button className="btn btn-primary" type="submit">문의 보내기</button>
          </DemoForm>
        </div>
      </section>
    </Layout>
  );
}
