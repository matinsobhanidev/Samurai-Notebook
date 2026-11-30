(function () {
const $ = id => document.getElementById(id);
const uid = () => 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = h => new DOMParser().parseFromString(h || '', 'text/html').body.textContent || '';

/* ================= i18n ================= */
const T = {
  en: {
    appName: 'Samurai Notebook', tagline: 'The way of the brush', newNote: 'New note', allNotes: 'All notes', shelves: 'Shelves', newShelf: 'New shelf',
    recycle: 'Recycle bin', settings: 'Settings', searchPh: 'Search notes…', titlePh: 'Note title', ph: 'What should I record today?',
    blank: 'Pick a note or unroll a new scroll', moveTo: 'Move to shelf', noShelf: 'No shelf', export: 'Export', focus: 'Full screen', exitFocus: 'Exit full screen', delete: 'Delete', restore: 'Restore', purge: 'Delete forever', sure: 'Sure?',
    save: 'Save', saved: 'Saved ✓', typing: 'Writing…', untitled: 'Untitled', trashEmpty: 'The bin is empty', noNotes: 'No notes here yet',
    undo: 'Undo', redo: 'Redo', font: 'Font', size: 'Size', fg: 'Text color', hl: 'Highlight', bold: 'Bold', italic: 'Italic', underline: 'Underline',
    aLeft: 'Align left', aCenter: 'Center', aRight: 'Align right', check: 'Checklist', ol: 'Numbered list', ul: 'Bulleted list', image: 'Image', table: 'Table', emoji: 'Emoji',
    ok: 'OK', cancel: 'Cancel', close: 'Close', askShelf: 'New shelf name', askSub: 'Sub-shelf name', askRename: 'New name', subShelf: 'New sub-shelf', rename: 'Rename',
    general: 'General', about: 'About', language: 'Language', languageHint: 'Interface language and calendar', theme: 'Theme', themeHint: 'Washi paper by day, ink by night', day: 'Day', night: 'Night',
    anim: 'Animations', animHint: 'Falling petals and flowing motion', on: 'On', off: 'Off', devBy: 'Crafted by Matin Sobhani',
    aboutText: 'Samurai Notebook is a calm, offline notebook with a samurai soul. Arrange your thoughts on nested shelves, write on a hanging scroll with rich formatting, and keep everything on your own machine — no account, no cloud.',
    feats: ['Nested shelves', 'Drag & drop', 'Rich editor', 'Checklists & tables', 'Recycle bin', 'Day / Night', 'English & Persian'],
    count: n => n + (n === 1 ? ' note' : ' notes'), words: n => n + ' words',
    seedA: 'Welcome, warrior', seedAb: '<div>This is your notebook.</div><div>Create shelves in the sidebar — each shelf can hold sub-shelves.</div><div>Drag a note onto a shelf to file it.</div><div><input type="checkbox" checked>&nbsp;Unroll the first scroll</div>',
    seedB: 'Bushido', seedBb: '<div>Rectitude, courage, benevolence, respect, honesty, honor, loyalty.</div>', seedS1: 'Main shelf', seedS2: 'Codes'
  },
  fa: {
    appName: 'دفترچه سامورایی', tagline: 'راه قلم‌مو', newNote: 'یادداشت تازه', allNotes: 'همه‌ی یادداشت‌ها', shelves: 'قفسه‌ها', newShelf: 'قفسه‌ی تازه',
    recycle: 'سطل بازیافت', settings: 'تنظیمات', searchPh: 'جستجو در یادداشت‌ها…', titlePh: 'عنوان یادداشت', ph: 'امروز چه چیزی را ثبت کنم؟',
    blank: 'یادداشتی برگزین یا طومار تازه‌ای بگشا', moveTo: 'انتقال به قفسه', noShelf: 'بدون قفسه', export: 'خروجی', focus: 'تمام‌صفحه', exitFocus: 'خروج از تمام‌صفحه', delete: 'حذف', restore: 'بازگردانی', purge: 'حذف همیشگی', sure: 'مطمئنی؟',
    save: 'ذخیره', saved: 'ذخیره شد ✓', typing: 'در حال نگارش…', untitled: 'بدون عنوان', trashEmpty: 'سطل خالی است', noNotes: 'هنوز یادداشتی اینجا نیست',
    undo: 'واگرد', redo: 'ازنو', font: 'فونت', size: 'اندازه', fg: 'رنگ متن', hl: 'هایلایت', bold: 'درشت', italic: 'کج', underline: 'زیرخط',
    aLeft: 'چپ‌چین', aCenter: 'وسط‌چین', aRight: 'راست‌چین', check: 'چک‌لیست', ol: 'فهرست شماره‌دار', ul: 'فهرست نقطه‌ای', image: 'تصویر', table: 'جدول', emoji: 'شکلک',
    ok: 'تأیید', cancel: 'انصراف', close: 'بستن', askShelf: 'نام قفسه‌ی تازه', askSub: 'نام قفسه‌ی زیرمجموعه', askRename: 'نام تازه', subShelf: 'قفسه‌ی زیرمجموعه', rename: 'تغییر نام',
    general: 'عمومی', about: 'درباره', language: 'زبان', languageHint: 'زبان رابط و تقویم', theme: 'تم', themeHint: 'روز: کاغذ واشی، شب: مرکب', day: 'روز', night: 'شب',
    anim: 'انیمیشن‌ها', animHint: 'گلبرگ‌های ساکورا و حرکت‌های نرم', on: 'روشن', off: 'خاموش', devBy: 'ساخته‌ی متین سبحانی',
    aboutText: 'دفترچه سامورایی یک دفترچه‌ی آرام و آفلاین با روحی سامورایی است. افکارت را روی قفسه‌های تو در تو بچین، روی یک طومار آویخته با قالب‌بندی کامل بنویس و همه‌چیز را روی کامپیوتر خودت نگه دار؛ بدون حساب کاربری و بدون ابر.',
    feats: ['قفسه‌های تو در تو', 'کشیدن و رها کردن', 'ویرایشگر کامل', 'چک‌لیست و جدول', 'سطل بازیافت', 'روز / شب', 'انگلیسی و فارسی'],
    count: n => n + ' یادداشت', words: n => n + ' واژه',
    seedA: 'خوش آمدی، جنگجو', seedAb: '<div>این دفترچه‌ی توست.</div><div>در نوار کناری قفسه بساز؛ هر قفسه می‌تواند زیرمجموعه داشته باشد.</div><div>یادداشت را بکش و روی قفسه رها کن تا بایگانی شود.</div><div><input type="checkbox" checked>&nbsp;گشودن اولین طومار</div>',
    seedB: 'بوشیدو', seedBb: '<div>درستی، شجاعت، مهربانی، احترام، صداقت، افتخار، وفاداری.</div>', seedS1: 'قفسه‌ی اصلی', seedS2: 'آیین‌ها'
  }
};
let lang = 'en', theme = 'light', animOn = true;
const t = k => (T[lang][k] !== undefined ? T[lang][k] : T.en[k]);
const nf = n => Number(n).toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US');
const cal = () => (lang === 'fa' ? 'fa-IR-u-ca-persian' : 'en-US');
const fdate = x => { try { return new Date(x).toLocaleString(cal(), { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return ''; } };
const fday = x => { try { return new Date(x).toLocaleDateString(cal(), lang === 'fa' ? { month: '2-digit', day: '2-digit' } : { month: 'short', day: 'numeric' }); } catch (e) { return ''; } };
const ftime = x => { try { return new Date(x).toLocaleTimeString(lang === 'fa' ? 'fa-IR' : 'en-US', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };

/* ================= icons ================= */
const IC = {
  plus: '<path d="M12 5v14M5 12h14"/>', scroll: '<path d="M6 4h11a2 2 0 012 2v12a2 2 0 01-2 2H7a3 3 0 01-3-3V7a3 3 0 013-3z"/><path d="M9 9h7M9 13h6"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>', chev: '<path d="M9 6l6 6-6 6"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', export: '<path d="M12 15V4M8 8l4-4 4 4M5 14v5h14v-5"/>', save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', restore: '<path d="M4 12a8 8 0 108-8M4 4v5h5"/>', search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/>',
  undo: '<path d="M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3"/>', redo: '<path d="M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3"/>', marker: '<path d="M4 21h16"/><path d="M8 16l-1 3 3-1 9-9-2-2z"/>',
  aL: '<path d="M4 6h16M4 12h10M4 18h14"/>', aC: '<path d="M4 6h16M7 12h10M5 18h14"/>', aR: '<path d="M4 6h16M10 12h10M6 18h14"/>',
  check: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>', ol: '<path d="M10 6h10M10 12h10M10 18h10M4 5l1-1v4M4 14h2l-2 3h2"/>', ul: '<path d="M10 6h10M10 12h10M10 18h10"/><circle cx="5" cy="6" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="5" cy="18" r="1"/>',
  image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M4 18l5-5 4 4 3-3 4 4"/>', table: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 11h18M9 5v14M15 5v14"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', compress: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 007 0M9 9.5v.5M15 9.5v.5"/>'
};
const ico = n => '<svg class="i" viewBox="0 0 24 24">' + IC[n] + '</svg>';
document.querySelectorAll('svg[data-ic]').forEach(s => { s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = IC[s.dataset.ic]; });

/* ================= state ================= */
let notes = [], cats = [], view = 'all', cur = null, saveT, dragNote = null, lastRange = null, chain = Promise.resolve(), prefs = {};
const ed = $('ed');
const find = id => notes.find(n => n.id === id);
let dirty = false;
function syncHtml() { if (!dirty) return; dirty = false; const n = cur && find(cur); if (n && !n.trash) n.html = ed.innerHTML; }
const flush = () => { syncHtml(); return window.store.save({ v: 3, notes, cats, theme, lang, anim: animOn, prefs }); };
const persist = () => { clearTimeout(saveT); saveT = setTimeout(flush, 350); };
function desc(id) { const r = []; cats.filter(c => c.parent === id).forEach(c => { r.push(c.id, ...desc(c.id)); }); return r; }
const cnt = id => { const ids = [id, ...desc(id)]; return notes.filter(n => !n.trash && ids.includes(n.cat)).length; };

/* ================= scroll animation ================= */
function anim(dir) {
  const drop = $('drop'), paper = $('paper'), rod = $('rodB');
  return new Promise(done => {
    if (drop.classList.contains('closed')) drop.classList.remove('closed');
    const H = drop.getBoundingClientRect().height; paper.style.height = H + 'px';
    if (dir === 'down') {
      drop.animate([{ maxHeight: '0px' }, { maxHeight: H + 'px' }], { duration: animOn ? 780 : 1, easing: 'cubic-bezier(.5,0,.9,.45)' }).onfinish = () => {
        paper.style.height = '';
        rod.animate([{ transform: 'none' }, { transform: 'translateY(9px) rotate(-.9deg)' }, { transform: 'translateY(-4px) rotate(.6deg)' }, { transform: 'translateY(2px) rotate(-.2deg)' }, { transform: 'none' }], { duration: animOn ? 700 : 1, easing: 'ease-out' }).onfinish = done;
      };
    } else {
      drop.animate([{ maxHeight: H + 'px' }, { maxHeight: '0px' }], { duration: animOn ? 330 : 1, easing: 'cubic-bezier(.4,0,.6,1)' }).onfinish = () => { drop.classList.add('closed'); paper.style.height = ''; done(); };
    }
  });
}

/* ================= modal ================= */
function ask(title, init) {
  return new Promise(res => {
    $('mt').textContent = title; const i = $('mi'); i.value = init || ''; $('modal').classList.add('on'); i.focus(); i.select();
    const done = v => { $('modal').classList.remove('on'); i.onkeydown = null; res(v); };
    i.onkeydown = e => { if (e.key === 'Enter') done(i.value.trim() || null); if (e.key === 'Escape') done(null); };
    $('mok').onclick = () => done(i.value.trim() || null); $('mno').onclick = () => done(null);
  });
}

/* ================= shelves ================= */
let rowIdx = 0;
function buildCats(parent, ul) {
  cats.filter(c => c.parent === parent).forEach(c => {
    const li = document.createElement('li'); if (c.open) li.className = 'open';
    const row = document.createElement('div'); row.className = 'crow' + (view === 'c:' + c.id ? ' on' : ''); row.dataset.id = c.id; row.style.animationDelay = Math.min(rowIdx++ * 30, 400) + 'ms';
    const has = cats.some(x => x.parent === c.id);
    row.innerHTML = `<button class="chv${has ? '' : ' none'}">${ico('chev')}</button><span class="ico">${ico('folder')}</span><span class="nm"></span><span class="cn">${nf(cnt(c.id))}</span><span class="acts"></span>`;
    row.querySelector('.nm').textContent = c.name;
    const acts = row.querySelector('.acts');
    const act = (icon, title, fn) => { const b = document.createElement('b'); b.innerHTML = ico(icon); b.title = title; b.onclick = e => { e.stopPropagation(); fn(b); }; acts.appendChild(b); };
    act('plus', t('subShelf'), async () => { const v = await ask(t('askSub')); if (!v) return; c.open = true; cats.push({ id: uid(), name: v, parent: c.id, open: true }); renderCats(); persist(); });
    act('edit', t('rename'), async () => { const v = await ask(t('askRename'), c.name); if (!v) return; c.name = v; renderAll(); persist(); });
    act('x', t('delete'), b => {
      if (!b.classList.contains('sure')) { b.classList.add('sure'); setTimeout(() => b.classList.remove('sure'), 2500); return; }
      const ids = [c.id, ...desc(c.id)]; notes.forEach(n => { if (ids.includes(n.cat)) n.cat = null; });
      cats = cats.filter(x => !ids.includes(x.id)); if (view.startsWith('c:') && ids.includes(view.slice(2))) view = 'all';
      renderAll(); persist();
    });
    row.querySelector('.chv').onclick = e => { e.stopPropagation(); c.open = !c.open; li.classList.toggle('open', c.open); persist(); };
    row.onclick = () => { if (!c.open && has) { c.open = true; li.classList.add('open'); } setView('c:' + c.id); };
    row.ondragover = e => { if (dragNote) { e.preventDefault(); row.classList.add('over'); } };
    row.ondragleave = () => row.classList.remove('over');
    row.ondrop = e => { e.preventDefault(); row.classList.remove('over'); const n = find(dragNote); if (n) { n.cat = c.id; n.trash = false; persist(); renderAll(); } };
    li.appendChild(row);
    const k = document.createElement('div'); k.className = 'kids'; const inner = document.createElement('div'), sub = document.createElement('ul');
    buildCats(c.id, sub); inner.appendChild(sub); k.appendChild(inner); li.appendChild(k); ul.appendChild(li);
  });
}
function renderCats() { rowIdx = 0; const box = $('cats'); box.innerHTML = ''; const ul = document.createElement('ul'); buildCats(null, ul); box.appendChild(ul); markView(); counts(); catOptions(); }
function catOptions() {
  const o = ['<option value="">' + esc(t('noShelf')) + '</option>'];
  (function w(p, d) { cats.filter(c => c.parent === p).forEach(c => { o.push(`<option value="${c.id}">${'— '.repeat(d)}${esc(c.name)}</option>`); w(c.id, d + 1); }); })(null, 0);
  $('catSel').innerHTML = o.join(''); const n = cur && find(cur); if (n) $('catSel').value = n.cat || '';
}
function counts() { $('nAll').textContent = nf(notes.filter(n => !n.trash).length); $('nTrash').textContent = nf(notes.filter(n => n.trash).length); }
function markView() {
  document.querySelectorAll('.crow').forEach(r => r.classList.toggle('on', view === 'c:' + r.dataset.id));
  $('navAll').classList.toggle('on', view === 'all'); $('navTrash').classList.toggle('on', view === 'trash');
}
function setView(v) { view = v; markView(); renderList(); }

/* ================= list ================= */
function visible() {
  let a = notes.filter(n => view === 'trash' ? n.trash : !n.trash);
  if (view.startsWith('c:')) { const ids = [view.slice(2), ...desc(view.slice(2))]; a = a.filter(n => ids.includes(n.cat)); }
  const q = $('q').value.trim(); if (q) a = a.filter(n => (n.title + ' ' + plain(n.html)).toLowerCase().includes(q.toLowerCase()));
  return a.sort((x, y) => y.t - x.t);
}
function renderList() { syncHtml();
  const l = $('list'), a = visible(); l.innerHTML = '';
  $('lt').textContent = view === 'all' ? t('allNotes') : view === 'trash' ? t('recycle') : (cats.find(c => c.id === view.slice(2)) || { name: '' }).name;
  $('lc').textContent = t('count')(nf(a.length));
  if (!a.length) { l.innerHTML = '<div class="empty">' + esc(view === 'trash' ? t('trashEmpty') : t('noNotes')) + '</div>'; return; }
  a.forEach((n, i) => {
    const d = document.createElement('div'); d.className = 'card' + (n.id === cur ? ' on' : ''); d.draggable = true; d.dataset.id = n.id; d.style.animationDelay = Math.min(i * 40, 400) + 'ms';
    const c = cats.find(x => x.id === n.cat);
    d.innerHTML = '<b></b><div class="pv"></div><div class="mt"><span></span>' + (c ? '<span class="tag"></span>' : '') + '</div>';
    d.querySelector('b').textContent = n.title || t('untitled'); d.querySelector('.pv').textContent = plain(n.html).slice(0, 120) || '…';
    d.querySelector('.mt span').textContent = fday(n.t) + ' · ' + ftime(n.t); if (c) d.querySelector('.tag').textContent = c.name;
    d.onclick = () => openNote(n.id);
    d.ondragstart = e => { dragNote = n.id; e.dataTransfer.setData('text/plain', n.id); };
    d.ondragend = () => { dragNote = null; };
    l.appendChild(d);
  });
}
function renderAll() { renderCats(); renderList(); }

/* ================= notes ================= */
function wc() { const x = ed.textContent.trim(), w = x ? x.split(/\s+/).length : 0; $('wc').textContent = t('words')(nf(w)) + ' · ' + t('chars')(nf(x.length)) + (w ? ' · ' + t('readMin')(nf(Math.max(1, Math.ceil(w / 200)))) : ''); }
function fill(n) {
  $('title').value = n.title; ed.innerHTML = n.html; ensureTail(); const ro = !!n.trash;
  ed.contentEditable = !ro; $('title').readOnly = ro; $('date').textContent = fdate(n.t); $('catSel').value = n.cat || '';
  $('del').style.display = ro ? 'none' : ''; $('restore').style.display = ro ? '' : 'none'; $('purge').style.display = ro ? '' : 'none';
  $('blank').classList.add('hide'); $('st').textContent = t('saved'); wc();
}
function openNote(id) {
  syncHtml();
  chain = chain.then(async () => {
    const was = cur && !$('drop').classList.contains('closed'); if (id === cur && was) return;
    if (was) await anim('up');
    cur = id; fill(find(id)); document.querySelectorAll('.card').forEach(c => c.classList.toggle('on', c.dataset.id === id));
    await anim('down');
  });
}
async function closeNow() { syncHtml(); if (!$('drop').classList.contains('closed')) await anim('up'); cur = null; $('blank').classList.remove('hide'); $('date').textContent = ''; }
function closeCur() { return chain = chain.then(closeNow); }
/* burn the scroll (if animations are on), roll it up, then refresh the lists */
function burnClose(after) {
  return chain = chain.then(async () => {
    if (animOn && window.SN && SN.burn) await SN.burn();
    await closeNow(); if (window.SN && SN.burnReset) SN.burnReset();
    renderAll(); if (after) after();
  });
}
let toastT;
function toast(msg, label, fn) {
  $('toastMsg').textContent = msg; const b = $('toastBtn'); b.style.display = label ? '' : 'none'; b.textContent = label || '';
  b.onclick = () => { $('toast').classList.remove('on'); if (fn) fn(); };
  $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 6500);
}
const undoDel = id => () => { const n = find(id); if (!n) return; n.trash = false; if (view === 'trash') view = 'all'; persist(); markView(); renderAll(); openNote(id); };
function newNote() {
  const c = view.startsWith('c:') ? view.slice(2) : null; if (view === 'trash') view = 'all';
  const n = { id: uid(), title: '', html: '', t: Date.now(), cat: c }; notes.unshift(n); persist(); $('q').value = ''; markView(); renderAll(); openNote(n.id);
  setTimeout(() => $('title').focus(), 1100);
}
let eT;
function edit() {
  const n = cur && find(cur); if (!n || n.trash) return;
  n.title = $('title').value; dirty = true; n.t = Date.now();
  $('st').textContent = t('typing'); $('date').textContent = fdate(n.t); wc(); persist();
  clearTimeout(eT); eT = setTimeout(() => { const s = $('st'); s.textContent = t('saved'); s.classList.remove('ok'); void s.offsetWidth; s.classList.add('ok'); renderList(); counts(); }, 600);
}
$('title').oninput = edit; ed.oninput = edit;
ed.addEventListener('change', e => { if (e.target.type === 'checkbox') { e.target.toggleAttribute('checked', e.target.checked); edit(); } });
ed.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain')); });
document.addEventListener('selectionchange', () => { const s = getSelection(); if (s.rangeCount && ed.contains(s.anchorNode)) lastRange = s.getRangeAt(0).cloneRange(); });

/* ================= toolbar ================= */
function exec(cmd, val) {
  if (!cur) return; const n = find(cur); if (n && n.trash) return;
  ed.focus(); if (lastRange) { const s = getSelection(); s.removeAllRanges(); s.addRange(lastRange); }
  document.execCommand(cmd, false, val); edit();
}
document.querySelectorAll('[data-c]').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => exec(b.dataset.c); });
$('font').onchange = e => exec('fontName', e.target.value);
$('size').onchange = e => { exec('fontSize', '7'); ed.querySelectorAll('font[size="7"]').forEach(f => { const s = document.createElement('span'); s.style.fontSize = e.target.value + 'px'; s.innerHTML = f.innerHTML; f.replaceWith(s); }); edit(); };
const PAL = ['#1c1714', '#a8281f', '#c9a24a', '#1f2b45', '#3d5a3a', '#8a4b2a', '#d98ca6', '#6b5a45', '#ffffff', '#f3d36b', '#7bb3d1', '#e0702f'];
const EMO = ['🌸', '⛩️', '⚔️', '🏯', '🎎', '🍵', '🔥', '🌙', '🗻', '📜', '🥷', '🎋', '🐉', '⭐', '✅', '❤️', '📌', '💡'];
function pop(btn, items, fn, emoji) {
  const p = $('pop'); p.classList.remove('on'); p.innerHTML = '';
  items.forEach(v => { const i = document.createElement('i'); if (emoji) i.textContent = v; else i.style.background = v; i.onmousedown = e => { e.preventDefault(); fn(v); p.classList.remove('on'); }; p.appendChild(i); });
  const r = btn.getBoundingClientRect(); p.style.top = r.bottom + 6 + 'px'; p.style.left = Math.max(8, Math.min(innerWidth - 230, r.left - 60)) + 'px'; void p.offsetWidth; p.classList.add('on');
}
['fg', 'bg', 'emo', 'chk', 'tbl', 'img'].forEach(id => { $(id).onmousedown = e => e.preventDefault(); });
$('fg').onclick = () => pop($('fg'), PAL, v => exec('foreColor', v));
$('bg').onclick = () => pop($('bg'), PAL, v => exec('hiliteColor', v));
$('emo').onclick = () => pop($('emo'), EMO, v => exec('insertText', v), true);
document.addEventListener('mousedown', e => { const b = e.target.closest && e.target.closest('button'); if (!$('pop').contains(e.target) && !(b && ['fg', 'bg', 'emo'].includes(b.id))) $('pop').classList.remove('on'); });
$('chk').onclick = () => exec('insertHTML', '<div><input type="checkbox">&nbsp;</div>');
$('tbl').onclick = () => exec('insertHTML', '<table>' + '<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>'.repeat(3) + '</table><div><br></div>');
$('img').onclick = () => $('file').click();
$('file').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f || !/^image\/(png|jpe?g|webp|gif)$/.test(f.type) || f.size > 25e6) return;
  let src;
  try {
    if (f.type === 'image/gif') src = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
    else { /* downscale big photos so notes stay small and fast */
      const bmp = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
      cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height); bmp.close && bmp.close();
      src = cv.toDataURL(f.type === 'image/png' ? 'image/webp' : 'image/jpeg', .86);
    }
  } catch (err) { return; }
  ed.focus(); exec('insertHTML', '<div><img id="__new" src="' + src + '"></div>'); const im = document.getElementById('__new'); if (im) { im.removeAttribute('id'); afterBlock(im); edit(); }
};
/* make sure there is always a writable line below images / tables */
const isBlk = el => !!el && (/^(IMG|TABLE|HR)$/.test(el.tagName) || !!(el.querySelector && el.querySelector('img,table')));
function caretAt(el, atEnd) { const r = document.createRange(); r.selectNodeContents(el); r.collapse(!atEnd); ed.focus(); const s = getSelection(); s.removeAllRanges(); s.addRange(r); lastRange = r.cloneRange(); }
function newLine() { const d = document.createElement('div'); d.innerHTML = '<br>'; return d; }
function ensureTail() { const l = ed.lastElementChild; if (l && isBlk(l)) { const d = newLine(); ed.appendChild(d); return d; } return null; }
function afterBlock(el) { let b = el; while (b.parentElement && b.parentElement !== ed) b = b.parentElement; let nx = b.nextElementSibling; if (!nx || isBlk(nx)) { nx = newLine(); b.after(nx); } caretAt(nx, false); }
ed.addEventListener('mousedown', e => {
  if (e.target !== ed || ed.contentEditable !== 'true') return;
  const l = ed.lastElementChild; if (!l) return; e.preventDefault();
  if (isBlk(l)) { caretAt(ensureTail(), false); edit(); } else caretAt(l, true);
});
ed.addEventListener('dblclick', e => {
  if (e.target.tagName !== 'IMG' || ed.contentEditable !== 'true') return;
  const W = ['100%', '75%', '50%', '30%'], c = e.target.style.width || '100%'; e.target.style.width = W[(W.indexOf(c) + 1) % W.length]; edit();
});

