/* WA Studio Hub — app */
if(/[?&]chat=1/.test(location.search)){ location.replace('https://app.instinct.com/'); }
const IS_EMBED = /[?&]embed=1/.test(location.search);
const CHAT_URL = location.origin + '/?chat=1';
const I = {
  phone:'<path d="M7 2.5h10a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z"/><path d="M11 18.5h2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  gamepad:'<path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 3.6l.7 3.6A2.7 2.7 0 0 1 19 18.4c-.9 0-1.7-.5-2.2-1.2L15.5 15h-7l-1.3 2.2A2.6 2.6 0 0 1 5 18.4a2.7 2.7 0 0 1-2.6-3.2l.7-3.6A4.5 4.5 0 0 1 7.5 8Z"/><path d="M8 11.5v2M7 12.5h2M15.5 12h.01M17.5 14h.01"/>',
  cube:'<path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  wrench:'<path d="M14.5 6.5a4 4 0 1 0 4.4 6.3L21 15l-2.5 2.5-2.2-2.1a4 4 0 0 1-6.3-4.4L6 15l-3-3 4.4-4.4"/><path d="m3 3 3 3"/>',
  store:'<path d="M4 9.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.5"/><path d="M3 9.5 5 4h14l2 5.5a3 3 0 0 1-5.6 1.6 3 3 0 0 1-5.4 0A3 3 0 0 1 3 9.5Z"/><path d="M9.5 20v-4.5h5V20"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 21l1.9-4.6A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
  book:'<path d="M4 5.5A2 2 0 0 1 6 3.5h5v17H6a2 2 0 0 0-2 2v-17Z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 1 2 2v-17Z"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5 16 12l-6 3.5v-7Z"/>',
  swords:'<path d="m4 20 6-6M20 4l-9 9M14 4h6v6M4 14v6h6"/><path d="m14 10 6 6M10 14l-6 6"/>',
  rocket:'<path d="M13 3c4 1.5 7 4.5 8 8-3 1-6 .5-8-1s-2-5-1-8Z"/><path d="M9.5 14.5 5 19M11 9 5.5 10.5 4 15l4 .5M15 13l-1.5 5.5L15 20l.5-4"/>',
  city:'<path d="M3 21V9l5-3v15M8 21V11l5-3v13M13 21V9l8 4v8"/><path d="M3 21h18M5.5 12h.01M5.5 15h.01M10.5 14h.01M16 15h.01M16 18h.01"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/><circle cx="12" cy="12" r="3"/>',
  glasses:'<circle cx="7" cy="14" r="4"/><circle cx="17" cy="14" r="4"/><path d="M11 14h2M3 12 5 7h3M21 12l-2-5h-3"/>',
  live:'<circle cx="12" cy="12" r="3"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 16.5a6.4 6.4 0 0 0 0-9M4.5 4.5a10.6 10.6 0 0 0 0 15M19.5 19.5a10.6 10.6 0 0 0 0-15"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  news:'<path d="M4 5.5h13a2 2 0 0 1 2 2V18a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V5.5Z"/><path d="M7.5 9h6M7.5 12.5h6M7.5 16h4"/>',
  hub:'<circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m6.5 7.5 3.5 3M17.5 7.5 14 10.5M6.5 16.5 10 13.5M17.5 16.5 14 13.5"/>',
  coin:'<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.5c-.5-.9-1.5-1.3-2.5-1.3-1.4 0-2.5.7-2.5 2s1.1 1.7 2.5 2 2.5.7 2.5 2-1.1 2-2.5 2c-1 0-2-.4-2.5-1.3M12 6.5v11"/>',
  tag:'<path d="M20 12.5 12.5 20a2 2 0 0 1-2.8 0L4 14.3V4h10.3l5.7 5.7a2 2 0 0 1 0 2.8Z"/><circle cx="8.5" cy="8.5" r="1.4"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 5.5H5.5A2.5 2.5 0 0 0 8 10M16 5.5h2.5A2.5 2.5 0 0 1 16 10M12 13v3M9 20h6M10.5 16h3v4h-3z"/>',
  star:'<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.7l5.9-.8L12 3.5Z"/>',
  wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5v-9Z"/><path d="M4 8.5h16M16 13h.01"/>',
  file:'<path d="M13.5 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9l-5.5-5.5Z"/><path d="M13.5 3.5V9H19"/>',
  arrow:'<path d="M15 6l-6 6 6 6"/>',
  ext:'<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  trash:'<path d="M4 7h16"/><path d="M9.5 7V5.6A1.6 1.6 0 0 1 11.1 4h1.8a1.6 1.6 0 0 1 1.6 1.6V7"/><path d="M6.6 7l.8 11.9A1.6 1.6 0 0 0 9 20.4h6a1.6 1.6 0 0 0 1.6-1.5L17.4 7"/><path d="M10.4 11v5.6M13.6 11v5.6"/>',
  undo:'<path d="M4 10h6V4"/><path d="M4.7 9.2A8 8 0 1 1 4 14"/>'
};
function svg(n, cls){
  return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(I[n]||I.grid)+'</svg>';
}
const $ = (s, r) => (r||document).querySelector(s);
const view = $('#view');
let filter = 'all';

