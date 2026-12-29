import { useEffect, type ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { FloatingContact } from './FloatingContact';
import { pageMeta } from '../content/meta';
import type { Locale, PageKey } from '../content/site';

interface LayoutProps {
  locale: Locale;
  page: PageKey;
  /** Overrides the title from content/meta.ts. */
  title?: string;
  children: ReactNode;
}

/**
 * Page shell shared by every public page: header, <main>, footer.
 * Also sets <html lang> (drives the Korean font + line-breaking rules in global.css)
 * and the title and description from content/meta.ts.
 */
export function Layout({ locale, page, title, children }: LayoutProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = title ?? pageMeta[locale][page].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageMeta[locale][page].description);
  }, [locale, page, title]);

  return (
    <div
      className="page-root"
      style={{
        width: '100%',
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#FFFFFF',
        color: '#12213B',
      }}
    >
      <SiteHeader locale={locale} page={page} />
      <main>{children}</main>
      <SiteFooter locale={locale} />
      <FloatingContact locale={locale} compact={page === 'contact'} />
    </div>
  );
}
