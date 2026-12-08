import { brands } from './brands.js';
import { escapeHtml, renderBrandOptions, renderUsbSteps, USB_STEP_COUNT } from './guide.js';
import { getBrands, resolveLocale, supportedLocales, translate } from './i18n.js';

const $ = selector => document.querySelector(selector);
const STORAGE_KEY = 'android-setup-guide:v1';
const LANGUAGE_KEY = 'android-setup-guide:language:v1';
let languagePreference = 'auto';
try {
  const value = localStorage.getItem(LANGUAGE_KEY);
  if (supportedLocales.includes(value)) languagePreference = value;
} catch {}
const browserLanguages = () => navigator.languages?.length ? navigator.languages : [navigator.language];
let locale = resolveLocale(languagePreference, browserLanguages());
const t = (key, values) => translate(locale, key, { total: USB_STEP_COUNT, ...values });
let saved = {};
try {
  const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  if (value && typeof value === 'object') saved = value;
} catch {}
let brandId = brands.some(brand => brand.id === saved.brand) ? saved.brand : 'samsung';
const progress = Object.fromEntries(brands.map(brand => {
  const key = `${brand.id}:usb`;
  const values = saved.progress?.[key];
  return [key, Array.isArray(values) ? [...new Set(values.filter(value => Number.isInteger(value) && value >= 1 && value <= USB_STEP_COUNT))] : []];
}));
const progressKey = () => `${brandId}:usb`;
const completed = () => progress[progressKey()];

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ brand: brandId, progress })); }
  catch { toast(t('toast.storage')); }
}
function renderSteps() {
  const brand = getBrands(locale).find(item => item.id === brandId);
  $('#steps').innerHTML = renderUsbSteps(brand, completed(), locale);
  const count = completed().length;
  $('#progress-count').textContent = t('progress.count', { count });
  $('#progress-label').textContent = t(count === USB_STEP_COUNT ? 'progress.done' : 'progress.title');
  $('#progress-fill').style.width = `${count / USB_STEP_COUNT * 100}%`;
  $('.progress-track').setAttribute('aria-valuemax', String(USB_STEP_COUNT));
  $('.progress-track').setAttribute('aria-valuenow', String(count));
  $('#completion').hidden = count !== USB_STEP_COUNT;
}
function renderBrands() {
  const localizedBrands = getBrands(locale);
  $('#brand-picker').innerHTML = renderBrandOptions(localizedBrands, brandId);
  $('#system-label').textContent = localizedBrands.find(brand => brand.id === brandId).system;
}
function applyLanguage() {
  locale = resolveLocale(languagePreference, browserLanguages());
  document.documentElement.lang = locale;
  document.title = t('page.title');
  $('meta[name="description"]').content = t('page.description');
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll('[data-language-select]').forEach(select => {
    select.value = languagePreference;
    select.disabled = false;
  });
  $('#toast').hidden = true;
  renderBrands();
  renderSteps();
  if ($('#help-dialog').open) renderHelp($('#help-content details[open]')?.dataset.helpKey || 'cable');
}
function selectBrand(id) {
  if (!brands.some(brand => brand.id === id)) return;
  brandId = id;
  persist();
  renderBrands();
  renderSteps();
  document.querySelector(`[data-brand="${brandId}"]`).focus({ preventScroll: true });
}
function toast(message) {
  $('#toast').textContent = message;
  $('#toast').hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { $('#toast').hidden = true; }, 2800);
}
function renderHelp(selected = 'cable') {
  $('#help-content').innerHTML = ['cable', 'prompt', 'switch'].map(key => `<details data-help-key="${key}" ${key === selected ? 'open' : ''}><summary>${escapeHtml(t(`help.${key}.title`))}</summary><p>${escapeHtml(t(`help.${key}.body`))}</p></details>`).join('');
}
function openHelp(selected = 'cable') {
  renderHelp(selected);
  if (!$('#help-dialog').open) $('#help-dialog').showModal();
}
document.addEventListener('click', event => {
  const brandButton = event.target.closest('[data-brand]');
  if (brandButton) { selectBrand(brandButton.dataset.brand); return; }
  const help = event.target.closest('[data-help]');
  if (help) openHelp(help.dataset.help);
});
$('#brand-picker').addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  let index = brands.findIndex(brand => brand.id === brandId);
  if (event.key === 'Home') index = 0;
  else if (event.key === 'End') index = brands.length - 1;
  else index = (index + (['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1) + brands.length) % brands.length;
  selectBrand(brands[index].id);
});
$('#steps').addEventListener('change', event => {
  if (!event.target.matches('[data-complete]')) return;
  const number = Number(event.target.dataset.complete);
  if (!Number.isInteger(number) || number < 1 || number > USB_STEP_COUNT) return;
  const next = new Set(completed());
  if (event.target.checked) next.add(number); else next.delete(number);
  progress[progressKey()] = [...next];
  persist();
  renderSteps();
  $(`[data-complete="${number}"]`).focus({ preventScroll: true });
});
$('#reset-progress').addEventListener('click', () => {
  progress[progressKey()] = [];
  persist();
  renderSteps();
  toast(t('toast.reset'));
});
$('#help-button').addEventListener('click', () => openHelp());
$('#close-help').addEventListener('click', () => $('#help-dialog').close());
$('#help-done').addEventListener('click', () => $('#help-dialog').close());
$('#help-dialog').addEventListener('click', event => {
  if (event.target !== $('#help-dialog')) return;
  const bounds = event.target.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.target.close();
});
document.querySelectorAll('[data-language-select]').forEach(select => {
  select.addEventListener('change', () => {
    if (select.value !== 'auto' && !supportedLocales.includes(select.value)) return;
    languagePreference = select.value;
    applyLanguage();
    try { localStorage.setItem(LANGUAGE_KEY, languagePreference); }
    catch { toast(t('toast.storage')); }
  });
});
window.addEventListener('languagechange', () => {
  if (languagePreference === 'auto') applyLanguage();
});
applyLanguage();
document.documentElement.classList.add('interactive');