function pill(s){
  const st = STATUS[s] || STATUS.wip;
  return '<span class="pill '+st.tone+'"><i></i>'+st.label+'</span>';
}
function esc(t){ return String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- home ---------- */
let query = '';
const KIND_LIST = [['all','الكل'],['app','تطبيقات'],['site','مواقع'],['game','ألعاب'],['scene','مشاهد'],['tool','أدوات']];
const GROUPS = [['app','تطبيقات'],['site','مواقع'],['game','ألعاب'],['scene','مشاهد'],['tool','أدوات']];

/* ---------- hidden cards (this device) ---------- */
const HKEY = 'wahub.hidden.v1';
function hiddenIds(){
  try { const a = JSON.parse(localStorage.getItem(HKEY) || '[]'); return Array.isArray(a) ? a : []; }
  catch(e){ return []; }
}
function setHidden(a){
  try { localStorage.setItem(HKEY, JSON.stringify(Array.from(new Set(a)))); } catch(e){}
}
function hideCard(id){ const h = hiddenIds(); h.push(id); setHidden(h); }
function restoreCard(id){ setHidden(hiddenIds().filter(x => x !== id)); }

function matches(p){
  if(!query) return true;
  const hay = (p.name + ' ' + p.sub + ' ' + p.desc + ' ' + (p.notes || '') + ' ' + p.id).toLowerCase();
  return hay.indexOf(query.toLowerCase()) >= 0;
}

function card(p, i){
  const img = p.shot ? '/img/' + p.shot + '-t.webp?v=' + APPV : '';
  return '<article class="card" style="--ac:' + p.accent + ';animation-delay:' + Math.min(i * 26, 210) + 'ms">'
    + '<div class="shot">'
      + (img ? '<img src="' + img + '" width="480" height="300" loading="lazy" decoding="async" alt="لقطة من ' + esc(p.name) + '">' : '')
    + '</div>'
    + '<div class="cbody">'
      + '<h3>' + esc(p.name) + '</h3>'
      + '<div class="crow">' + pill(p.status)
        + (p.link ? '<a class="cbtn open" href="' + p.link + '" target="_blank" rel="noopener" aria-label="افتح ' + esc(p.name) + '">' + svg('ext') + '</a>' : '')
        + '<button class="cbtn del" type="button" data-del="' + p.id + '" aria-label="حذف ' + esc(p.name) + '">' + svg('trash') + '</button>'
      + '</div>'
    + '</div>'
    + '<a class="hit" href="#/p/' + p.id + '" aria-label="تفاصيل ' + esc(p.name) + '"></a>'
  + '</article>';
}

function revealImages(root){
  (root || document).querySelectorAll('.shot img').forEach(im => {
    if(im.complete && im.naturalWidth){ im.classList.add('in'); return; }
    im.addEventListener('load', () => im.classList.add('in'), {once:true});
    im.addEventListener('error', () => im.classList.add('in'), {once:true});
  });
}

function emptyHTML(){
  return '<div class="empty">ما فيه برنامج بهذا الاسم.<br>'
    + '<button class="clearbtn" type="button" id="clearq">امسح البحث وارجع للكل</button></div>';
}

function paintList(){
  const el = $('#list');
  if(!el) return;
  const hid = hiddenIds();
  const visible = PROGRAMS.filter(p => hid.indexOf(p.id) < 0);
  const list = visible.filter(p => (filter === 'all' || p.kind === filter) && matches(p));

  const lead = $('#lead');
  if(lead){
    if(query || filter !== 'all'){
      lead.textContent = list.length ? list.length + ' نتيجة من ' + visible.length + ' برنامج' : 'ما فيه نتائج';
    } else {
      lead.textContent = visible.length + ' برنامج · ' + visible.filter(p => p.status === 'live').length + ' شغال الآن · اضغط «فتح» للدخول';
    }
  }

  if(!list.length){
    el.innerHTML = emptyHTML();
  } else if(query){
    el.innerHTML = '<div class="grid">' + list.map(card).join('') + '</div>';
  } else {
    let html = '';
    GROUPS.forEach(g => {
      const items = list.filter(p => p.kind === g[0]);
      if(!items.length) return;
      html += '<section class="grp"><h2 class="ghead">' + g[1] + '<span>' + items.length + '</span></h2>'
        + '<div class="grid">' + items.map(card).join('') + '</div></section>';
    });
    el.innerHTML = html;
  }
  revealImages(el);

  const hrow = $('#hrow');
  if(hrow){
    hrow.innerHTML = hid.length
      ? '<button class="hbtn" type="button" id="showHidden">' + svg('undo') + ' المحذوفة (' + hid.length + ') · استرجاع</button>'
      : '';
  }
}

function home(){
  return '<p class="lead" id="lead"></p>'
    + '<div class="chips" id="chips">' + KIND_LIST.map(k =>
        '<button class="chip" type="button" data-k="' + k[0] + '" aria-pressed="' + (filter === k[0]) + '">' + k[1] + '</button>').join('') + '</div>'
    + '<div class="list" id="list"></div>'
    + '<div class="hrow" id="hrow"></div>'
    + '<div class="install" id="installBox"></div>'
    + '<p class="foot">WA Studio · عُمان<br>آخر تحديث للبيانات ١٤ ديسمبر ٢٠٢٦</p>';
}

/* ---------- dialogs, toast ---------- */
function modal(html){
  const w = document.createElement('div');
  w.className = 'modal';
  w.innerHTML = '<div class="mscrim" data-x></div><div class="mbox" role="dialog" aria-modal="true">' + html + '</div>';
  document.body.appendChild(w);
  requestAnimationFrame(() => w.classList.add('on'));
  const close = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 200); };
  w.addEventListener('click', ev => { if(ev.target.closest('[data-x]')) close(); });
  return {root:w, close};
}