/* ================= actions ================= */
$('newNote').onclick = newNote;
$('newCat').onclick = async () => { const v = await ask(t('askShelf')); if (!v) return; cats.push({ id: uid(), name: v, parent: null, open: true }); renderCats(); persist(); };
$('navAll').onclick = () => setView('all'); $('navTrash').onclick = () => setView('trash');
$('q').oninput = () => { if (view !== 'trash' && view !== 'all' && $('q').value) { view = 'all'; markView(); } renderList(); };
$('catSel').onchange = e => { const n = cur && find(cur); if (!n) return; n.cat = e.target.value || null; persist(); renderAll(); };
const saveNow = () => { clearTimeout(saveT); saveT = 0; flush(); const s = $('st'); s.textContent = t('saved'); s.classList.remove('ok'); void s.offsetWidth; s.classList.add('ok'); };
$('del').onclick = () => { const n = cur && find(cur); if (!n || n.trash || $('drop').classList.contains('burning')) return; const id = n.id; n.trash = true; persist(); burnClose(() => toast(t('binned'), t('undoDel'), undoDel(id))); };
$('restore').onclick = async () => { const n = cur && find(cur); if (!n) return; n.trash = false; persist(); await closeCur(); renderAll(); };
$('purge').onclick = () => {
  const b = $('purge'), n = cur && find(cur); if (!n || $('drop').classList.contains('burning')) return; const lab = b.querySelector('span');
  if (!b.dataset.arm) { b.dataset.arm = 1; lab.textContent = t('sure'); setTimeout(() => { delete b.dataset.arm; lab.textContent = t('purge'); }, 2500); return; }
  delete b.dataset.arm; lab.textContent = t('purge'); notes = notes.filter(x => x.id !== n.id); persist(); burnClose(() => toast(t('ashes')));
};
$('export').onclick = () => {
  syncHtml(); const n = cur && find(cur); if (!n) return;
  const h = '<!doctype html><html dir="' + (lang === 'fa' ? 'rtl' : 'ltr') + '"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="script-src \'none\'; object-src \'none\'"><title>' + esc(n.title) + '</title><body style="font-family:Vazirmatn,Inter,Tahoma,sans-serif;max-width:800px;margin:40px auto;line-height:2"><h1>' + esc(n.title) + '</h1>' + n.html;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([h], { type: 'text/html' })); a.download = (n.title || 'note') + '.html'; a.click();
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('modal').classList.contains('on')) return; if ($('set').classList.contains('on')) { closeSet(); return; } if (focusOn) setFocus(false); return; }
  if (!(e.ctrlKey || e.metaKey)) return; const k = e.key.toLowerCase();
  if (k === 'f' && e.shiftKey) { e.preventDefault(); setFocus(!focusOn); return; }
  if (k === 'n') { e.preventDefault(); newNote(); } if (k === 's') { e.preventDefault(); saveNow(); }
});

