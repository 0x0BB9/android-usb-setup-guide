import { brands } from './brands.js';

const icons = {
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
  usb:'<path d="M12 21V4m0 0-3 3m3-3 3 3M12 16l-5-4V9m5 4 5-4V6"/><circle cx="7" cy="7" r="1.5"/><rect x="15.5" y="3" width="3" height="3" rx=".4"/><circle cx="12" cy="20" r="1.5"/>',
  wifi:'<path d="M3 8a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0m-9 4a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r=".6"/>',
  network:'<rect x="9" y="2" width="6" height="6" rx="1.5"/><rect x="2" y="16" width="6" height="6" rx="1.5"/><rect x="16" y="16" width="6" height="6" rx="1.5"/><path d="M12 8v4m-7 4v-4h14v4"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2l-1.5 1v1m0 3h.01"/>',
  github:'<path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-1.5-.5-2 3.5-.4 6.5-1.7 6.5-6A4.8 4.8 0 0 0 19.5 6c.1-1 .1-2.5-.5-3-2 0-3.5 1-4 1a14 14 0 0 0-6 0c-.5 0-2-1-4-1-.6.5-.6 2-.5 3A4.8 4.8 0 0 0 3 10c0 4.3 3 5.6 6.5 6-.6.5-.5 1-.5 2v4"/>',
  spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  android:'<path d="M4 12a8 8 0 0 1 16 0H4Zm2-7L4 2m14 3 2-3"/><circle cx="8.5" cy="8.5" r=".5"/><circle cx="15.5" cy="8.5" r=".5"/><path d="M4 15h16v4H4zM8 19v3m8-3v3"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.phone}</svg>`;
const $ = selector => document.querySelector(selector);
const escape = text => String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STORAGE_KEY = 'android-setup-guide:v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch {}
let brandId = brands.some(b=>b.id===saved.brand) ? saved.brand : 'samsung';
let method = ['usb','wifi','tailscale'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'usb';
let progress = saved.progress && typeof saved.progress === 'object' && !Array.isArray(saved.progress) ? saved.progress : {};
const brand = () => brands.find(b=>b.id===brandId);
const methodMeta = {
  usb:{icon:'usb',title:'通过 USB 连接',description:'首次连接推荐使用数据线，稳定又简单。',badge:'约 3 分钟'},
  wifi:{icon:'wifi',title:'通过 Wi-Fi 配对',description:'手机和电脑连接同一个 Wi-Fi，就能无线使用。',badge:'Android 11+'},
  tailscale:{icon:'network',title:'通过 Tailscale 连接',description:'让不在同一网络的手机与电脑，也能私密连接。',badge:'跨网络连接'},
};
const progressKey = () => `${brandId}:${method}`;
const completed = () => Array.isArray(progress[progressKey()]) ? [...new Set(progress[progressKey()].filter(n=>Number.isInteger(n)&&n>=1&&n<=4))] : [];
function persist() {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify({brand:brandId,progress})); }
  catch { toast('浏览器未允许保存，当前进度仅在本次页面中保留'); }
}
function path(parts, tap='') {
  const list=parts.split('›').map(p=>p.trim()).filter(Boolean);
  if(tap) list.push(`${tap} ×7`);
  return `<div class="menu-path" aria-label="${escape(list.join('，然后'))}">${list.map((p,i)=>`${i?'<span class="menu-chevron" aria-hidden="true">›</span>':''}<span class="menu-chip ${tap&&i===list.length-1?'tap':''}">${escape(p)}</span>`).join('')}</div>`;
}
function step(number,title,body,confirm='我已完成这一步') {
  const done=completed().includes(number);
  return `<section class="step ${done?'done':''}" data-step="${number}" aria-labelledby="step-title-${number}"><div class="step-number" aria-hidden="true">${done?icon('check'):number}</div><div class="step-title"><h3 id="step-title-${number}">${escape(title)}</h3></div><div class="step-body">${body}</div><label class="step-confirm"><input type="checkbox" data-complete="${number}" ${done?'checked':''}/><span>${escape(confirm)}</span></label></section>`;
}
const note = text => text ? `<p class="small-note">${escape(text)}</p>` : '';
function command(text,id='') {
  return `<div class="command-box"><code ${id?`id="${id}"`:''}>${escape(text)}</code><button class="copy-button" data-copy aria-label="复制命令">${icon('copy')}</button></div>`;
}
function usbSteps() {
  const b=brand();
  return step(1,'打开开发者选项',`${path(b.about,b.tap)}<p>连续点按“${escape(b.tap)}”7 次，直到提示已进入开发者模式。如果要求输入锁屏密码，请输入。</p>${note(b.aboutNote)}`,'开发者选项已开启')
  +step(2,'打开 USB 调试',`${path(b.dev)}<div class="switch-list">${b.switches.map(s=>`<div class="switch-row"><span class="switch-illustration ${s.off?'off':''}" aria-hidden="true"></span><div class="switch-content"><strong>${s.off?'关闭':'开启'}“${escape(s.name)}”</strong>${s.path?path(s.path):''}${s.why?`<p>${escape(s.why)}</p>`:''}</div></div>`).join('')}</div>${note(b.note)}`,'上述开关已在手机上设置好')
  +step(3,'连接手机，并允许这台电脑调试',`<p>用支持数据传输的 USB 线把手机连到电脑。解锁手机，弹出提示时勾选复选框，再点按“${escape(b.allow)}”。</p><div class="authorization" role="img" aria-label="手机授权弹窗示意：允许 USB 调试，勾选始终允许后点按${escape(b.allow)}"><div class="preview-label">手机上显示的提示 · 示意</div><h4>允许 USB 调试吗？</h4><div class="sketch-lines"><span></span><span></span></div><div class="sketch-checkbox"><span class="sketch-check">${icon('check')}</span>${escape(b.always)}</div><div class="sketch-actions"><span>取消</span><span class="sketch-allow">${escape(b.allow)}</span></div></div><button class="inline-help" data-help="prompt">手机没有弹出这个提示？</button>`,'我已在手机上允许这台电脑调试')
  +step(4,'检查手机，完成连接',`<p>回到 Pinky 查看手机是否出现，再确认可以看到屏幕、点按和输入。下面是你的设置检查清单：</p><div class="check-list">${['已开启开发者选项','已设置 USB 调试及品牌所需开关','已连接数据线并允许电脑调试'].map((t,i)=>`<div class="check-item ${completed().includes(i+1)?'ready':''}">${icon(completed().includes(i+1)?'check':'phone')}<span>${t}</span></div>`).join('')}</div><p class="small-note">网页不会自动检测或控制手机；请以 Pinky 中的实际连接结果为准。</p>`,'我已在 Pinky 中确认手机可以使用');
}
function wifiSteps() {
  const b=brand();
  return step(1,'打开开发者选项',`${path(b.about,b.tap)}<p>连续点按“${escape(b.tap)}”7 次，直到进入开发者模式。</p>${note(b.aboutNote)}`,'开发者选项已开启')
  +step(2,'开启无线调试',`${path(b.dev+' › 无线调试')}<p>让手机和电脑连接同一个 Wi-Fi，再开启“无线调试”。如果手机询问是否允许在此网络上调试，请确认。</p><div class="info-note">无线配对需要 Android 11 及以上版本，以及系统提供的“无线调试”功能。找不到这个选项时，可改用 USB。</div>`,'两台设备在同一网络，无线调试已开启')
  +step(3,'使用 6 位配对码配对',`<p>在手机上点按“使用配对码配对设备”，保持弹窗打开。在 Pinky 中选择“或通过 Wi-Fi 配对”，再选择“改用配对码”，输入手机显示的地址和配对码。</p><p class="small-note">也可以在已安装 ADB 的电脑终端执行配对命令。这里只生成命令，不会发送配对码或执行配对。</p><div class="form-grid"><label class="form-field">配对 IP 地址和端口<input id="pair-address" placeholder="192.168.1.20:37123" autocomplete="off" spellcheck="false" aria-describedby="pair-error"/></label><label class="form-field">Wi-Fi 配对码<input id="pair-code" placeholder="6 位数字" inputmode="numeric" maxlength="6" autocomplete="off" aria-describedby="pair-error"/></label></div><p class="form-note" id="pair-error" role="status"></p><button class="primary-button" id="generate-command" type="button">生成配对命令</button><div id="pair-command" hidden></div>${note('每次重新打开配对弹窗，配对码和端口都会改变。配对信息不会保存到浏览器进度中。')}`,'已在 Pinky 或 ADB 中成功配对')
  +step(4,'确认无线连接',`<p>回到 Pinky，确认手机在线且可以使用。如果已配对但没有连接，请输入“无线调试”页面顶部显示的 IP 地址和端口。</p>${command('adb connect <无线调试页面顶部的IP:端口>')}<div class="info-note">连接端口与配对端口不同。网络中的设备隔离、防火墙或 VPN 可能导致连接失败。</div><button class="inline-help" data-help="wifi">配对成功后仍然连不上？</button>`,'我已确认手机通过 Wi-Fi 可以使用');
}
function tailscaleSteps() {
  return step(1,'在电脑上安装 Tailscale',`<p>在电脑上安装并打开 Tailscale，然后登录你的账号。</p><a class="resource-link" href="https://tailscale.com/download" target="_blank" rel="noopener noreferrer">${icon('download')}获取 Tailscale</a>`,'电脑上的 Tailscale 已连接')
  +step(2,'在手机上登录同一个账号',`<p>在 Android 手机上安装 Tailscale，登录与电脑相同的账号，并开启连接。确认手机和电脑出现在同一个 tailnet 中。</p><a class="resource-link" href="https://play.google.com/store/apps/details?id=com.tailscale.ipn" target="_blank" rel="noopener noreferrer">${icon('android')}从 Google Play 获取</a>`,'手机上的 Tailscale 已连接')
  +step(3,'先为手机完成一次设置',`<p>先通过 USB 或同一个 Wi-Fi 把手机连接到 Pinky，再在 Pinky 的“设置 › 手机”中，为这台手机打开“离家时使用”。</p>${path('Pinky › 设置 › 手机 › 离家时使用')}<p class="small-note">也可以在 Pinky 的 Tailscale 入口中，使用手机“无线调试”页面显示的端口连接，连接后再打开“离家时使用”。</p>`,'已在 Pinky 中打开“离家时使用”')
  +step(4,'在 Pinky 中确认远程连接',`<p>手机和电脑保持联网，并在两台设备上开启 Tailscale。在 Pinky 中打开“添加手机 › Android › 手机不在这个网络里？用 Tailscale”，选择手机连接。</p><div class="info-note">设备间流量由 Tailscale 加密。本网页仅提供指南，不读取 Tailscale 状态，也不会更改设备设置。</div><button class="inline-help" data-help="tailscale">手机离线或无法连接？</button>`,'我已确认通过 Tailscale 可以使用手机');
}
function renderBrands() {
  $('#brand-picker').innerHTML=brands.map(b=>`<button type="button" class="brand-option" role="radio" aria-checked="${b.id===brandId}" data-brand="${b.id}" tabindex="${b.id===brandId?'0':'-1'}">${escape(b.name)}<span class="brand-check">${icon('check')}</span></button>`).join('');
  $('#system-label').textContent=brand().system;
}
function renderSteps() {
  $('#steps').innerHTML=method==='usb'?usbSteps():method==='wifi'?wifiSteps():tailscaleSteps();
  const count=completed().length;
  $('#progress-count').textContent=`${count} / 4 已完成`;
  $('#progress-label').textContent=count===4?'设置已完成':'设置进度';
  $('#progress-fill').style.width=`${count*25}%`;
  $('.progress-track').setAttribute('aria-valuenow',count);
  $('#completion').hidden=count!==4;
  $('#completion').innerHTML='<strong>设置完成，手机准备就绪。</strong>这是你确认完成的设置进度。手机的实际连接状态，请在 Pinky 中查看。';
}
function renderMethod() {
  const meta=methodMeta[method];
  $('#method-icon').innerHTML=icon(meta.icon);
  $('#method-title').textContent=meta.title;
  $('#method-description').textContent=meta.description;
  $('#method-badge').textContent=meta.badge;
  document.querySelectorAll('[data-method]').forEach(button=>{
    button.classList.toggle('active',button.dataset.method===method);
    if(button.classList.contains('nav-item')) {
      if(button.dataset.method===method) button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    }
  });
  $('#other-method-buttons').innerHTML=Object.entries(methodMeta).filter(([key])=>key!==method).map(([key,m])=>`<button class="method-link" data-method="${key}">${icon(m.icon)}${m.title.replace('通过 ','')}</button>`).join('');
  renderSteps();
}
function toast(message) {
  $('#toast').textContent=message;$('#toast').hidden=false;
  clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').hidden=true,2800);
}
const helpItems=[
  ['cable','电脑找不到 USB 手机', '确认数据线支持数据传输，手机已解锁，且 USB 调试已开启。尝试更换数据线或电脑 USB 接口；手机询问 USB 用途时选择“传输文件”。'],
  ['prompt','手机没有弹出“允许 USB 调试”', '先拔下数据线再插上。如果仍无提示，在开发者选项里选择“撤消 USB 调试授权”（Android 17 中叫“撤销 adb 调试授权”），再重新插线并允许这台电脑。'],
  ['switch','USB 调试变灰，或过一会儿自动关闭', '三星请先关闭“安全与隐私 › 自动拦截程序”。荣耀与华为请先开启“仅充电模式下允许 ADB 调试”。小米的安全设置开启后需要重启手机。请回到品牌对应步骤检查。'],
  ['wifi','Wi-Fi 配对成功，但仍然连不上', '手机和电脑应在同一网络。配对时使用配对弹窗内的端口；连接时使用无线调试页面顶部的端口。访客 Wi-Fi、VPN 和防火墙可能阻止设备互相发现，尝试其他网络或改用 USB。'],
  ['tailscale','Tailscale 中的手机离线或无法连接', '确认手机可以上网，两台设备都已打开 Tailscale 并使用同一账号。每台手机需先在 Pinky 的“设置 › 手机”中开启“离家时使用”。手机重启后，请在 Pinky 中查看是否需要“重新打开”。'],
];
function openHelp(selected='cable') {
  $('#help-content').innerHTML=helpItems.map(([key,title,body])=>`<details ${key===selected?'open':''}><summary>${escape(title)}</summary><p>${escape(body)}</p></details>`).join('');
  if(!$('#help-dialog').open) $('#help-dialog').showModal();
}
function generateCommand() {
  const address=$('#pair-address').value.trim();
  const code=$('#pair-code').value.trim();
  const match=address.match(/^(\d{1,3}(?:\.\d{1,3}){3}):(\d{1,5})$/);
  if(!match||match[1].split('.').some(n=>Number(n)>255)||Number(match[2])<1||Number(match[2])>65535) {
    $('#pair-error').textContent='请输入有效的 IP 地址和端口，例如 192.168.1.20:37123。';$('#pair-command').hidden=true;return;
  }
  if(!/^\d{6}$/.test(code)) {$('#pair-error').textContent='请输入手机当前显示的 6 位配对码。';$('#pair-command').hidden=true;return;}
  $('#pair-error').textContent='';
  $('#pair-command').innerHTML=command(`adb pair ${address} ${code}`);
  $('#pair-command').hidden=false;
}
document.addEventListener('click',async event=>{
  const methodButton=event.target.closest('[data-method]');
  if(methodButton) {location.hash=methodButton.dataset.method;return;}
  const brandButton=event.target.closest('[data-brand]');
  if(brandButton) {brandId=brandButton.dataset.brand;persist();renderBrands();renderSteps();document.querySelector(`[data-brand="${brandId}"]`).focus();return;}
  const help=event.target.closest('[data-help]');
  if(help) {openHelp(help.dataset.help);return;}
  const copy=event.target.closest('[data-copy]');
  if(copy) {try{await navigator.clipboard.writeText(copy.parentElement.querySelector('code').textContent);toast('命令已复制');}catch{toast('无法自动复制，请选中命令手动复制');}return;}
  if(event.target.closest('#generate-command')) generateCommand();
});
$('#brand-picker').addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
  event.preventDefault();let index=brands.findIndex(b=>b.id===brandId);
  if(event.key==='Home')index=0;else if(event.key==='End')index=brands.length-1;else index=(index+(['ArrowLeft','ArrowUp'].includes(event.key)?-1:1)+brands.length)%brands.length;
  document.querySelector(`[data-brand="${brands[index].id}"]`).click();
});
$('#steps').addEventListener('change',event=>{
  if(!event.target.matches('[data-complete]'))return;
  const number=Number(event.target.dataset.complete);const next=new Set(completed());
  if(event.target.checked)next.add(number);else next.delete(number);
  progress[progressKey()]=[...next];persist();renderSteps();
  $(`[data-complete="${number}"]`).focus({preventScroll:true});
});
$('#steps').addEventListener('input',event=>{
  if(event.target.matches('#pair-address,#pair-code')) {$('#pair-command').hidden=true;$('#pair-error').textContent='';}
});
$('#reset-progress').addEventListener('click',()=>{progress[progressKey()]=[];persist();renderSteps();toast('已重置当前品牌与连接方式的进度');});
$('#help-button').addEventListener('click',()=>openHelp(method==='usb'?'cable':method));
$('#close-help').addEventListener('click',()=>$('#help-dialog').close());
$('#help-done').addEventListener('click',()=>$('#help-dialog').close());
$('#help-dialog').addEventListener('click',event=>{if(event.target===$('#help-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
window.addEventListener('hashchange',()=>{const next=location.hash.slice(1);if(!methodMeta[next])return;method=next;renderMethod();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
renderBrands();renderMethod();