function askDelete(p){
  const m = modal(
    '<h3>حذف «' + esc(p.name) + '»؟</h3>'
    + '<p>تنحذف من القائمة على هذا الجهاز فقط. تقدر ترجّعها من «المحذوفة» في أي وقت.</p>'
    + '<div class="mact"><button class="btn ghost" type="button" data-x>إلغاء</button>'
    + '<button class="btn danger" type="button" id="okDel">حذف</button></div>');
  m.root.querySelector('#okDel').addEventListener('click', () => {
    hideCard(p.id);
    m.close();
    paintList();
    toast('تم حذف «' + p.name + '»', 'تراجع', () => { restoreCard(p.id); paintList(); });
  });
}

function showHidden(){
  const hid = hiddenIds();
  const items = PROGRAMS.filter(p => hid.indexOf(p.id) >= 0);
  const rows = items.length
    ? items.map(p => '<div class="hitem"><span>' + esc(p.name) + '</span>'
        + '<button class="hrestore" type="button" data-restore="' + p.id + '">' + svg('undo') + ' استرجاع</button></div>').join('')
    : '<p class="kv">ما فيه شيء محذوف.</p>';
  const m = modal('<h3>المحذوفة</h3><p>البرامج اللي حذفتها من هذا الجهاز.</p><div class="hlist">' + rows + '</div>'
    + '<div class="mact"><button class="btn ghost" type="button" data-x>تم</button></div>');
  m.root.addEventListener('click', ev => {
    const b = ev.target.closest('[data-restore]');
    if(!b) return;
    restoreCard(b.dataset.restore);
    m.close();
    paintList();
    toast('تم الاسترجاع');
  });
}

function toast(msg, actionLabel, action){
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = '<span>' + esc(msg) + '</span>' + (actionLabel ? '<button type="button">' + esc(actionLabel) + '</button>' : '');
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('on'));
  const close = () => { t.classList.remove('on'); setTimeout(() => t.remove(), 250); };
  if(actionLabel) t.querySelector('button').addEventListener('click', () => { action(); close(); });
  setTimeout(close, 5000);
}