/* ================= focus (full-screen scroll) ================= */
let focusOn = false;
function updateFocusUI() { const b = $('focusBtn'); b.querySelector('svg').innerHTML = IC[focusOn ? 'compress' : 'expand']; b.querySelector('span').textContent = t(focusOn ? 'exitFocus' : 'focus'); b.title = b.querySelector('span').textContent; }
function setFocus(on) {
  focusOn = on; document.body.classList.toggle('focus', on); updateFocusUI();
  try { if (on && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {}
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && focusOn) { focusOn = false; document.body.classList.remove('focus'); updateFocusUI(); } });
$('focusBtn').onclick = () => setFocus(!focusOn);

/* ================= settings / about ================= */
function openSet(tab) { $('set').classList.add('on'); setTab(tab || 'gen'); syncSeg(); }
function closeSet() { $('set').classList.remove('on'); }
function setTab(n) { document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.tab === n)); $('p-gen').classList.toggle('on', n === 'gen'); $('p-about').classList.toggle('on', n === 'about'); }
function syncSeg() {
  [['segLang', lang], ['segTheme', theme], ['segAnim', animOn ? 'on' : 'off']].forEach(([id, v]) => document.querySelectorAll('#' + id + ' button').forEach(b => b.classList.toggle('on', b.dataset.v === v)));
}
$('navSet').onclick = () => openSet('gen'); $('setX').onclick = closeSet; $('setClose').onclick = closeSet;
$('set').addEventListener('mousedown', e => { if (e.target === $('set')) closeSet(); });
document.querySelectorAll('.tab').forEach(b => b.onclick = () => setTab(b.dataset.tab));
document.querySelectorAll('#segLang button').forEach(b => b.onclick = () => { lang = b.dataset.v; applyAll(); persist(); });
document.querySelectorAll('#segTheme button').forEach(b => b.onclick = () => { theme = b.dataset.v; applyAll(); persist(); });
document.querySelectorAll('#segAnim button').forEach(b => b.onclick = () => { animOn = b.dataset.v === 'on'; applyAll(); persist(); });

