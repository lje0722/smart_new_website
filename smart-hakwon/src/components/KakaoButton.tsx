import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { contact, type Locale } from '../content/site';

const copy = {
  en: {
    title: 'Contact us on KakaoTalk',
    button: 'Copy ID',
    copied: 'Copied',
    help: 'In KakaoTalk, choose Add Friends, select "KakaoTalk ID" and paste our ID.',
    close: 'Close',
    qr: 'KakaoTalk QR code',
  },
  ko: {
    title: '카카오톡으로 문의하기',
    button: '아이디 복사',
    copied: '복사되었습니다',
    help: '카카오톡 친구 추가에서 "카카오톡 ID"를 선택하고 붙여넣어 주세요.',
    close: '닫기',
    qr: '카카오톡 QR 코드',
  },
} satisfies Record<Locale, Record<string, string>>;

interface KakaoButtonProps {
  locale: Locale;
  className: string;
  /** Click-tracking name, e.g. "kakao-floating". */
  cta: string;
  label?: string;
  children: ReactNode;
}

/** A KakaoTalk button that opens a small "add us by ID" window instead of a link. */
export function KakaoButton({ locale, className, cta, label, children }: KakaoButtonProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={triggerRef} type="button" className={className} aria-haspopup="dialog" aria-label={label} data-cta={cta} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && createPortal(<KakaoDialog locale={locale} trigger={triggerRef.current} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function KakaoDialog({ locale, trigger, onClose }: { locale: Locale; trigger: HTMLElement | null; onClose: () => void }) {
  const t = copy[locale];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const idRef = useRef<HTMLSpanElement>(null);
  const [copied, setCopied] = useState(false);

  // On wide screens the window sits beside its button; phones use the bottom sheet from the CSS.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const place = () => {
      dialog.style.left = dialog.style.top = '';
      if (!trigger || window.matchMedia('(max-width: 720px)').matches) return;
      const b = trigger.getBoundingClientRect();
      const { offsetWidth: w, offsetHeight: h } = dialog;
      const { clientWidth: vw, clientHeight: vh } = document.documentElement;
      const clamp = (value: number, max: number) => Math.max(8, Math.min(value, max - 8));
      const atRightEdge = vw - b.right < 40;
      const below = b.bottom + 10 + h <= vh - 8;
      dialog.style.left = `${clamp(atRightEdge ? b.left - w - 12 : b.left, vw - w)}px`;
      dialog.style.top = `${clamp(atRightEdge ? b.bottom - h : below ? b.bottom + 10 : b.top - h - 10, vh - h)}px`;
    };

    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
    };
  }, [trigger]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(contact.kakaoId);
      setCopied(true);
    } catch {
      // Older or restricted browsers: select the ID, so it can at least be copied by hand.
      const selection = window.getSelection();
      if (!selection || !idRef.current) return;
      selection.selectAllChildren(idRef.current);
      if (document.execCommand('copy')) setCopied(true);
    }
  };

  const close = () => {
    dialogRef.current?.close(); // also returns focus to the button
    onClose();
  };

  return (
    <dialog ref={dialogRef} className="kakao-dialog" aria-labelledby="kakao-dialog-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="kakao-box">
        <button type="button" className="kakao-close" aria-label={t.close} onClick={close}>×</button>
        <h2 id="kakao-dialog-title">{t.title}</h2>
        <div className="kakao-id">
          <span ref={idRef}>{contact.kakaoId}</span>
          <button type="button" className="btn btn-primary btn-sm" data-cta="kakao-copy-id" onClick={copyId}>
            <span aria-live="polite">{copied ? t.copied : t.button}</span>
          </button>
        </div>
        <p>{t.help}</p>
        {contact.kakaoQr && <img className="kakao-qr" src={contact.kakaoQr} alt={t.qr} width="160" height="160" />}
      </div>
    </dialog>
  );
}
