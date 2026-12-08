import { readFile, writeFile } from 'node:fs/promises';
import { brands } from './dist/brands.js';
import { icon, renderBrandOptions, renderUsbSteps } from './dist/guide.js';

const root = new URL('./', import.meta.url);
const read = relative => readFile(new URL(relative, root), 'utf8');
const [template, styles, dataSource, englishSource, spanishSource, i18nSource, guideSource, appSource] = await Promise.all([
  read('index.template.html'), read('dist/styles.css'), read('dist/brands.js'), read('dist/brands.en.js'), read('dist/brands.es.js'), read('dist/i18n.js'), read('dist/guide.js'), read('dist/app.js'),
]);
// Inline classic scripts also run when the delivered HTML is opened directly.
const inline = source => source.replace(/^import .*;\r?\n/gm, '').replace(/^export /gm, '');
const script = `(() => {\n'use strict';\n${[dataSource, englishSource, spanishSource, i18nSource, guideSource, appSource].map(inline).join('\n')}\n})();`.replace(/<\/script/gi, '<\\/script');
const html = template
  .replace('%%STYLES%%', () => styles)
  .replace('%%BRANDS%%', () => renderBrandOptions(brands, 'samsung'))
  .replace('%%STEPS%%', () => renderUsbSteps(brands.find(brand => brand.id === 'samsung')))
  .replace(/<(span|div)([^>]*?) data-icon="([^"]+)"([^>]*)><\/\1>/g, (_, tag, before, name, after) => `<${tag}${before} data-icon="${name}"${after}>${icon(name)}</${tag}>`)
  .replace('%%SCRIPT%%', () => script);
if (/%%[A-Z]+%%/.test(html)) throw new Error('An HTML build token was not replaced.');
await writeFile(new URL('dist/index.html', root), html);
console.log(`Built dist/index.html (${Buffer.byteLength(html)} bytes)`);
