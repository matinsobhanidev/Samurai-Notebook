/* Editor upgrades: live toolbar state, paragraph styles, richer colors, links, smart lists,
   table controls, floating selection bar, markdown shortcuts and paper options. */
(function () {
  'use strict';
  const SN = window.SN, $ = SN.$, ed = SN.ed, t = SN.t;
  const qa = (s, r) => [...(r || document).querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const elOf = n => (n && n.nodeType === 3 ? n.parentElement : n);
  const inEd = n => !!n && ed.contains(elOf(n));
  const blockOf = n => { n = elOf(n); if (!n || n === ed || !ed.contains(n)) return null; while (n.parentElement !== ed) n = n.parentElement; return n; };
  const editable = () => ed.contentEditable === 'true';
  const nl = () => SN.newLine();

  /* ---------- text ---------- */
  SN.i18n({
    undo: 'Undo (Ctrl+Z)', redo: 'Redo (Ctrl+Y)', bold: 'Bold (Ctrl+B)', italic: 'Italic (Ctrl+I)', underline: 'Underline (Ctrl+U)',
    para: 'Paragraph style', pNormal: 'Paragraph', pTitle: 'Title', pHead: 'Heading', pSub: 'Subheading', pQuote: 'Quote', pCode: 'Code',
    strike: 'Strikethrough', jFull: 'Justify', indent: 'Indent (Tab)', outdent: 'Outdent (Shift+Tab)', dirT: 'Text direction: right-to-left / left-to-right',
    link: 'Link (Ctrl+K)', unlink: 'Remove link', hr: 'Divider', clearFmt: 'Clear formatting', paperT: 'Page options',
    paper: 'Paper', pPlain: 'Plain', pLines: 'Lines', pGrid: 'Grid', spacing: 'Line spacing', sTight: 'Tight', sNormal: 'Normal', sLoose: 'Loose', zoom: 'Text size',
    noColor: 'No color', customColor: 'Custom color', linkAsk: 'Link address (https://…)',
    tip: 'Tip: type [] for a checklist, # for a heading, - for a list, --- for a divider',
    chars: n => n + ' chars', readMin: n => '~' + n + ' min read',
    rowAdd: '+ Row', colAdd: '+ Col', rowDel: '− Row', colDel: '− Col', tblDel: 'Delete table',
    binned: 'The scroll burned. Its ashes rest in the recycle bin.', ashes: 'The scroll is ashes, gone forever.', undoDel: 'Restore'
  }, {
    undo: 'واگرد (Ctrl+Z)', redo: 'ازنو (Ctrl+Y)', bold: 'درشت (Ctrl+B)', italic: 'کج (Ctrl+I)', underline: 'زیرخط (Ctrl+U)',
    para: 'سبک پاراگراف', pNormal: 'پاراگراف', pTitle: 'عنوان', pHead: 'سرتیتر', pSub: 'زیرتیتر', pQuote: 'نقل‌قول', pCode: 'کد',
    strike: 'خط‌خورده', jFull: 'توجیه', indent: 'تورفتگی (Tab)', outdent: 'کاهش تورفتگی (Shift+Tab)', dirT: 'جهت متن: راست‌به‌چپ / چپ‌به‌راست',
    link: 'پیوند (Ctrl+K)', unlink: 'حذف پیوند', hr: 'خط جداکننده', clearFmt: 'پاک‌کردن قالب‌بندی', paperT: 'تنظیمات صفحه',
    paper: 'کاغذ', pPlain: 'ساده', pLines: 'خط‌دار', pGrid: 'شطرنجی', spacing: 'فاصله‌ی خطوط', sTight: 'فشرده', sNormal: 'معمولی', sLoose: 'باز', zoom: 'اندازه‌ی متن',
    noColor: 'بدون رنگ', customColor: 'رنگ دلخواه', linkAsk: 'آدرس پیوند (https://…)',
    tip: 'نکته: [] چک‌لیست، # سرتیتر، - فهرست و --- خط جداکننده می‌سازد',
    chars: n => n + ' نویسه', readMin: n => 'حدود ' + n + ' دقیقه مطالعه',
    rowAdd: '+ سطر', colAdd: '+ ستون', rowDel: '− سطر', colDel: '− ستون', tblDel: 'حذف جدول',
    binned: 'طومار سوخت و خاکسترش در سطل بازیافت است.', ashes: 'طومار به خاکستر تبدیل شد و برای همیشه رفت.', undoDel: 'بازگردانی'
  });

  /* ---------- icons ---------- */
  const ICONS = {
    strike: '<path d="M4 12h16M16 7.5C15 6 13.7 5.5 12 5.5c-2.3 0-3.8 1.1-3.8 2.8 0 1.5 1.2 2.2 3.8 2.7M8 16.3c.9 1.4 2.3 2.2 4.1 2.2 2.4 0 4-1.2 4-3"/>',
    aJ: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
    indent: '<path d="M4 6h16M12 10h8M12 14h8M4 18h16M4 9l3 3-3 3z"/>', outdent: '<path d="M4 6h16M12 10h8M12 14h8M4 18h16M7 9l-3 3 3 3z"/>',
    dir: '<path d="M13 4H9.5a3.5 3.5 0 000 7H13M13 4v10M17 4v10M5 18h14M16 15l3 3-3 3"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    unlink: '<path d="M10 14a4 4 0 005.7 0l2-2M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7M4 4l16 16"/>',
    hr: '<path d="M3 12h18M8 6h8M8 18h8"/>', clear: '<path d="M4 17l8-9 6 5-5 6H8zM11 19h9"/>',
    sheet: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'
  };
  Object.assign(SN.IC, ICONS);
  qa('svg[data-ic]').forEach(s => { if (ICONS[s.dataset.ic]) { s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = ICONS[s.dataset.ic]; } });
  ['#tools button', '#fb button', '#tb button'].forEach(sel => qa(sel).forEach(b => { b.onmousedown = e => e.preventDefault(); }));

  /* ---------- live toolbar state ---------- */
  const rtlRe = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/, ltrRe = /[A-Za-z\u00C0-\u024F]/;
  function effDir(b) {
    if (!b) return document.documentElement.dir;
    if (b.style.direction) return b.style.direction;
    const m = b.textContent.match(new RegExp(rtlRe.source + '|' + ltrRe.source));
    return m ? (rtlRe.test(m[0]) ? 'rtl' : 'ltr') : document.documentElement.dir;
  }
  function setSel(sel, v, tmp) {
    let o = [...sel.options].find(x => x.value.toLowerCase() === v.toLowerCase());
    if (!o && tmp) { o = sel.querySelector('option[data-tmp]') || sel.appendChild(document.createElement('option')); o.dataset.tmp = 1; o.value = o.textContent = v; }
    if (o) sel.value = o.value; else sel.selectedIndex = -1;
  }
  const LEAF = 'div,p,li,h1,h2,h3,blockquote,pre,td';
  const leafLines = r => qa(LEAF, ed).filter(e => r.intersectsNode(e) && !e.querySelector(LEAF));
  function state() {
    qa('#tools [data-c], #fb [data-c]').forEach(b => { let on = false; try { on = document.queryCommandState(b.dataset.c); } catch (e) { } b.classList.toggle('on', !!on); });
    const s = getSelection(), el = elOf(s.anchorNode), cs = getComputedStyle(el), b = lineOf(el);
    setSel($('font'), cs.fontFamily.split(',')[0].replace(/["']/g, '').trim());
    setSel($('size'), String(Math.round(parseFloat(cs.fontSize))), true);
    $('para').value = ({ H1: 'h1', H2: 'h2', H3: 'h3', BLOCKQUOTE: 'quote', PRE: 'code' })[b ? b.tagName : 'DIV'] || 'div';
    $('dir').classList.toggle('on', effDir(b) === 'rtl');
    $('lnk').classList.toggle('on', !!el.closest('a'));
  }
  const place = (el, r) => {
    el.classList.add('on'); const w = el.offsetWidth, h = el.offsetHeight;
    let top = r.top - h - 8; if (top < 8) top = r.bottom + 8;
    el.style.top = top + 'px'; el.style.left = clamp(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8) + 'px';
  };
  let mdown = false, syncT = 0;
  function bars() {
    const s = getSelection(), fb = $('fb'), tb = $('tb');
    const inside = s.rangeCount && inEd(s.anchorNode) && editable();
    let fbOn = false;
    if (inside && !mdown && !s.isCollapsed && s.toString().trim()) { const r = s.getRangeAt(0).getBoundingClientRect(); if (r.width) { place(fb, r); fbOn = true; } }
    if (!fbOn) fb.classList.remove('on');
    const td = inside && !fbOn && elOf(s.anchorNode).closest('td,th');
    if (td && ed.contains(td)) place(tb, td.closest('table').getBoundingClientRect()); else tb.classList.remove('on');
  }
  function sync() {
    cancelAnimationFrame(syncT);
    syncT = requestAnimationFrame(() => { const s = getSelection(); if (s.rangeCount && inEd(s.anchorNode)) state(); bars(); });
  }
  document.addEventListener('selectionchange', sync);
  document.addEventListener('mousedown', () => { mdown = true; });
  document.addEventListener('mouseup', () => { mdown = false; sync(); });
  ed.addEventListener('scroll', () => { $('fb').classList.remove('on'); $('tb').classList.remove('on'); });
  addEventListener('resize', () => { $('fb').classList.remove('on'); $('tb').classList.remove('on'); });

  /* ---------- paragraph style / direction / clear ---------- */
  $('para').onchange = e => { const v = e.target.value; SN.exec('formatBlock', '<' + ({ div: 'div', quote: 'blockquote', code: 'pre' }[v] || v) + '>'); };
  $('dir').onclick = () => {
    const s = getSelection(); if (!s.rangeCount || !inEd(s.anchorNode) || !editable()) return;
    const r = s.getRangeAt(0), blocks = leafLines(r); if (!blocks.length) return;
    const to = effDir(blocks[0]) === 'rtl' ? 'ltr' : 'rtl';
    blocks.forEach(b => { b.style.unicodeBidi = 'normal'; b.style.direction = to; });
    SN.edit(); sync();
  };
  $('clr').onclick = () => { SN.exec('removeFormat'); SN.exec('formatBlock', '<div>'); };
  $('hr').onclick = () => SN.exec('insertHTML', '<hr><div><br></div>');

  /* ---------- colors ---------- */
  const PAL = ['#1c1714', '#a8281f', '#c9a24a', '#1f2b45', '#3d5a3a', '#8a4b2a', '#d98ca6', '#6b5a45', '#ffffff', '#f3d36b', '#7bb3d1', '#e0702f',
    '#7a1f1f', '#2f6f4e', '#2b6cb0', '#6b3fa0', '#e8c9a0', '#9aa0a6'];
  function applyColor(kind, c) {
    SN.exec(kind === 'fg' ? 'foreColor' : 'hiliteColor', c);
    if (kind === 'fg') $('fg').firstElementChild.style.borderBottomColor = c; else $('bg').style.color = c;
  }
  function resetColor(kind) {
    const M = '#010203';
    SN.exec(kind === 'fg' ? 'foreColor' : 'hiliteColor', M);
    qa('font[color="' + M + '"]', ed).forEach(f => f.replaceWith(...f.childNodes));
    qa('[style*="rgb(1, 2, 3)"]', ed).forEach(e => {
      e.style[kind === 'fg' ? 'color' : 'backgroundColor'] = '';
      if (!e.getAttribute('style')) e.removeAttribute('style');
      if (e.tagName === 'SPAN' && !e.attributes.length) e.replaceWith(...e.childNodes);
    });
    SN.edit();
    if (kind === 'fg') $('fg').firstElementChild.style.borderBottomColor = ''; else $('bg').style.color = '';
  }
  function colorPop(btn, kind) {
    const p = $('pop'); p.classList.remove('on'); p.innerHTML = '';
    const add = (bg, txt, title, fn) => {
      const i = document.createElement('i'); if (bg) i.style.background = bg; if (txt) i.textContent = txt; if (title) i.title = title;
      i.onmousedown = e => { e.preventDefault(); fn(); p.classList.remove('on'); }; p.appendChild(i);
    };
    add('', '⊘', t('noColor'), () => resetColor(kind));
    PAL.forEach(c => add(c, '', '', () => applyColor(kind, c)));
    const ci = document.createElement('i'); ci.title = t('customColor'); ci.style.cssText = 'background:conic-gradient(#e33,#ee3,#3e3,#3ee,#33e,#e3e,#e33);position:relative;overflow:hidden';
    const inp = document.createElement('input'); inp.type = 'color'; inp.style.cssText = 'position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer';
    inp.onchange = () => { applyColor(kind, inp.value); p.classList.remove('on'); }; ci.appendChild(inp); p.appendChild(ci);
    const r = btn.getBoundingClientRect(); p.style.top = r.bottom + 6 + 'px'; p.style.left = Math.max(8, Math.min(innerWidth - 230, r.left - 60)) + 'px';
    void p.offsetWidth; p.classList.add('on');
  }
  [['fg', 'fg'], ['bg', 'bg'], ['fbFg', 'fg'], ['fbBg', 'bg']].forEach(([id, k]) => { $(id).onclick = () => colorPop($(id), k); });
  document.addEventListener('mousedown', e => { const b = e.target.closest && e.target.closest('button'); if (!$('pop').contains(e.target) && !(b && ['fg', 'bg', 'emo', 'fbFg', 'fbBg'].includes(b.id))) $('pop').classList.remove('on'); }, true);

  /* ---------- link ---------- */
  async function link() {
    const s = getSelection(); if (!s.rangeCount || !inEd(s.anchorNode) || !editable()) return;
    const a = elOf(s.anchorNode).closest('a'), mi = $('mi');
    mi.maxLength = 400; let u = await SN.ask(t('linkAsk'), a ? a.getAttribute('href') : ''); mi.maxLength = 60;
    if (!u) return;
    if (!/^(https?:|mailto:)/i.test(u)) u = 'https://' + u;
    const sel = getSelection(); if (sel.isCollapsed && !a) SN.exec('insertHTML', '<a href="' + u.replace(/"/g, '&quot;') + '">' + u.replace(/[<&]/g, '') + '</a>&nbsp;'); else SN.exec('createLink', u);
  }
  $('lnk').onclick = link; $('fbLnk').onclick = link;
  ed.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a'); if (a && (e.ctrlKey || e.metaKey)) { e.preventDefault(); window.open(a.href); } });

  /* ---------- tables ---------- */
  const tableHTML = (r, c) => '<table>' + ('<tr>' + '<td>&nbsp;</td>'.repeat(c) + '</tr>').repeat(r) + '</table><div><br></div>';
  const curCell = () => { const s = getSelection(); const c = s.rangeCount && elOf(s.anchorNode) && elOf(s.anchorNode).closest('td,th'); return c && ed.contains(c) ? c : null; };
  const cellIdx = td => [...td.parentElement.children].indexOf(td);
  function addRow(td) { const tr = td.parentElement, n = tr.cloneNode(true); qa('td,th', n).forEach(c => { c.innerHTML = '&nbsp;'; }); tr.after(n); SN.edit(); }
  function addCol(td) { const i = cellIdx(td); qa('tr', td.closest('table')).forEach(tr => { const c = tr.children[i]; if (c) { const n = document.createElement('td'); n.innerHTML = '&nbsp;'; c.after(n); } }); SN.edit(); }
  function delTable(td) { const tb = td.closest('table'); tb.remove(); SN.ensureTail(); $('tb').classList.remove('on'); SN.edit(); }
  function delRow(td) { const tb = td.closest('table'); if (qa('tr', tb).length < 2) return delTable(td); const tr = td.parentElement, nx = tr.nextElementSibling || tr.previousElementSibling; tr.remove(); SN.caretAt(nx.children[Math.min(cellIdx(td), nx.children.length - 1)] || nx, true); SN.edit(); }
  function delCol(td) { const tb = td.closest('table'), i = cellIdx(td); if (td.parentElement.children.length < 2) return delTable(td); const keep = td.nextElementSibling || td.previousElementSibling; qa('tr', tb).forEach(tr => tr.children[i] && tr.children[i].remove()); SN.caretAt(keep, true); SN.edit(); }
  [['tbRa', addRow], ['tbCa', addCol], ['tbRd', delRow], ['tbCd', delCol], ['tbDel', delTable]].forEach(([id, fn]) => { $(id).onclick = () => { const c = curCell(); if (c) fn(c); }; });

  const TP = $('tp');
  function tablePicker() {
    if (!TP.dataset.built) {
      TP.dataset.built = 1; TP.innerHTML = '<div class="tg"></div><div class="tl"></div>'; const g = TP.firstChild;
      const mark = (r, c) => { qa('i', g).forEach(x => x.classList.toggle('hot', +x.dataset.r <= r && +x.dataset.c <= c)); TP.lastChild.textContent = r + ' × ' + c; };
      for (let r = 1; r <= 6; r++) for (let c = 1; c <= 8; c++) {
        const i = document.createElement('i'); i.dataset.r = r; i.dataset.c = c; i.onmouseover = () => mark(r, c);
        i.onmousedown = e => { e.preventDefault(); TP.classList.remove('on'); SN.exec('insertHTML', tableHTML(r, c)); const l = lineOf(getSelection().anchorNode), tb = l && l.previousElementSibling; if (tb && tb.tagName === 'TABLE') SN.caretAt(tb.querySelector('td'), false); }; g.appendChild(i);
      }
      TP.lastChild.textContent = '3 × 3';
    }
    const r = $('tbl').getBoundingClientRect(); TP.style.top = r.bottom + 6 + 'px'; TP.style.left = Math.max(8, Math.min(innerWidth - 220, r.left - 40)) + 'px'; TP.classList.toggle('on');
  }
  $('tbl').onclick = tablePicker;

  /* ---------- paper options ---------- */
  const DEF = { paper: 'plain', lh: 2, fs: 17 };
  SN.applyPrefs = function () {
    const p = SN.prefs; ed.style.setProperty('--fs', (p.fs || DEF.fs) + 'px'); ed.style.setProperty('--lh', p.lh || DEF.lh); ed.dataset.paper = p.paper || DEF.paper;
    qa('#pg .seg button[data-k]').forEach(b => b.classList.toggle('on', String(p[b.dataset.k] || DEF[b.dataset.k]) === b.dataset.v));
    $('fsv').textContent = p.fs || DEF.fs;
  };
  qa('#pg .seg button[data-k]').forEach(b => { b.onclick = () => { SN.prefs[b.dataset.k] = b.dataset.v === String(+b.dataset.v) ? +b.dataset.v : b.dataset.v; SN.applyPrefs(); SN.savePrefs(); }; });
  [['fsm', -1], ['fsp', 1]].forEach(([id, d]) => { $(id).onclick = () => { SN.prefs.fs = clamp((SN.prefs.fs || DEF.fs) + d, 13, 28); SN.applyPrefs(); SN.savePrefs(); }; });
  $('pgBtn').onclick = () => { const r = $('pgBtn').getBoundingClientRect(), p = $('pg'); p.style.top = r.bottom + 6 + 'px'; p.style.left = Math.max(8, Math.min(innerWidth - 270, r.left - 100)) + 'px'; p.classList.toggle('on'); };
  document.addEventListener('mousedown', e => {
    if (!$('pg').contains(e.target) && !e.target.closest('#pgBtn')) $('pg').classList.remove('on');
    if (!TP.contains(e.target) && !e.target.closest('#tbl')) TP.classList.remove('on');
  }, true);

  $('chk').onclick = () => {
    const s = getSelection(); if (!s.rangeCount || !inEd(s.anchorNode) || !editable()) return;
    const l = lineOf(s.anchorNode, s); if (!l) return;
    const f = l.firstChild;
    if (f && f.nodeType === 1 && f.matches('input[type=checkbox]')) { f.remove(); if (l.firstChild && l.firstChild.nodeType === 3) l.firstChild.textContent = l.firstChild.textContent.replace(/^\u00a0/, ''); if (!l.childNodes.length) l.innerHTML = '<br>'; SN.edit(); return; }
    const r = document.createRange(); r.setStart(l, 0); r.collapse(true); s.removeAllRanges(); s.addRange(r); SN.setRange(r);
    SN.exec('insertHTML', '<input type="checkbox">&nbsp;');
  };

  /* ---------- keyboard: shortcuts, markdown, lists, tables ---------- */
  function tab(e) {
    const el = elOf(getSelection().anchorNode); if (!el) return; e.preventDefault();
    const td = el.closest('td,th');
    if (td) {
      const tb = td.closest('table'); let cells = qa('td,th', tb), i = cells.indexOf(td) + (e.shiftKey ? -1 : 1);
      if (i >= cells.length) { addRow(td); cells = qa('td,th', tb); }
      if (cells[i]) SN.caretAt(cells[i], true);
    } else if (el.closest('li') || e.shiftKey) SN.exec(e.shiftKey ? 'outdent' : 'indent');
    else SN.exec('insertText', '\u00a0\u00a0\u00a0\u00a0');
  }
  /* innermost block-level line that holds a node (wraps bare first-line text in a <div>) */
  const LINE = /^(DIV|P|LI|H[1-6]|BLOCKQUOTE|PRE|TD|TH)$/;
  function lineOf(node, sel) {
    let n = elOf(node);
    if (node && node.nodeType === 3 && node.parentNode === ed && sel) {            /* bare text directly inside the editor */
      const d = document.createElement('div'), off = sel.anchorOffset; node.before(d); d.appendChild(node);
      const r = document.createRange(); r.setStart(node, off); r.collapse(true); sel.removeAllRanges(); sel.addRange(r); SN.setRange(r); return d;
    }
    while (n && n !== ed && !LINE.test(n.tagName)) n = n.parentElement;
    return n && n !== ed && ed.contains(n) ? n : null;
  }
  const isEmptyLine = l => !l.textContent.replace(/[\u00a0\s]/g, '') && !l.querySelector('img,input,table,hr');
  function md(e) {
    const s = getSelection(); if (!s.isCollapsed || !inEd(s.anchorNode)) return;
    const l = lineOf(s.anchorNode, s); if (!l || !/^(DIV|P)$/.test(l.tagName)) return;
    const r = document.createRange(); r.selectNodeContents(l); r.setEnd(s.anchorNode, s.anchorOffset);
    const x = r.toString().replace(/\u00a0/g, ' '); let cmd = null;
    if (/^[-*]$/.test(x)) cmd = ['insertUnorderedList'];
    else if (/^[1۱][.)]$/.test(x)) cmd = ['insertOrderedList'];
    else if (/^\[ ?\]$/.test(x)) cmd = ['chk'];
    else if (/^#{1,3}$/.test(x)) cmd = ['formatBlock', '<h' + x.length + '>'];
    else if (x === '>') cmd = ['formatBlock', '<blockquote>'];
    if (!cmd) return;
    e.preventDefault(); r.deleteContents();
    if (!l.textContent && !l.querySelector('br,img,input')) l.innerHTML = '<br>';
    r.setStart(l, 0); r.collapse(true); s.removeAllRanges(); s.addRange(r); SN.setRange(r);
    if (cmd[0] === 'chk') SN.exec('insertHTML', '<input type="checkbox">&nbsp;'); else SN.exec(cmd[0], cmd[1]);
  }
  function enter(e) {
    const s = getSelection(); if (!s.isCollapsed || !inEd(s.anchorNode)) return;
    const l = lineOf(s.anchorNode, s); if (!l) return;
    const r = document.createRange(); r.selectNodeContents(l); r.setStart(s.anchorNode, s.anchorOffset);
    const atEnd = !r.toString().replace(/\u00a0/g, '');
    if (/^(BLOCKQUOTE|PRE)$/.test(l.tagName)) {                                     /* Enter on an empty line leaves a quote / code block */
      if (isEmptyLine(l)) { e.preventDefault(); SN.exec('formatBlock', '<div>'); }
      else if (l.tagName === 'PRE' && atEnd && /\n$/.test(l.textContent)) { e.preventDefault(); l.textContent = l.textContent.replace(/\n+$/, ''); const n = nl(); l.after(n); SN.caretAt(n, false); SN.edit(); }
      return;
    }
    if (l.tagName !== 'DIV') return;
    if (l.textContent.replace(/\u00a0/g, ' ').trim() === '---') { e.preventDefault(); const n = nl(); l.replaceWith(document.createElement('hr'), n); SN.caretAt(n, false); SN.edit(); return; }
    const f = l.firstChild;
    if (f && f.nodeType === 1 && f.matches('input[type=checkbox]')) {               /* smart checklist */
      if (!l.textContent.replace(/[\u00a0\s]/g, '')) { e.preventDefault(); l.innerHTML = '<br>'; SN.caretAt(l, false); SN.edit(); }
      else if (atEnd) { e.preventDefault(); const d = document.createElement('div'); d.innerHTML = '<input type="checkbox">&nbsp;'; l.after(d); SN.caretAt(d, true); SN.edit(); }
    }
  }
  ed.addEventListener('keydown', e => {
    if (!editable() || !getSelection().rangeCount) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); link(); }
    else if (mod && e.altKey && /^Digit[0-3]$/.test(e.code)) { e.preventDefault(); SN.exec('formatBlock', ['<div>', '<h1>', '<h2>', '<h3>'][+e.code.slice(5)]); }
    else if (e.key === 'Tab' && !mod) tab(e);
    else if (e.key === ' ' && !mod && !e.altKey) md(e);
    else if (e.key === 'Enter' && !e.shiftKey && !mod) enter(e);
  });
})();
