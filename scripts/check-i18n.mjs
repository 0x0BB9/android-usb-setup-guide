import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getBrands, messages, resolveLocale, supportedLocales, translate } from '../dist/i18n.js';
import { PINKY_DOWNLOAD_URL, renderUsbSteps, USB_STEP_COUNT } from '../dist/guide.js';

const placeholders = value => [...value.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();
const source = messages['zh-CN'];
const baseBrands = getBrands('zh-CN');
for (const locale of supportedLocales) {
  const dictionary = messages[locale];
  assert.deepEqual(Object.keys(dictionary).sort(), Object.keys(source).sort(), `${locale}: missing translation keys`);
  for (const [key, value] of Object.entries(dictionary)) {
    assert.ok(value.trim(), `${locale}: empty ${key}`);
    assert.deepEqual(placeholders(value), placeholders(source[key]), `${locale}: placeholders differ for ${key}`);
  }
  const brands = getBrands(locale);
  assert.deepEqual(brands.map(brand => brand.id), baseBrands.map(brand => brand.id));
  for (const [index, brand] of brands.entries()) {
    for (const key of ['name', 'system', 'about', 'tap', 'dev', 'always', 'allow']) {
      assert.ok(typeof brand[key] === 'string' && brand[key].trim(), `${locale}/${brand.id}: missing ${key}`);
    }
    for (const key of ['aboutNote', 'note']) {
      assert.equal(typeof brand[key], 'string', `${locale}/${brand.id}: missing ${key}`);
      if (baseBrands[index][key]) assert.ok(brand[key].trim());
    }
    assert.equal(brand.switches.length, baseBrands[index].switches.length);
    for (const [switchIndex, item] of brand.switches.entries()) {
      const original = baseBrands[index].switches[switchIndex];
      assert.equal(item.off, original.off, `${locale}/${brand.id}: changed switch direction`);
      assert.ok(item.name.trim());
      if (original.why) assert.ok(item.why?.trim());
      if (original.path) assert.ok(item.path?.trim());
    }
    const html = renderUsbSteps(brand, [1, 2], locale);
    assert.equal((html.match(/data-complete=/g) || []).length, USB_STEP_COUNT);
    assert.equal((html.match(/ checked/g) || []).length, 2);
    assert.ok(!/\{\w+\}|undefined/.test(html), `${locale}/${brand.id}: unresolved content`);
    assert.ok(html.includes('id="step-5"'), `${locale}/${brand.id}: Pinky step missing`);
    assert.ok(html.includes(`href="${PINKY_DOWNLOAD_URL}"`), `${locale}: official download missing`);
    assert.equal((html.match(/class="pinky-platforms"/g) || []).length, 1);
    assert.ok(html.includes('rel="noopener noreferrer"'));
    if (locale !== 'zh-CN') assert.ok(!/[\u3400-\u9fff]/.test(html), `${locale}/${brand.id}: untranslated Chinese`);
  }
}
for (const [languages, expected] of [
  [['zh-CN'], 'zh-CN'], [['zh-TW', 'en-US'], 'zh-CN'], [['en-GB'], 'en'],
  [['es-ES'], 'es'], [['es-MX', 'en-US'], 'es'], [['ES_ar'], 'es'],
  [['fr-FR', 'es-MX', 'en'], 'es'], [['de-DE'], 'en'], [[], 'en'],
]) assert.equal(resolveLocale('auto', languages), expected);
for (const locale of supportedLocales) assert.equal(resolveLocale(locale, ['es-MX', 'en-US']), locale);
assert.equal(resolveLocale('invalid', ['zh-CN']), 'zh-CN');
assert.equal(translate('es', 'progress.count', { count: 3, total: USB_STEP_COUNT }), '3 / 5 completados');
const template = await readFile(new URL('../index.template.html', import.meta.url), 'utf8');
for (const [, key] of template.matchAll(/data-i18n(?:-aria-label)?="([^"]+)"/g)) {
  assert.ok(source[key], `Unknown template translation key: ${key}`);
}
console.log(`PASS: ${supportedLocales.length} locales, ${Object.keys(source).length} UI strings each, 8 brands × ${USB_STEP_COUNT} steps, official Pinky links, placeholders, and browser language matching`);