function applyAll() {
  const de = document.documentElement; de.lang = lang; de.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.body.dataset.lang = lang; document.body.dataset.theme = theme; document.body.dataset.anim = animOn ? 'on' : 'off';
  document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-title]').forEach(e => { e.title = t(e.dataset.i18nTitle); });
  document.querySelectorAll('#top .ib, #top .seal').forEach(b => { const sp = b.querySelector('span'); if (sp && sp.textContent) b.title = sp.textContent; });
  ed.dataset.ph = t('ph'); $('mok').textContent = t('ok'); $('mno').textContent = t('cancel');
  $('feat').innerHTML = t('feats').map(f => '<span>' + esc(f) + '</span>').join('');
  document.title = t('appName'); ed.dataset.tip = t('tip'); updateFocusUI(); syncSeg(); renderAll(); if (window.SN && SN.applyPrefs) SN.applyPrefs();
  const n = cur && find(cur); if (n) { $('date').textContent = fdate(n.t); wc(); $('st').textContent = t('saved'); }
}

/* pause animations while the window is hidden or unfocused (saves CPU/GPU) */
(function idle() {
  const upd = () => { const idle = document.hidden || !document.hasFocus(); document.body.classList.toggle('idle', idle); if (idle && saveT) { clearTimeout(saveT); saveT = 0; flush(); } }; /* also saves pending edits when you leave the window */
  document.addEventListener('visibilitychange', upd); addEventListener('blur', upd); addEventListener('focus', upd); upd();
})();
/* ================= petals ================= */
(function petals() {
  const box = $('petals');
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('i'); p.className = 'pt';
    p.style.cssText = `left:${Math.random() * 100}%;--s:${10 + Math.random() * 12}px;--d:${14 + Math.random() * 12}s;--x:${(Math.random() - .5) * 240}px;animation-delay:${-Math.random() * 20}s`;
    box.appendChild(p);
  }
})();

