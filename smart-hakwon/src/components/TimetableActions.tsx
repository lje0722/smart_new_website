import { contact, ui, type Locale } from '../content/site';

/**
 * Inquiry buttons shown under the timetable. On phones the bar stays at the
 * bottom of the screen while the timetable scrolls (`.tt-actions` in global.css).
 * Until `contact.kakaoUrl` is filled in, KakaoTalk shows as a disabled placeholder.
 */
export function TimetableActions({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <div className="tt-actions">
      <p>{t.askTimetable}</p>
      <div className="tt-buttons">
        <a className="btn btn-primary" href={contact.whatsappUrl}>WhatsApp</a>
        {contact.kakaoUrl ? (
          <a className="btn btn-ghost" href={contact.kakaoUrl}>{t.kakaoButton}</a>
        ) : (
          <span className="btn btn-ghost is-pending">{t.kakaoPending}</span>
        )}
      </div>
    </div>
  );
}
