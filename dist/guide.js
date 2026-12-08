// Brand instructions are adapted from DIYgod/pinky; see NOTICE.
import { translate } from './i18n.js';

export const USB_STEP_COUNT = 5;
export const PINKY_DOWNLOAD_URL = 'https://github.com/DIYgod/pinky/releases/latest';

export const icons = {
  language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18Z"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
  usb: '<path d="M12 21V4m0 0-3 3m3-3 3 3M12 16l-5-4V9m5 4 5-4V6"/><circle cx="7" cy="7" r="1.5"/><rect x="15.5" y="3" width="3" height="3" rx=".4"/><circle cx="12" cy="20" r="1.5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2l-1.5 1v1m0 3h.01"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-1.5-.5-2 3.5-.4 6.5-1.7 6.5-6A4.8 4.8 0 0 0 19.5 6c.1-1 .1-2.5-.5-3-2 0-3.5 1-4 1a14 14 0 0 0-6 0c-.5 0-2-1-4-1-.6.5-.6 2-.5 3A4.8 4.8 0 0 0 3 10c0 4.3 3 5.6 6.5 6-.6.5-.5 1-.5 2v4"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  android: '<path d="M4 12a8 8 0 0 1 16 0H4Zm2-7L4 2m14 3 2-3"/><circle cx="8.5" cy="8.5" r=".5"/><circle cx="15.5" cy="8.5" r=".5"/><path d="M4 15h16v4H4zM8 19v3m8-3v3"/>',
};
export const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.phone}</svg>`;
export const escapeHtml = text => String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function menuPath(path, tap = '', locale = 'zh-CN') {
  const parts = path.split('›').map(part => part.trim()).filter(Boolean);
  if (tap) parts.push(`${tap} ×7`);
  return `<div class="menu-path" aria-label="${escapeHtml(parts.join(translate(locale, 'menu.then')))}">${parts.map((part, index) => `${index ? '<span class="menu-chevron" aria-hidden="true">›</span>' : ''}<span class="menu-chip ${tap && index === parts.length - 1 ? 'tap' : ''}">${escapeHtml(part)}</span>`).join('')}</div>`;
}
export function renderBrandOptions(brands, selectedId) {
  return brands.map(brand => `<button type="button" class="brand-option" role="radio" aria-checked="${brand.id === selectedId}" data-brand="${brand.id}" tabindex="${brand.id === selectedId ? '0' : '-1'}">${escapeHtml(brand.name)}<span class="brand-check">${icon('check')}</span></button>`).join('');
}
export function renderPinkySetup(locale = 'zh-CN') {
  const text = key => escapeHtml(translate(locale, key));
  const docsUrl = locale === 'zh-CN'
    ? 'https://github.com/DIYgod/pinky/blob/main/README.zh-CN.md#开始使用'
    : 'https://github.com/DIYgod/pinky#get-started';
  return `<p>${text('step.5.body')}</p>
    <div class="pinky-download-card">
      <h4>${text('pinky.downloadTitle')}</h4><p>${text('pinky.downloadBody')}</p>
      <a class="pinky-download-link" href="${PINKY_DOWNLOAD_URL}" target="_blank" rel="noopener noreferrer">${icon('github')}${text('pinky.download')}</a>
      <dl class="pinky-platforms">${[['mac', 'macOS'], ['windows', 'Windows'], ['linux', 'Linux']].map(([key, label]) => `<div><dt>${label}</dt><dd>${text(`pinky.${key}`)}</dd></div>`).join('')}</dl>
    </div>
    <p class="small-note">${text('pinky.uiNote')}</p>
    <ol class="pinky-followup">${['connect', 'phone', 'check'].map(key => `<li><h4>${text(`pinky.${key}Title`)}</h4><p>${text(`pinky.${key}Body`)}</p></li>`).join('')}</ol>
    <h4 class="pinky-next-title">${text('pinky.nextTitle')}</h4>
    <div class="pinky-choices">
      <details open><summary>${text('pinky.builtinTitle')}</summary><p>${text('pinky.builtinBody')}</p><p>${text('pinky.builtinTry')}</p><blockquote class="pinky-task">${text('pinky.example')}</blockquote></details>
      <details><summary>${text('pinky.agentTitle')}</summary><p>${text('pinky.agentBody')}</p><blockquote class="pinky-task">${text('pinky.example')}</blockquote></details>
    </div>
    <p class="small-note">${text('pinky.keepOpen')}</p>
    <a class="resource-link" href="${docsUrl}" target="_blank" rel="noopener noreferrer">${text('pinky.docs')}</a>`;
}
export function renderUsbSteps(brand, completed = [], locale = 'zh-CN') {
  const t = (key, values) => translate(locale, key, values);
  const text = (key, values) => escapeHtml(t(key, values));
  const path = (value, tap = '') => menuPath(value, tap, locale);
  const done = new Set(completed);
  const note = text => text ? `<p class="small-note">${escapeHtml(text)}</p>` : '';
  const step = (number, title, body, confirm) => `<section class="step ${done.has(number) ? 'done' : ''}" id="step-${number}" aria-labelledby="step-title-${number}"><div class="step-number" aria-hidden="true">${done.has(number) ? icon('check') : number}</div><div class="step-title"><h3 id="step-title-${number}">${escapeHtml(title)}</h3></div><div class="step-body">${body}</div><label class="step-confirm"><input type="checkbox" data-complete="${number}" ${done.has(number) ? 'checked' : ''}/><span>${escapeHtml(confirm)}</span></label></section>`;
  const switches = brand.switches.map(item => `<div class="switch-row"><span class="switch-illustration ${item.off ? 'off' : ''}" aria-hidden="true"></span><div class="switch-content"><strong>${text(item.off ? 'switch.off' : 'switch.on', { name: item.name })}</strong>${item.path ? path(item.path) : ''}${item.why ? `<p>${escapeHtml(item.why)}</p>` : ''}</div></div>`).join('');
  const checks = [1, 2, 3].map(number => t(`step.4.check${number}`));
  return step(1, t('step.1.title'), `${path(brand.about, brand.tap)}<p>${text('step.1.body', { tap: brand.tap })}</p>${note(brand.aboutNote)}`, t('step.1.confirm'))
    + step(2, t('step.2.title'), `${path(brand.dev)}<div class="switch-list">${switches}</div>${note(brand.note)}`, t('step.2.confirm'))
    + step(3, t('step.3.title'), `<p>${text('step.3.body', { allow: brand.allow })}</p><div class="authorization" role="img" aria-label="${text('authorization.label', { allow: brand.allow })}"><div class="preview-label">${text('authorization.caption')}</div><h4>${text('authorization.title')}</h4><div class="sketch-lines"><span></span><span></span></div><div class="sketch-checkbox"><span class="sketch-check">${icon('check')}</span>${escapeHtml(brand.always)}</div><div class="sketch-actions"><span>${text('authorization.cancel')}</span><span class="sketch-allow">${escapeHtml(brand.allow)}</span></div></div><button class="inline-help" data-help="prompt">${text('step.3.help')}</button>`, t('step.3.confirm'))
    + step(4, t('step.4.title'), `<p>${text('step.4.body')}</p><div class="check-list">${checks.map((value, index) => `<div class="check-item ${done.has(index + 1) ? 'ready' : ''}">${icon(done.has(index + 1) ? 'check' : 'phone')}<span>${escapeHtml(value)}</span></div>`).join('')}</div><p class="small-note">${text('step.4.note')}</p>`, t('step.4.confirm'))
    + step(5, t('step.5.title'), renderPinkySetup(locale), t('step.5.confirm'));
}
