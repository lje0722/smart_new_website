import { Link } from 'react-router-dom';
import { KakaoButton } from './KakaoButton';
import { contact, pathFor, ui, type Locale } from '../content/site';

/** "Contact Us" block at the bottom of a page. KakaoTalk opens the "add by ID" window. */
export function ContactCta({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <section className="section tint">
      <div className="wrap">
        <div className="head solo">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaBody}</p>
          <div className="actions">
            <a className="btn btn-primary" href={contact.whatsappUrl} data-cta="whatsapp-contact-block">WhatsApp</a>
            <KakaoButton locale={locale} className="btn btn-ghost" cta="kakao-contact-block">{t.kakaoButton}</KakaoButton>
            <Link className="btn btn-ghost" to={pathFor('contact', locale)}>{t.ctaPage}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
