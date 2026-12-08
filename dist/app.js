import { brands } from './brands.js';
import { escapeHtml, renderBrandOptions, renderUsbSteps } from './guide.js';

const $ = selector => document.querySelector(selector);
const STORAGE_KEY = 'android-setup-guide:v1';
let saved = {};
try {
  const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  if (value && typeof value === 'object') saved = value;
} catch {}
let brandId = brands.some(brand => brand.id === saved.brand) ? saved.brand : 'samsung';
const progress = Object.fromEntries(brands.map(brand => {
  const key = `${brand.id}:usb`;
  const values = saved.progress?.[key];
  return [key, Array.isArray(values) ? [...new Set(values.filter(value => Number.isInteger(value) && value >= 1 && value <= 4))] : []];
}));
const progressKey = () => `${brandId}:usb`;
const completed = () => progress[progressKey()];

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ brand: brandId, progress })); }
  catch { toast('浏览器未允许保存，当前进度仅在本次页面中保留'); }
}
function renderSteps() {
  const brand = brands.find(item => item.id === brandId);
  $('#steps').innerHTML = renderUsbSteps(brand, completed());
  const count = completed().length;
  $('#progress-count').textContent = `${count} / 4 已完成`;
  $('#progress-label').textContent = count === 4 ? 'USB 设置已完成' : '设置进度';
  $('#progress-fill').style.width = `${count * 25}%`;
  $('.progress-track').setAttribute('aria-valuenow', String(count));
  $('#completion').hidden = count !== 4;
}
function renderBrands() {
  $('#brand-picker').innerHTML = renderBrandOptions(brands, brandId);
  $('#system-label').textContent = brands.find(brand => brand.id === brandId).system;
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
const helpItems = [
  ['cable', '电脑找不到 USB 手机', '确认数据线支持数据传输，手机已解锁，且 USB 调试已开启。尝试更换数据线或电脑 USB 接口；手机询问 USB 用途时选择“传输文件”。'],
  ['prompt', '手机没有弹出“允许 USB 调试”', '先拔下数据线再插上。如果仍无提示，在开发者选项里选择“撤消 USB 调试授权”（Android 17 中叫“撤销 adb 调试授权”），再重新插线并允许这台电脑。'],
  ['switch', 'USB 调试变灰，或过一会儿自动关闭', '三星请先关闭“安全与隐私 › 自动拦截程序”。荣耀与华为请先开启“仅充电模式下允许 ADB 调试”。小米的“USB 调试（安全设置）”开启后需要重启手机。请回到品牌对应步骤检查。'],
];
function openHelp(selected = 'cable') {
  $('#help-content').innerHTML = helpItems.map(([key, title, body]) => `<details ${key === selected ? 'open' : ''}><summary>${escapeHtml(title)}</summary><p>${escapeHtml(body)}</p></details>`).join('');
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
  if (!Number.isInteger(number) || number < 1 || number > 4) return;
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
  toast('已重置当前品牌的 USB 设置进度');
});
$('#help-button').addEventListener('click', () => openHelp());
$('#close-help').addEventListener('click', () => $('#help-dialog').close());
$('#help-done').addEventListener('click', () => $('#help-dialog').close());
$('#help-dialog').addEventListener('click', event => {
  if (event.target !== $('#help-dialog')) return;
  const bounds = event.target.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.target.close();
});
renderBrands();
renderSteps();
document.documentElement.classList.add('interactive');
