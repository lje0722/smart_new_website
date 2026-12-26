import { KakaoButton } from './KakaoButton';
import { contact, ui, type Locale } from '../content/site';

/**
 * Inquiry buttons shown under the timetable (`.tt-actions` in global.css).
 * KakaoTalk opens the "add by ID" window.
 */
export function TimetableActions({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <div className="tt-actions">
      <p>{t.askTimetable}</p>
      <div className="tt-buttons">
        <a className="btn btn-primary" href={contact.whatsappUrl} data-cta="whatsapp-timetable">WhatsApp</a>
        <KakaoButton locale={locale} className="btn btn-ghost" cta="kakao-timetable">{t.kakaoButton}</KakaoButton>
      </div>
    </div>
  );
}
