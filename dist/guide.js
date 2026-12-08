// Brand instructions are adapted from DIYgod/pinky; see NOTICE.
export const icons = {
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

export function menuPath(path, tap = '') {
  const parts = path.split('›').map(part => part.trim()).filter(Boolean);
  if (tap) parts.push(`${tap} ×7`);
  return `<div class="menu-path" aria-label="${escapeHtml(parts.join('，然后'))}">${parts.map((part, index) => `${index ? '<span class="menu-chevron" aria-hidden="true">›</span>' : ''}<span class="menu-chip ${tap && index === parts.length - 1 ? 'tap' : ''}">${escapeHtml(part)}</span>`).join('')}</div>`;
}
export function renderBrandOptions(brands, selectedId) {
  return brands.map(brand => `<button type="button" class="brand-option" role="radio" aria-checked="${brand.id === selectedId}" data-brand="${brand.id}" tabindex="${brand.id === selectedId ? '0' : '-1'}">${escapeHtml(brand.name)}<span class="brand-check">${icon('check')}</span></button>`).join('');
}
export function renderUsbSteps(brand, completed = []) {
  const done = new Set(completed);
  const note = text => text ? `<p class="small-note">${escapeHtml(text)}</p>` : '';
  const step = (number, title, body, confirm) => `<section class="step ${done.has(number) ? 'done' : ''}" id="step-${number}" aria-labelledby="step-title-${number}"><div class="step-number" aria-hidden="true">${done.has(number) ? icon('check') : number}</div><div class="step-title"><h3 id="step-title-${number}">${escapeHtml(title)}</h3></div><div class="step-body">${body}</div><label class="step-confirm"><input type="checkbox" data-complete="${number}" ${done.has(number) ? 'checked' : ''}/><span>${escapeHtml(confirm)}</span></label></section>`;
  const switches = brand.switches.map(item => `<div class="switch-row"><span class="switch-illustration ${item.off ? 'off' : ''}" aria-hidden="true"></span><div class="switch-content"><strong>${item.off ? '关闭' : '开启'}“${escapeHtml(item.name)}”</strong>${item.path ? menuPath(item.path) : ''}${item.why ? `<p>${escapeHtml(item.why)}</p>` : ''}</div></div>`).join('');
  const checks = ['已开启开发者选项', '已设置 USB 调试及品牌所需开关', '已连接数据线并允许电脑调试'];
  return step(1, '打开开发者选项', `${menuPath(brand.about, brand.tap)}<p>连续点按“${escapeHtml(brand.tap)}”7 次，直到提示已进入开发者模式。如果要求输入锁屏密码，请输入。</p>${note(brand.aboutNote)}`, '开发者选项已开启')
    + step(2, '打开 USB 调试', `${menuPath(brand.dev)}<div class="switch-list">${switches}</div>${note(brand.note)}`, '上述开关已在手机上设置好')
    + step(3, '连接手机，并允许这台电脑调试', `<p>用支持数据传输的 USB 线把手机连到电脑。解锁手机，弹出提示时勾选复选框，再点按“${escapeHtml(brand.allow)}”。</p><div class="authorization" role="img" aria-label="手机授权弹窗示意：允许 USB 调试，勾选始终允许后点按${escapeHtml(brand.allow)}"><div class="preview-label">手机上显示的提示 · 示意</div><h4>允许 USB 调试吗？</h4><div class="sketch-lines"><span></span><span></span></div><div class="sketch-checkbox"><span class="sketch-check">${icon('check')}</span>${escapeHtml(brand.always)}</div><div class="sketch-actions"><span>取消</span><span class="sketch-allow">${escapeHtml(brand.allow)}</span></div></div><button class="inline-help" data-help="prompt">手机没有弹出这个提示？</button>`, '我已在手机上允许这台电脑调试')
    + step(4, '检查 USB 设置', `<p>核对下面的设置，再回到电脑上的调试工具或设备管理工具，确认手机可以正常使用。</p><div class="check-list">${checks.map((text, index) => `<div class="check-item ${done.has(index + 1) ? 'ready' : ''}">${icon(done.has(index + 1) ? 'check' : 'phone')}<span>${text}</span></div>`).join('')}</div><p class="small-note">勾选步骤仅记录你已完成的设置，实际连接状态以调试工具为准。</p>`, '我已确认 USB 设置完成');
}
