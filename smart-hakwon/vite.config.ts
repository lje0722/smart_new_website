import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { pageMeta } from './src/content/meta';
import { pathFor, type Locale, type PageKey } from './src/content/site';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Writes one index.html per page, with that page's language, title and description. */
function pageHtml(): Plugin {
  let outDir = 'dist';
  return {
    name: 'page-html',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const locale of Object.keys(pageMeta) as Locale[]) {
        for (const page of Object.keys(pageMeta[locale]) as PageKey[]) {
          const { title, description } = pageMeta[locale][page];
          const html = template
            .replace(/<html lang="[^"]*">/, () => `<html lang="${locale}">`)
            .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
            .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escapeHtml(description));
          const file = join(outDir, pathFor(page, locale), 'index.html');
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, html);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), pageHtml()],
});