/* ================= boot ================= */
function seed() {
  const c1 = uid(), c2 = uid();
  cats = [{ id: c1, name: t('seedS1'), parent: null, open: true }, { id: c2, name: t('seedS2'), parent: c1, open: true }];
  notes = [{ id: uid(), title: t('seedA'), t: Date.now(), cat: c1, html: t('seedAb') }, { id: uid(), title: t('seedB'), t: Date.now() - 1000, cat: c2, html: t('seedBb') }];
}
function migrate(arr, parent) {
  arr.forEach(n => {
    if (n.folder) { cats.push({ id: n.id, name: n.name, parent, open: true }); migrate(n.kids || [], n.id); }
    else notes.push({ id: n.id, title: n.name || '', html: esc(n.body || '').replace(/\n/g, '<br>'), t: n.t || Date.now(), cat: parent });
  });
}
/* boot after every script (burn.js, editor.js) has registered itself */
addEventListener('DOMContentLoaded', () => window.store.load().then(d => {
  if (d && d.v === 3) { notes = d.notes || []; cats = d.cats || []; theme = d.theme || 'light'; lang = d.lang || 'en'; animOn = d.anim !== false; prefs = d.prefs || {}; }
  else if (d && d.root) migrate(d.root, null);
  else seed();
  applyAll(); flush();
  const f = notes.filter(n => !n.trash).sort((a, b) => b.t - a.t)[0]; if (f) setTimeout(() => openNote(f.id), 350);
}));
window.SN = {
  $, ed, t, exec, edit, find, ask, IC,
  get cur() { return cur; }, get animOn() { return animOn; }, get prefs() { return prefs; },
  savePrefs: persist, setRange: r => { lastRange = r.cloneRange(); },
  ensureTail, afterBlock, caretAt, newLine,
  i18n(en, fa) { Object.assign(T.en, en); Object.assign(T.fa, fa); }
};
})();