/* ---------- detail ---------- */
function detail(id){
  const p = PROGRAMS.find(x => x.id === id);
  if(!p) return '<p class="kv" style="padding:30px 0">ما لقيت هذا البرنامج. <a href="#/" style="color:var(--sun)">رجوع</a></p>';
  const k = KINDS[p.kind] || {label:''};
  const img = p.shot ? '/img/' + p.shot + '-h.webp?v=' + APPV : '';
  return '<a class="back" href="#/">' + svg('arrow') + ' رجوع للكل</a>'
    + (img
        ? '<div class="dhero"><img src="' + img + '" alt="لقطة من ' + esc(p.name) + '" fetchpriority="high" decoding="async">'
          + pill(p.status)
          + '<button class="zoom" type="button" data-zoom="' + img + '" aria-label="تكبير الصورة">' + svg('spark') + '</button></div>'
        : '')
    + '<div class="dtitle"><h2>' + esc(p.name) + '</h2><div class="meta">'
      + pill(p.status)
      + '<span class="kindtag">' + k.label + '</span>'
      + '<span class="kindtag">' + esc(p.updated) + '</span>'
    + '</div></div>'
    + (p.link ? '<a class="btn" href="' + p.link + '" target="_blank" rel="noopener">' + esc(p.linkLabel || 'افتح') + svg('ext') + '</a>' : '')
    + '<a class="btn chatb" href="/?chat=1" ' + (IS_EMBED ? '' : 'target="_blank" rel="noopener" ') + 'data-chat="' + esc(p.name) + '">دردشة عن هذا البرنامج' + svg('chat') + '</a>'
    + '<p class="desc">' + esc(p.desc) + '</p>'
    + (p.files && p.files.length
        ? '<div class="sec"><h3>الملفات</h3><div class="rows">' + p.files.map(f =>
            '<a class="row" href="' + f[1] + '" target="_blank" rel="noopener"><span class="ic">' + svg('file') + '</span>' + esc(f[0]) + '<span class="ar">›</span></a>').join('') + '</div></div>'
        : '')
    + (p.notes ? '<div class="sec"><h3>ملاحظات</h3><div class="note">' + esc(p.notes) + '</div></div>' : '')
    + '<div class="sec"><h3>الرابط</h3><div class="row" style="font-size:12px;word-break:break-all">' + esc(p.link || 'لا يوجد رابط عام') + '</div></div>';
}

/* ---------- money ---------- */
function money(){
  return '<section class="mhead"><h1>الأعمال</h1>'
    + '<p>الفلوس، البيع والشراء، المسابقات، والعروض — على حالتها اليوم ١٤ ديسمبر ٢٠٢٦.</p></section>'
    + MONEY.map(g =>
        '<section class="mgroup"><h2>'+svg(g.icon)+esc(g.title)+'</h2>'
        + g.items.map(it =>
            '<div class="mitem"><div class="body"><div class="t">'+esc(it.t)+pill(it.s)+'</div>'
            + '<div class="d">'+esc(it.d)+'</div></div></div>').join('')
        + '</section>').join('')
    + '<p class="foot">الأرقام والحالات مأخوذة من سجل الشغل نفسه، وتتحدّث مع كل نسخة جديدة من التطبيق.</p>';
}

