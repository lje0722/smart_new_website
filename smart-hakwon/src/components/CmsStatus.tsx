import type { Locale } from '../content/site';

const text = {
  ko: {
    loading: '불러오는 중입니다…',
    error: '내용을 불러오지 못했습니다. 잠시 후 다시 열어 주시거나 WhatsApp(+65 8382 1389)으로 문의해 주세요.',
  },
  en: {
    loading: 'Loading…',
    error: 'We could not load this right now. Please try again shortly, or ask us on WhatsApp (+65 8382 1389).',
  },
};

/** Shown in place of CMS content while it loads or when Wix cannot be reached. */
export function CmsStatus({ locale, error }: { locale: Locale; error: boolean }) {
  return (
    <p role={error ? 'alert' : 'status'} style={{ textAlign: 'center', padding: '48px 0', minHeight: error ? undefined : '60vh' }}>
      {error ? text[locale].error : text[locale].loading}
    </p>
  );
}
