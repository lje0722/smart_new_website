import { KakaoButton } from './KakaoButton';
import { contact, ui, type Locale } from '../content/site';

function KakaoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3.5C6.8 3.5 2.6 6.8 2.6 10.9c0 2.6 1.7 4.9 4.3 6.2l-.9 3.3c-.1.4.3.7.6.5l4-2.6c.5.1.9.1 1.4.1 5.2 0 9.4-3.3 9.4-7.4S17.2 3.5 12 3.5Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 20.5 4.9 16A8.6 8.6 0 1 1 8 19.1l-4.5 1.4Z" />
      <path fill="currentColor" stroke="none" d="M9 7.6c.3-.3.8-.3 1 .1l.8 1.9c.1.3 0 .5-.3.9l-.4.4c.7 1.4 1.7 2.4 3.2 3.1l.6-.7c.2-.3.5-.3.8-.2l1.8.9c.3.2.4.4.3.8-.2 1-1.2 1.8-2.2 1.7-3.6-.4-7-3.8-7.2-7 0-.8.7-1.5 1.6-1.9Z" />
    </svg>
  );
}

/**
 * Inquiry buttons fixed to the bottom-right corner of every page (see `.float-cta`
 * in global.css). `compact` shows round icons on wide screens too, as on phones,
 * so they stay clear of the contact form. WhatsApp opens directly; KakaoTalk opens the "add by ID" window.
 */
export function FloatingContact({ locale, compact }: { locale: Locale; compact?: boolean }) {
  const kakaoName = ui[locale].kakaoButton;
  const kakao = (
    <KakaoButton key="kakao" locale={locale} className="float-btn kakao" cta="kakao-floating" label={kakaoName}>
      <KakaoIcon />
      <span>{kakaoName}</span>
    </KakaoButton>
  );
  const whatsapp = (
    <a key="whatsapp" className="float-btn whatsapp" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-cta="whatsapp-floating">
      <WhatsAppIcon />
      <span>WhatsApp</span>
    </a>
  );
  return <div className={compact ? 'float-cta compact' : 'float-cta'}>{locale === 'ko' ? [kakao, whatsapp] : [whatsapp, kakao]}</div>;
}