/* ---------- router ---------- */
function render(){
  const h = location.hash || '#/';
  const isHome = !(h.indexOf('#/p/') === 0);
  if(h.indexOf('#/money') === 0){ location.replace('#/'); return; }
  else if(h.indexOf('#/p/') === 0){ view.innerHTML = detail(h.slice(4)); }
  else { view.innerHTML = home(); }
  const sb = $('#search');
  if(sb) sb.hidden = !isHome;
  window.scrollTo(0,0);
  wire();
  document.querySelectorAll('#bnav [data-nav]').forEach(x => {
    const on = (x.dataset.nav === 'money') ? h.indexOf('#/money') === 0 : (x.dataset.nav === 'home' ? h.indexOf('#/money') !== 0 : false);
    if(x.dataset.nav !== 'chat') x.classList.toggle('on', on);
  });
}
document.querySelectorAll('#bnav .bi').forEach(e => { e.innerHTML = svg(e.dataset.i); });
(function(){
  const c = $('#navChat');
  if(!c) return;
  if(IS_EMBED){ c.remove(); document.documentElement.classList.add('nochat'); }
})();
/* ---------- chat handoff ---------- */
function readyLine(name){ return 'عن برنامج: ' + name; }
function chatClick(name){
  const txt = readyLine(name);
  const fail = () => {
    const m = modal('<h3>انسخ هذا السطر</h3><p>ما قدرت أنسخه تلقائيًا. انسخه من هنا والصقه في الدردشة.</p>'
      + '<textarea class="copybox" id="cb" readonly rows="2">' + esc(txt) + '</textarea>'
      + '<div class="mact"><button class="btn ghost" type="button" data-x>إغلاق</button>'
      + '<a class="btn" href="/?chat=1" ' + (IS_EMBED ? '' : 'target="_blank" rel="noopener"') + '>افتح الدردشة</a></div>');
    const t = m.root.querySelector('#cb'); t.focus(); t.select();
  };
  try {
    if(navigator.clipboard && navigator.clipboard.writeText){
      return navigator.clipboard.writeText(txt).then(() => { toast('تم النسخ: «' + txt + '» · الصقه في الدردشة'); return true; }, () => { fail(); return false; });
    }
  } catch(e){}
  fail(); return Promise.resolve(false);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-chat]');
  if(!b) return;
  // copy first (needs the tap gesture); the link then opens/switches to chat
  chatClick(b.dataset.chat);
  if(!navigator.clipboard) e.preventDefault();
});

function wire(){
  const chips = $('#chips');
  if(chips){
    chips.addEventListener('click', e => {
      const b = e.target.closest('[data-k]');
      if(!b) return;
      filter = b.dataset.k;
      chips.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.k === filter)));
      paintList();
    });
  }
  const listEl = $('#list');
  if(listEl && !listEl.dataset.bound){
    listEl.dataset.bound = '1';
    listEl.addEventListener('click', e => {
      const del = e.target.closest('[data-del]');
      if(del){
        e.preventDefault(); e.stopPropagation();
        const p = PROGRAMS.find(x => x.id === del.dataset.del);
        if(p) askDelete(p);
        return;
      }
      if(!e.target.closest('#clearq')) return;
      const q = $('#q');
      q.value = '';
      q.dispatchEvent(new Event('input', {bubbles:true}));
      q.focus();
    });
  }
  const hrow = $('#hrow');
  if(hrow && !hrow.dataset.bound){
    hrow.dataset.bound = '1';
    hrow.addEventListener('click', e => { if(e.target.closest('#showHidden')) showHidden(); });
  }
  paintList();
  paintInstall();
  const z = $('.zoom');
  if(z) z.addEventListener('click', () => openLB(z.dataset.zoom));
}

/* ---------- lightbox ---------- */
function openLB(src){
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<img src="' + src + '" alt="">';
  lb.addEventListener('click', () => lb.remove());
  document.body.appendChild(lb);
}

/* ---------- search ---------- */
const qEl = $('#q');
const searchBox = $('#search');
if(qEl){
  const sync = () => {
    query = qEl.value.trim();
    searchBox.classList.toggle('hasq', !!qEl.value);
    paintList();
  };
  qEl.addEventListener('input', sync);
  $('#qclear').addEventListener('click', () => { qEl.value = ''; sync(); qEl.focus(); });
}


/* ---------- scroll state ---------- */
const topBar = $('#top');
addEventListener('scroll', () => { topBar.classList.toggle('stuck', scrollY > 6); }, {passive:true});

/* ---------- install ---------- */
let deferred = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

function paintInstall(){
  const box = $('#installBox');
  if(!box) return;
  if(standalone){ box.classList.remove('on'); return; }
  if(deferred){
    box.innerHTML = '<span>ثبّت التطبيق على جوالك</span><button type="button" id="installBtn">تثبيت</button>';
    $('#installBtn').addEventListener('click', () => { deferred.prompt(); deferred = null; paintInstall(); });
    box.classList.add('on');
  } else if(isIOS){
    box.innerHTML = '<span>ثبّته على جوالك: من سفاري اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».</span>';
    box.classList.add('on');
  } else {
    box.classList.remove('on');
  }
}

addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; paintInstall(); });
addEventListener('appinstalled', () => { deferred = null; paintInstall(); });

/* ---------- embed mode (for a wrapper app) ---------- */
if(IS_EMBED){
  document.documentElement.classList.add('embed');
}

/* ---------- sw ---------- */
if('serviceWorker' in navigator){
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(()=>{}));
}

addEventListener('hashchange', render);
render();
