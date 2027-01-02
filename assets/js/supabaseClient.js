// العنوان الرسمي للبوابة: portal.itqanbs.sa — من يفتح العنوان القديم يُحوَّل إليه بنفس الصفحة
if(location.hostname === 'start.itqanbs.sa'){ location.replace('https://portal.itqanbs.sa' + location.pathname + location.search + location.hash); }
// المسار بصيغته الكاملة (.html) حتى مع الروابط النظيفة في شريط العنوان
function pagePath(){
  let p = location.pathname;
  if(p.endsWith('/')) p += 'index';
  return /\.[a-z0-9]+$/i.test(p.split('/').pop()) ? p : p + '.html';
}
// ============================================================
// عميل Supabase + طبقة الأمان المشتركة — مبتدأ من إتقان
// ملاحظة: مفتاح anon (publishable) علني بطبيعته؛ الحماية الفعلية في قاعدة البيانات (RLS + دوال RPC).
// ============================================================
const SUPABASE_URL = "https://fpjaupjwikaaxehcqprk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_b_EiVWdAwTJDk-IGufOEBw_AzUMObDT";

// "تذكّرني": إن فُعّلت تُحفظ الجلسة في المتصفح (localStorage)، وإلا تنتهي بإغلاق التبويب (sessionStorage).
// لا نخزّن كلمة المرور أبداً؛ حفظها يتم عبر مدير كلمات المرور في المتصفح نفسه.
const __rememberOn = () => { try{ return localStorage.getItem('mub_remember') === '1'; }catch(e){ return false; } };
const __store = () => __rememberOn() ? localStorage : sessionStorage;
const __authStorage = {
  getItem: (k) => { try{ return __store().getItem(k); }catch(e){ return null; } },
  setItem: (k, v) => { try{ __store().setItem(k, v); }catch(e){} },
  removeItem: (k) => { try{ localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){} }
};
window.setRememberMe = function(on){ try{ localStorage.setItem('mub_remember', on ? '1' : '0'); }catch(e){} };

// ===== دخول موحّد لبوابة إتقان (مبتدأ + صمّام + المتجر) =====
// الجلسة تُحفظ في كوكي على نطاق itqanbs.sa كله، فمن سجّل دخوله في أي منصة يكون داخلاً في البقية، والخروج من أي منصة خروج من الكل.
(function(){
  var DOMAIN = '.itqanbs.sa', P = 'isso_', CH = 3500;
  var onDomain = /(^|\.)itqanbs\.sa$/.test(location.hostname);
  function jar(){ var m = {}; (document.cookie || '').split('; ').forEach(function(c){ var i = c.indexOf('='); if(i > 0) m[c.slice(0, i)] = c.slice(i + 1); }); return m; }
  function nm(k){ return P + String(k).replace(/[^a-z0-9]/gi, '_'); }
  function put(c, persist){ document.cookie = c + '; domain=' + DOMAIN + '; path=/; secure; samesite=lax' + (persist ? '; max-age=2592000' : ''); }
  function cget(k){
    var m = jar(), n = nm(k), cnt = parseInt(m[n + '_n'] || '0', 10), s = '';
    if(!cnt) return null;
    for(var i = 0; i < cnt; i++){ if(m[n + '_' + i] == null) return null; s += m[n + '_' + i]; }
    try{ return decodeURIComponent(s); }catch(e){ return null; }
  }
  function cdel(k){
    var m = jar(), n = nm(k);
    Object.keys(m).forEach(function(x){ if(x === n + '_n' || x.indexOf(n + '_') === 0) document.cookie = x + '=; domain=' + DOMAIN + '; path=/; max-age=0; secure; samesite=lax'; });
  }
  function cset(k, v, persist){
    cdel(k);
    var e = encodeURIComponent(v), parts = [];
    for(var i = 0; i < e.length; i += CH) parts.push(e.slice(i, i + CH));
    parts.forEach(function(p, i){ put(nm(k) + '_' + i + '=' + p, persist); });
    put(nm(k) + '_n=' + parts.length, persist);
  }
  var shared = function(k){ return /-auth-token$/.test(k); };
  // local: المخزن المحلي القديم للمنصة (للمفاتيح غير المشتركة، ولنقل الجلسات القديمة مرة واحدة)
  window.itqanSSOStorage = function(local, persistFn){
    local = local || localStorage;
    persistFn = persistFn || function(){ return true; };
    return {
      getItem: function(k){
        if(!onDomain || !shared(k)) { try{ return local.getItem(k); }catch(e){ return null; } }
        var v = cget(k);
        if(v == null){
          // نقل جلسة قديمة محفوظة محلياً إلى الدخول الموحد (للمستخدمين المسجلين قبل التحديث)
          var old = null; try{ old = localStorage.getItem(k) || sessionStorage.getItem(k); }catch(e){}
          if(old && !localStorage.getItem('isso_moved_' + k)){
            cset(k, old, persistFn());
            try{ localStorage.setItem('isso_moved_' + k, '1'); localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){}
            return old;
          }
        }
        return v;
      },
      setItem: function(k, v){
        if(!onDomain || !shared(k)) { try{ local.setItem(k, v); }catch(e){} return; }
        cset(k, v, persistFn());
        try{ localStorage.setItem('isso_moved_' + k, '1'); localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){}
      },
      removeItem: function(k){
        try{ localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){}
        if(onDomain && shared(k)) cdel(k);
      }
    };
  };
})();

window.supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { storage: window.itqanSSOStorage(__authStorage, __rememberOn), persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' }
});

// مهلة الخمول (دقائق): الأدمن أقصر
const IDLE_MINUTES = { admin: 20, client: 45, provider: 30 };
window.__me = null;

async function getCurrentProfile(){
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) return null;
  window.__isGuest = !!user.is_anonymous; // حساب ضيف (دخول بالاسم والجوال فقط)
  let { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if(!data){
    // حساب بلا ملف شخصي: تُنشأ بياناته الآمنة (الدور client دائماً) ثم نعيد المحاولة
    await supabase.rpc('ensure_my_profile', {
      p_full_name: user.user_metadata?.full_name || '', p_phone: user.user_metadata?.contact_phone || '',
      p_lang: user.user_metadata?.preferred_language || 'ar'
    });
    ({ data } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle());
  }
  window.__me = data || null;
  return window.__me;
}

// المصادقة الثنائية للأدمن (TOTP): تُفرض على واجهة الأدمن، وقاعدة البيانات تفرضها عند تفعيل الخيار (انظر 05_enforce_admin_mfa.sql)
async function adminMfaOk(){
  try{
    const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    return data && data.currentLevel === 'aal2';
  }catch(e){ return false; }
}

// صفحات معفاة من بوابة "الدولة ونوع التأسيس" — يجب أن يصلها العميل دائماً
// حتى لو لم يُكمل اختيار الدولة/المسار بعد (صفحات البوابة نفسها، وبياناتي لتغيير الاختيار لاحقاً).
const COUNTRY_GATE_EXEMPT = ['/client/portal.html', '/client/country-select.html', '/client/path-select.html', '/client/coming-soon.html', '/client/profile.html', '/client/messages.html'];

async function requireRole(allowedRoles){
  const profile = await getCurrentProfile();
  const next = encodeURIComponent(location.pathname + location.search);
  if(!profile){ window.location.replace('/auth/login.html?next=' + next); return null; }
  if(!allowedRoles.includes(profile.role)){
    // الدور غير مسموح لهذه الصفحة → إلى لوحته الصحيحة
    window.location.replace(homeForRole(profile.role)); return null;
  }
  if(profile.role === 'admin' && !(await adminMfaOk())){
    window.location.replace('/auth/mfa.html?next=' + next); return null;
  }
  if(profile.role === 'client'){
    const passed = await enforceCountryGate(profile);
    if(!passed) return null;
  }
  if(profile.role === 'client' && window.__isGuest) showGuestBanner();
  if(profile.role === 'client'){ addPortalLink(); addBottomNav(); }
  else addRoleBottomNav(profile.role);
  enableTableCards();
  // الأدمن: خروج تلقائي دائماً. العميل: خروج عند الخمول فقط إن لم يفعّل "تذكّرني".
  if(profile.role === 'admin' || !__rememberOn()) startIdleTimer(profile.role);
  return profile;
}

// بوابة إجبارية بعد الدخول: الدولة ثم (إن كانت السعودية) نوع التأسيس. غير نهائية — يمكن تغييرها لاحقاً من "بياناتي".
window.__clientMeta = null;
async function enforceCountryGate(profile){
  const { data: clientRow } = await supabase.from('clients').select('country, incorporation_path, assessment_completed_at').eq('id', profile.id).maybeSingle();
  window.__clientMeta = clientRow || {};
  const path = pagePath();
  const exempt = COUNTRY_GATE_EXEMPT.some(p => path.endsWith(p));
  if(exempt){ adaptSidebarForPath(window.__clientMeta.incorporation_path); return true; }
  if(!window.__clientMeta.country){ window.location.replace('/client/country-select.html'); return false; }
  if(window.__clientMeta.country === 'SA' && !window.__clientMeta.incorporation_path){ window.location.replace('/client/path-select.html'); return false; }
  if(window.__clientMeta.country !== 'SA'){ window.location.replace('/client/coming-soon.html'); return false; }
  adaptSidebarForPath(window.__clientMeta.incorporation_path);
  return true;
}

// يبدّل رابط "بوصلة الجاهزية" بالقائمة الجانبية إلى صفحة تقييم الوضع السعودي عند الحاجة، دون لمس كل صفحة يدوياً
function adaptSidebarForPath(path){
  if(path !== 'saudi_national') return;
  document.querySelectorAll('a.side-link').forEach(a => {
    const h = a.getAttribute('href') || '';
    if(!/(^|\/)assessment(\.html)?$/.test(h)) return;
    a.setAttribute('href', h.replace(/assessment(\.html)?$/, 'status-assessment'));
    const icon = a.querySelector('.ic');
    a.innerHTML = '';
    if(icon) a.appendChild(icon);
    a.appendChild(document.createTextNode(' تقييم الوضع'));
  });
}

// ---------- حساب الضيف ----------
// الضيف يستخدم المنصة كاملة، لكن قبول العروض والتوقيع على العقود يتطلب إكمال الحساب (بريد + كلمة مرور)
function showGuestBanner(){
  if(document.getElementById('guestBanner')) return;
  if(pagePath().endsWith('/auth/complete-account.html')) return;
  try{ if(sessionStorage.getItem('guestBannerHidden') === '1') return; }catch(e){}
  const b = document.createElement('div');
  b.id = 'guestBanner'; b.className = 'guest-banner'; b.setAttribute('role', 'status');
  b.innerHTML = '<span class="gb-text"><strong>حساب ضيف</strong> — أضف بريدك وكلمة مرور لحفظ طلباتك والدخول من أي جهاز.</span>' +
    '<a class="btn gold btn-xs" href="/auth/complete-account.html?next=' + encodeURIComponent(location.pathname + location.search) + '">إكمال الحساب</a>' +
    '<button type="button" class="gb-close" aria-label="إخفاء">×</button>';
  b.querySelector('.gb-close').addEventListener('click', () => { b.remove(); try{ sessionStorage.setItem('guestBannerHidden', '1'); }catch(e){} });
  const host = document.querySelector('.app-main-inner') || document.querySelector('main') || document.body;
  host.insertBefore(b, host.firstChild);
}

// ---------- حقل رفع الملفات بزر عربي/إنجليزي بدل الزر الافتراضي للمتصفح ----------
// الحقل الأصلي يبقى كما هو (نفس id والأحداث)، فقط نخفيه ونعرض زراً واضحاً واسم الملف المختار
function enhanceFileInputs(root){
  (root || document).querySelectorAll('input[type="file"]:not([data-fx])').forEach(inp => {
    if(inp.closest('label')) return; // حقول موضوعة أصلاً داخل زر مخصص
    inp.dataset.fx = '1';
    const en = uiLangEn();
    const box = document.createElement('label');
    box.className = 'file-pick';
    const id = inp.id || ('f' + Math.random().toString(36).slice(2, 8));
    inp.id = id; box.htmlFor = id;
    box.innerHTML = `<span class="fp-btn">${en ? 'Choose file' : 'اختر ملفاً'}</span><span class="fp-name">${en ? 'PDF, image or Word — up to 10 MB' : 'PDF أو صورة أو Word — حتى 10 ميجا'}</span>`;
    inp.parentNode.insertBefore(box, inp);
    box.appendChild(inp);
    inp.classList.add('fp-input');
    inp.addEventListener('change', () => {
      const n = inp.files && inp.files[0] ? inp.files[0].name : '';
      box.querySelector('.fp-name').textContent = n || (en ? 'No file chosen' : 'لم يُختر ملف');
      box.classList.toggle('has-file', !!n);
    });
  });
}
(function(){
  const run = () => enhanceFileInputs();
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  let t; new MutationObserver(() => { clearTimeout(t); t = setTimeout(run, 60); }).observe(document.documentElement, { childList: true, subtree: true });
})();

// ---------- زر الرجوع في صفحات العرض والعقد ----------
// يرجع للصفحة السابقة إن أتى العميل منها، وإلا يذهب للصفحة الصحيحة حسب دوره (عميل/أدمن)
// حتى لو فُتح العرض من رابط مباشر أو بعد التوقيع.
(function(){
  function setup(){
    document.querySelectorAll('a.doc-back').forEach(a => {
      if(a.dataset.ready) return; a.dataset.ready = '1';
      a.addEventListener('click', (e) => {
        let sameSite = false;
        try{ sameSite = document.referrer && new URL(document.referrer).origin === location.origin && !/\/auth\//.test(new URL(document.referrer).pathname); }catch(x){}
        if(sameSite && history.length > 1){ e.preventDefault(); history.back(); }
      });
      getCurrentProfile().then(p => { if(p && p.role === 'admin' && a.dataset.adminHref) a.href = a.dataset.adminHref; }).catch(() => {});
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();

// ---------- تنسيق الأرقام والعملة والمدد والتواريخ حسب لغة العميل ----------
// أرقام لاتينية في اللغتين (الأوضح في المبالغ والعقود)، مع فواصل الآلاف
function uiLangEn(){ try{ if(document.documentElement.hasAttribute('data-force-ar')) return false; return localStorage.getItem('itqan_lang') === 'en'; }catch(e){ return false; } }
function fmtNum(n){ const v = Number(n); return isFinite(v) ? v.toLocaleString('en-US', { maximumFractionDigits: 2 }) : String(n ?? '—'); }
function fmtMoney(n){ if(n === null || n === undefined || n === '') return '—'; return uiLangEn() ? 'SAR ' + fmtNum(n) : fmtNum(n) + ' ر.س'; }
function fmtDays(n){
  const v = Number(n); if(!isFinite(v) || v <= 0) return '—';
  if(uiLangEn()) return v + (v === 1 ? ' day' : ' days');
  if(v === 1) return 'يوم واحد'; if(v === 2) return 'يومان'; if(v >= 3 && v <= 10) return v + ' أيام'; return v + ' يوماً';
}
function fmtDate(d){
  if(!d) return '—'; const t = new Date(d); if(isNaN(t)) return '—';
  return t.toLocaleDateString(uiLangEn() ? 'en-GB' : 'ar-SA-u-nu-latn-ca-gregory', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ---------- نافذة حوار موحّدة (بديل alert) ----------
// uiDialog({ title, text, primary: { label, href | onClick }, secondary: { label } })
function uiDialog(o){
  const old = document.getElementById('uiDialog'); if(old) old.remove();
  const w = document.createElement('div');
  w.id = 'uiDialog'; w.className = 'ui-dialog-wrap';
  w.innerHTML = `<div class="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="uiDlgT">
      ${o.icon ? `<div class="ui-dialog-ic">${o.icon}</div>` : ''}
      <h3 id="uiDlgT">${esc(o.title || '')}</h3>
      ${o.text ? `<p>${esc(o.text)}</p>` : ''}
      <div class="ui-dialog-actions">
        ${o.primary ? (o.primary.href ? `<a class="btn gold" href="${esc(o.primary.href)}">${esc(o.primary.label)}</a>` : `<button type="button" class="btn gold" data-act="p">${esc(o.primary.label)}</button>`) : ''}
        <button type="button" class="btn ghost" data-act="c">${esc((o.secondary && o.secondary.label) || 'إغلاق')}</button>
      </div></div>`;
  const close = () => w.remove();
  w.addEventListener('click', (e) => { if(e.target === w || e.target.dataset.act === 'c') close(); if(e.target.dataset.act === 'p'){ close(); o.primary.onClick && o.primary.onClick(); } });
  document.addEventListener('keydown', function k(e){ if(e.key === 'Escape'){ close(); document.removeEventListener('keydown', k); } });
  document.body.appendChild(w);
  const btn = w.querySelector('.btn.gold, .btn'); if(btn) btn.focus();
}

async function requireFullAccount(){
  if(window.__isGuest === undefined) await getCurrentProfile();
  if(!window.__isGuest) return true;
  uiDialog({
    icon: '✍️',
    title: 'خطوة واحدة قبل التوقيع',
    text: 'التوقيع على العرض يحتاج حساباً موثّقاً ببريدك الإلكتروني. أضف بريدك وكلمة مرور (أقل من دقيقة) — طلبك وكل بياناتك تبقى كما هي، وتعود لهذه الصفحة مباشرة.',
    primary: { label: 'إكمال الحساب والمتابعة', href: '/auth/complete-account.html?next=' + encodeURIComponent(location.pathname + location.search) },
    secondary: { label: 'لاحقاً' }
  });
  return false;
}

// ---------- قائمة سفلية على الجوال (للعميل) ----------
// رابط «بوابة إتقان» أعلى القائمة الجانبية في كل صفحات العميل
function addPortalLink(){
  const nav = document.querySelector('.sidebar nav');
  if(!nav || nav.querySelector('[data-portal]') || pagePath().endsWith('/portal.html')) return;
  const a = document.createElement('a');
  a.href = '/client/portal.html'; a.className = 'side-link'; a.setAttribute('data-portal', '1');
  a.innerHTML = '<span class="ic">⬅️</span> بوابة إتقان';
  nav.prepend(a);
}

function addBottomNav(){
  if(document.getElementById('bottomNav') || !document.querySelector('.sidebar')) return;
  const here = pagePath().split('/').pop();
  const items = [
    { href: 'portal.html', ic: '🏠', t: 'البوابة', match: ['portal.html'] },
    { href: 'dashboard.html', ic: '🏢', t: 'التأسيس', match: ['dashboard.html', 'journey.html', 'requests.html', 'offers.html', 'request-offers.html', 'post-incorp.html'] },
    { href: 'messages.html', ic: '💬', t: 'الرسائل', match: ['messages.html'] },
    { href: 'files.html', ic: '📁', t: 'ملفاتي', match: ['files.html'] }
  ];
  const nav = document.createElement('nav');
  nav.id = 'bottomNav'; nav.className = 'bottom-nav'; nav.setAttribute('aria-label', 'التنقل');
  nav.innerHTML = items.map(i => `<a href="/client/${i.href}" class="${i.match.includes(here) ? 'active' : ''}"><span class="bn-ic">${i.ic}</span><span>${i.t}</span></a>`).join('') +
    '<button type="button" id="bnMore"><span class="bn-ic">☰</span><span>المزيد</span></button>';
  document.body.appendChild(nav);
  document.body.classList.add('has-bottom-nav');
  const close = () => document.body.classList.remove('sheet-open');
  document.getElementById('bnMore').addEventListener('click', () => document.body.classList.toggle('sheet-open'));
  const shade = document.createElement('div'); shade.className = 'sheet-shade'; shade.addEventListener('click', close);
  document.body.appendChild(shade);
}

// شريط سفلي للإدارة والمكاتب الشريكة على الجوال: أهم 4 صفحات من القائمة + «المزيد» يفتح بقية القائمة وتسجيل الخروج
function addRoleBottomNav(role){
  if(document.getElementById('bottomNav') || !document.querySelector('.sidebar')) return;
  const links = [...document.querySelectorAll('.sidebar a.side-link')];
  if(links.length < 2) return;
  const pref = role === 'admin' ? ['dashboard.html', 'tasks.html', 'requests.html', 'clients.html'] : ['dashboard.html'];
  const file = a => (a.getAttribute('href') || '').split('?')[0].split('/').pop();
  let pick = pref.map(f => links.find(a => file(a) === f)).filter(Boolean);
  for(const a of links){ if(pick.length >= 4) break; if(!pick.includes(a)) pick.push(a); }
  pick = pick.slice(0, 4);
  const short = t => { t = t.trim().replace(/\s+/g, ' '); const m = { 'نظرة عامة':'الرئيسية', 'مهام اليوم':'مهامي', 'العملاء وتصنيفاتها':'العملاء', 'طلبات العروض':'الطلبات', 'خدمات ما بعد التأسيس':'ما بعد التأسيس' }; return m[t] || (t.length > 12 ? t.split(' ').slice(0, 2).join(' ') : t); };
  const nav = document.createElement('nav');
  nav.id = 'bottomNav'; nav.className = 'bottom-nav'; nav.setAttribute('aria-label', 'التنقل');
  nav.innerHTML = pick.map(a => { const ic = a.querySelector('.ic'); const txt = [...a.childNodes].filter(n => !(n.classList && n.classList.contains('ic'))).map(n => n.textContent).join(''); return `<a href="${a.getAttribute('href')}" class="${a.classList.contains('active') ? 'active' : ''}"><span class="bn-ic">${ic ? ic.innerHTML : '•'}</span><span>${esc(short(txt))}</span></a>`; }).join('') +
    '<button type="button" id="bnMore"><span class="bn-ic">☰</span><span>المزيد</span></button>';
  document.body.appendChild(nav);
  document.body.classList.add('has-bottom-nav');
  const close = () => document.body.classList.remove('sheet-open');
  document.getElementById('bnMore').addEventListener('click', () => document.body.classList.toggle('sheet-open'));
  const shade = document.createElement('div'); shade.className = 'sheet-shade'; shade.addEventListener('click', close);
  document.body.appendChild(shade);
}

// ---------- الجداول تصبح بطاقات على الجوال ----------
// يكتب عنوان كل عمود بجانب قيمته، فيُقرأ الجدول كبطاقة على الشاشة الصغيرة
function labelTable(t){
  const heads = [...t.querySelectorAll('thead th')].map(th => th.textContent.trim());
  if(!heads.length) return;
  t.classList.add('cardify');
  t.querySelectorAll('tbody tr').forEach(tr => {
    [...tr.children].forEach((td, i) => { if(!td.hasAttribute('colspan') && heads[i] && td.dataset.label !== heads[i]) td.dataset.label = heads[i]; });
  });
}
function enableTableCards(){
  const run = () => document.querySelectorAll('.app-main table').forEach(labelTable);
  run();
  let pending = false;
  new MutationObserver(() => { if(pending) return; pending = true; requestAnimationFrame(() => { pending = false; run(); }); })
    .observe(document.body, { childList: true, subtree: true });
}

function homeForRole(role){
  if(role === 'admin') return '/admin/dashboard.html';
  if(role === 'provider') return '/provider/dashboard.html';
  return '/client/portal.html';
}

async function signOut(){
  if(window.__isGuest && !confirm('أنت تستخدم حساب ضيف — عند تسجيل الخروج لن تستطيع العودة لبياناتك إلا بعد إكمال حسابك. هل تريد الخروج فعلاً؟')) return;
  try{ await supabase.auth.signOut(); }catch(e){}
  try{ sessionStorage.clear(); }catch(e){}
  window.location.replace('/auth/login.html');
}

// ---------- الخروج التلقائي عند الخمول ----------
let __idleTimer = null;
function startIdleTimer(role){
  const ms = (IDLE_MINUTES[role] || 30) * 60 * 1000;
  const reset = () => { clearTimeout(__idleTimer); __idleTimer = setTimeout(async () => { await signOut(); }, ms); };
  ['click','keydown','mousemove','touchstart','scroll'].forEach(ev => window.addEventListener(ev, reset, { passive: true }));
  reset();
}

// ============================================================
// الإشعارات — الإنشاء عبر دوال خادم فقط (لا إدراج مباشر من المتصفح)
// ============================================================
async function createNotification(recipientId, title, body, link){
  const me = window.__me || await getCurrentProfile();
  if(!me) return;
  if(me.role === 'admin' && recipientId){
    await supabase.rpc('notify_user', { p_recipient: recipientId, p_title: title, p_body: body || null, p_link: link || null });
  } else {
    await supabase.rpc('notify_admins', { p_title: title, p_body: body || null, p_link: link || null });
  }
}
async function notifyAdmins(title, body, link){
  await supabase.rpc('notify_admins', { p_title: title, p_body: body || null, p_link: link || null });
}

async function initNotificationBell(profileId){
  const container = document.getElementById('notifBellContainer');
  if(container){
    container.innerHTML = `
    <div style="position:relative;">
      <button id="notifBellBtn" aria-label="الإشعارات" style="background:none;border:none;cursor:pointer;font-size:19px;position:relative;padding:6px;" onclick="toggleNotifPanel()">
        🔔<span id="notifBadge" style="display:none;position:absolute;top:0;left:0;background:var(--danger);color:#fff;font-size:10px;font-weight:700;border-radius:999px;padding:1px 5px;line-height:1.4;"></span>
      </button>
      <div id="notifPanel" style="display:none;position:absolute;left:0;top:38px;width:300px;max-height:360px;overflow-y:auto;background:var(--white);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);z-index:200;">
        <button type="button" onclick="document.getElementById('notifPanel').style.display='none';initPush(window.__pushProfile,{force:true})" style="display:block;width:100%;text-align:start;border:0;border-bottom:1px solid var(--line);background:#F0FDF4;padding:10px 12px;font:inherit;font-weight:700;cursor:pointer;color:#166534;">📲 تنبيهات الجوال</button>
        <div id="notifList" style="padding:8px;"></div>
      </div>
    </div>`;
  }
  await refreshNotifBadge(profileId);
  subscribeNotifications(profileId);
  initPush(profileId);
}

// ---------- تنبيهات الجوال (تصل حتى لو المنصة مغلقة) ----------
const __isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent), __standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const __en = () => (document.documentElement.lang || '').startsWith('en');
function __b64(k){ const p='='.repeat((4-k.length%4)%4), b=atob((k+p).replace(/-/g,'+').replace(/_/g,'/')); return Uint8Array.from([...b].map(c=>c.charCodeAt(0))); }
async function __pushSave(profileId){
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if(!sub){
    const { data } = await supabase.functions.invoke('mubtada-push', { body: { action: 'key' } });
    if(!data?.key) throw new Error('key');
    sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: __b64(data.key) });
  }
  const j = sub.toJSON();
  await supabase.from('mubtada_push').upsert({ profile_id: profileId, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, ua: navigator.userAgent.slice(0,200) }, { onConflict: 'endpoint' });
}
async function initPush(profileId, opts = {}){
  window.__pushProfile = profileId;
  if(document.getElementById('pushCard')) return;
  const ios = __isIOS && !__standalone, en = __en();
  const ok = 'serviceWorker' in navigator && 'Notification' in window && 'PushManager' in window;
  if(!ok && !ios) return;
  if(ok && Notification.permission === 'granted'){ __pushSave(profileId).catch(()=>{}); if(!opts.force) return; }
  if(ok && Notification.permission === 'denied' && !opts.force) return;
  if(!opts.force){ try{ if(Date.now() - Number(localStorage.getItem('mb_push_later')||0) < 3*864e5) return; }catch{} }
  if(ok && Notification.permission === 'denied'){ const d = document.createElement('div'); d.id='pushCard'; d.className='push-card'; d.innerHTML = `<b>🔕 ${en?'Alerts are blocked':'التنبيهات محظورة على هذا الجهاز'}</b><p>${en?'Allow notifications for this site in your browser or phone settings, then try again.':'اسمح بالإشعارات لهذا الموقع من إعدادات المتصفح أو الجوال ثم حاول مجدداً.'}</p><div class="push-act"><button type="button" class="pl">${en?'OK':'حسناً'}</button></div>`; document.body.appendChild(d); d.querySelector('.pl').onclick=()=>d.remove(); return; }
  const c = document.createElement('div'); c.id = 'pushCard'; c.className = 'push-card'; c.setAttribute('role','dialog');
  c.innerHTML = ios
    ? `<b>🔔 ${en?'Get alerts on your iPhone':'فعّل التنبيهات على الآيفون'}</b><p>${en?'Tap Share <span aria-hidden="true">⬆️</span> then “Add to Home Screen”, open the app from your home screen, and enable alerts there.':'اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية»، وافتح مبتدأ من الشاشة الرئيسية وفعّل التنبيهات من هناك.'}</p><div class="push-act"><button type="button" class="pl">${en?'Got it':'فهمت'}</button></div>`
    : `<b>🔔 ${en?'Turn on phone alerts':'فعّل تنبيهات الجوال'}</b><p>${en?'Know instantly when your request moves, an offer arrives or the team messages you — even when the platform is closed.':'اعرف فوراً عند تحديث طلبك أو وصول عرض أو رسالة من الفريق، حتى والمنصة مغلقة.'}</p><div class="push-act"><button type="button" class="pe">${en?'Enable':'تفعيل'}</button><button type="button" class="pl">${en?'Later':'لاحقاً'}</button></div>`;
  document.body.appendChild(c);
  c.querySelector('.pl').onclick = () => { try{ localStorage.setItem('mb_push_later', Date.now()); }catch{} c.remove(); };
  const pe = c.querySelector('.pe'); if(pe) pe.onclick = async () => {
    pe.disabled = true;
    try{
      const perm = await Notification.requestPermission();
      if(perm !== 'granted'){ c.remove(); return; }
      await __pushSave(profileId);
      await supabase.functions.invoke('mubtada-push', { body: { action: 'test' } });
      c.innerHTML = `<b>✅ ${en?'Alerts are on':'تم تفعيل التنبيهات'}</b><p>${en?'A test alert was sent to this device.':'أرسلنا إشعاراً تجريبياً لهذا الجهاز.'}</p>`; setTimeout(()=>c.remove(), 4000);
    }catch(e){ pe.disabled = false; c.querySelector('p').textContent = (en?'Could not enable alerts on this device: ':'تعذّر التفعيل على هذا الجهاز: ') + (e && (e.message || e.name) || ''); try{ supabase.rpc('notify_admins',{p_title:'فشل تفعيل تنبيهات الجوال', p_body:String(e && (e.message||e.name)).slice(0,200)+' | '+navigator.userAgent.slice(0,120), p_link:null}); }catch{} }
  };
}

// ---------- الإشعارات الفورية (Supabase Realtime) ----------
// تصل الإشعارات الجديدة لحظياً بدون تحديث الصفحة. يتطلب تفعيل Realtime على جدول notifications.
// احتياطاً: فحص دوري كل دقيقة لو كان Realtime غير مفعّل أو انقطع الاتصال.
let __notifChannel = null, __notifPoll = null, __lastNotifCount = null;
function subscribeNotifications(profileId){
  if(__notifChannel) return;
  try{
    __notifChannel = supabase.channel('notif-' + profileId)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: 'recipient_id=eq.' + profileId },
        (payload) => onNewNotification(profileId, payload.new))
      .subscribe();
  }catch(e){ __notifChannel = null; }
  clearInterval(__notifPoll);
  __notifPoll = setInterval(() => { if(document.visibilityState === 'visible') refreshNotifBadge(profileId, true); }, 60000);
  document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible') refreshNotifBadge(profileId, true); });
}

async function onNewNotification(profileId, n){
  __lastNotifCount = null;
  await refreshNotifBadge(profileId);
  const panel = document.getElementById('notifPanel');
  if(panel && panel.style.display !== 'none') loadNotifList();
  if(n) showNotifToast(n);
}

function showNotifToast(n){
  let wrap = document.getElementById('notifToastWrap');
  if(!wrap){
    wrap = document.createElement('div');
    wrap.id = 'notifToastWrap';
    wrap.className = 'notif-toast-wrap';
    document.body.appendChild(wrap);
  }
  const el = document.createElement('div');
  el.className = 'notif-toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `<p class="notif-toast-title">🔔 ${esc(n.title)}</p>${n.body ? `<p class="notif-toast-body">${esc(n.body)}</p>` : ''}`;
  el.addEventListener('click', () => { el.remove(); handleNotifClick(n.id, n.link); });
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 7000);
}

async function refreshNotifBadge(profileId, fromPoll){
  const { data } = await supabase.from('notifications').select('id').eq('recipient_id', profileId).eq('is_read', false);
  const badge = document.getElementById('notifBadge');
  if(!badge) return;
  const count = data ? data.length : 0;
  // الفحص الدوري: لو زاد العدد (Realtime غير مفعّل) نحدّث القائمة المفتوحة
  if(fromPoll && __lastNotifCount !== null && count > __lastNotifCount){
    const panel = document.getElementById('notifPanel');
    if(panel && panel.style.display !== 'none') loadNotifList();
  }
  __lastNotifCount = count;
  if(count > 0){ badge.style.display = 'block'; badge.textContent = count > 9 ? '9+' : String(count); }
  else { badge.style.display = 'none'; }
}

async function toggleNotifPanel(){
  const panel = document.getElementById('notifPanel');
  const isHidden = panel.style.display === 'none';
  panel.style.display = isHidden ? 'block' : 'none';
  if(isHidden) await loadNotifList();
}

async function loadNotifList(){
  const profile = window.__me || await getCurrentProfile();
  if(!profile) return;
  const { data } = await supabase.from('notifications').select('*').eq('recipient_id', profile.id).order('created_at', {ascending:false}).limit(20);
  const list = document.getElementById('notifList');
  if(!data || !data.length){ list.innerHTML = '<p style="font-size:12.5px;color:var(--ink-soft);padding:12px;text-align:center;">لا توجد إشعارات.</p>'; return; }
  list.innerHTML = data.map(n => `
    <div class="notif-item" data-id="${esc(n.id)}" data-link="${esc(n.link || '')}" style="padding:10px 12px;border-radius:8px;cursor:pointer;background:${n.is_read ? 'transparent' : 'var(--green-tint)'};margin-bottom:4px;">
      <p style="font-size:12.5px;font-weight:700;color:var(--ink);margin-bottom:2px;">${esc(n.title)}</p>
      ${n.body ? `<p style="font-size:11.5px;color:var(--ink-soft);">${esc(n.body)}</p>` : ''}
      <p style="font-size:10.5px;color:var(--ink-faint);margin-top:4px;">${esc(new Date(n.created_at).toLocaleString('ar-SA'))}</p>
    </div>`).join('');
  list.querySelectorAll('.notif-item').forEach(el => el.addEventListener('click', () => handleNotifClick(el.dataset.id, el.dataset.link)));
}

async function handleNotifClick(id, link){
  await supabase.from('notifications').update({ is_read: true }).eq('id', id);
  const profile = window.__me || await getCurrentProfile();
  if(profile) await refreshNotifBadge(profile.id);
  const clean = safeInternalPath(link || '');
  if(clean){ window.location.href = '/' + clean.replace(/^(\.\.\/|\.\/|\/)+/, ''); }
}

// تفعيل PWA
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('/sw.js').catch(()=>{});
}

// دعوة تثبيت التطبيق على الجوال (للعملاء داخل حساباتهم فقط)
(function(){
  var deferred=null, KEY='itq_install_dismissed';
  var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  var ua=navigator.userAgent||'', ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var iosSafari=ios&&/safari/i.test(ua)&&!/crios|fxios|edgios|opios|gsa\//i.test(ua);
  var mobile=ios||/android/i.test(ua);
  var en=(document.documentElement.lang||'').toLowerCase().indexOf('en')===0;
  var T=en?{t:'Install Itqan on your phone',s:'Follow your company setup with one tap, and get notified at every step.',b:'Install',l:'Later',iosT:'Add Itqan to your Home Screen',ios:['Tap the <b>Share</b> button (the square with an arrow) at the bottom of Safari.','Scroll and choose <b>Add to Home Screen</b>.','Tap <b>Add</b>. The Itqan icon appears on your phone.'],iosOther:'To install on iPhone, open this page in <b>Safari</b>, then tap Share → Add to Home Screen.',ok:'Got it'}
    :{t:'ثبّت إتقان على جوالك',s:'تابع طلب تأسيس شركتك بضغطة واحدة، وتصلك إشعارات بكل خطوة.',b:'تثبيت',l:'لاحقاً',iosT:'أضف إتقان إلى الشاشة الرئيسية',ios:['اضغط زر <b>المشاركة</b> (المربع الذي فيه سهم للأعلى) أسفل متصفح سفاري.','انزل واختر <b>«إضافة إلى الشاشة الرئيسية»</b>.','اضغط <b>«إضافة»</b>، فتظهر أيقونة إتقان على جوالك.'],iosOther:'للتثبيت على الآيفون افتح هذه الصفحة من متصفح <b>سفاري</b>، ثم اضغط مشاركة ← إضافة إلى الشاشة الرئيسية.',ok:'تمام'};
  function dismissed(){try{var v=+localStorage.getItem(KEY)||0;return Date.now()-v<14*864e5}catch(e){return false}}
  function dismiss(){try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}}
  function css(){if(document.getElementById('itqInstCss'))return;var st=document.createElement('style');st.id='itqInstCss';st.textContent=
   '#itqInst{position:fixed;inset-inline:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9999;background:#fff;border:1px solid #E4E9E5;border-radius:18px;box-shadow:0 14px 40px rgba(30,77,56,.22);padding:14px;display:flex;gap:12px;align-items:center;font-family:inherit;max-width:520px;margin-inline:auto;animation:itqUp .35s ease}'+
   '@keyframes itqUp{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){#itqInst{animation:none}}'+
   '#itqInst img{width:46px;height:46px;border-radius:12px;flex:none}#itqInst .tx{flex:1;min-width:0}#itqInst b.h{display:block;font-size:15px;color:#1E4D38}#itqInst small{display:block;font-size:12.5px;color:#5E6D64;line-height:1.5;margin-top:2px}'+
   '#itqInst .ac{display:flex;flex-direction:column;gap:6px}#itqInst button{font:inherit;cursor:pointer;border-radius:10px;padding:8px 14px;font-size:13.5px;font-weight:700;border:0}#itqInst .p{background:#2E7D5B;color:#fff}#itqInst .g{background:transparent;color:#5E6D64;font-weight:500;padding:4px}'+
   '#itqSheet{position:fixed;inset:0;z-index:10000;background:rgba(20,40,30,.45);display:flex;align-items:flex-end;justify-content:center}#itqSheet .bx{background:#fff;border-radius:22px 22px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));width:100%;max-width:520px}'+
   '#itqSheet h3{margin:0 0 14px;font-size:18px;color:#1E4D38}#itqSheet ol{margin:0;padding-inline-start:22px;display:grid;gap:12px;font-size:15px;color:#2B3A32;line-height:1.6}#itqSheet p{font-size:15px;line-height:1.7;margin:0;color:#2B3A32}#itqSheet button{margin-top:18px;width:100%;background:#2E7D5B;color:#fff;border:0;border-radius:12px;padding:12px;font:inherit;font-weight:700;font-size:15px;cursor:pointer}';
   document.head.appendChild(st)}
  function sheet(html){css();var d=document.createElement('div');d.id='itqSheet';d.innerHTML='<div class="bx" role="dialog" aria-modal="true">'+html+'<button type="button">'+T.ok+'</button></div>';document.body.appendChild(d);
   d.addEventListener('click',function(e){if(e.target===d||e.target.tagName==='BUTTON')d.remove()})}
  function iosHelp(){sheet(iosSafari?'<h3>'+T.iosT+'</h3><ol>'+T.ios.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>':'<h3>'+T.iosT+'</h3><p>'+T.iosOther+'</p>')}
  function banner(){if(document.getElementById('itqInst'))return;css();var d=document.createElement('div');d.id='itqInst';
   d.innerHTML='<img src="/assets/icons/icon-192.png" alt=""><div class="tx"><b class="h">'+T.t+'</b><small>'+T.s+'</small></div><div class="ac"><button type="button" class="p">'+T.b+'</button><button type="button" class="g">'+T.l+'</button></div>';
   document.body.appendChild(d);
   d.querySelector('.g').onclick=function(){dismiss();d.remove()};
   d.querySelector('.p').onclick=async function(){if(deferred){deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;d.remove();dismiss()}else if(ios){d.remove();iosHelp()}else{d.remove();sheet('<h3>'+T.t+'</h3><p>'+(en?'Open your browser menu (⋮) and choose <b>Install app</b> or <b>Add to Home screen</b>.':'افتح قائمة المتصفح (⋮) واختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.')+'</p>')}};
  }
  window.itqInstallHelp=function(){if(deferred){deferred.prompt();deferred=null}else if(ios)iosHelp();else sheet('<h3>'+T.t+'</h3><p>'+(en?'Open your browser menu (⋮) and choose <b>Install app</b>.':'افتح قائمة المتصفح (⋮) واختر <b>«تثبيت التطبيق»</b>.')+'</p>')};
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e});
  window.addEventListener('appinstalled',function(){dismiss();var d=document.getElementById('itqInst');if(d)d.remove()});
  var inApp=/^\/(client|provider)\//.test(location.pathname);
  if(standalone||!mobile||!inApp||dismissed())return;
  setTimeout(function(){if(document.body)banner()},2500);
})();

// تنظيف حقول البريد من الرموز الخفية (تأتي عند النسخ من واتساب أو الجوال) والمسافات
(function(){var bad=/[\s­؜​-‏‪-‮⁠-⁩﻿]/g;
function clean(el){if(el&&el.type==='email'&&bad.test(el.value)){var v=el.value.replace(bad,'');el.value=v;}bad.lastIndex=0;}
document.addEventListener('input',function(e){clean(e.target)},true);
document.addEventListener('paste',function(e){var t=e.target;if(t&&t.type==='email')setTimeout(function(){clean(t)},0)},true);
document.addEventListener('submit',function(e){e.target.querySelectorAll&&e.target.querySelectorAll('input[type=email]').forEach(clean)},true);
})();

// ---------- التحديث التلقائي: عند وجود نسخة جديدة من المنصة تُحدَّث الصفحة تلقائياً دون إغلاق التطبيق ----------
(function(){
  const mine = () => [...document.querySelectorAll('script[src*="?v="],link[href*="?v="]')].map(e => (e.getAttribute('src') || e.getAttribute('href')).split('/').pop()).sort().join('|');
  const loaded = mine();
  let busy = false, last = 0;
  const typing = () => { const a = document.activeElement; return a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.value) || a.isContentEditable); };
  async function check(auto){
    if(busy || Date.now() - last < 60000 || !loaded) return; busy = true; last = Date.now();
    try{
      const get = u => fetch(u + '?__v=' + Date.now(), { cache: 'no-store', credentials: 'same-origin' });
      let r = await get(location.pathname);
      if(!r.ok && !/\.html$/.test(location.pathname)) r = await get(location.pathname.replace(/\/$/, '/index') + '.html');
      if(!r.ok) return;
      const html = await r.text();
      const d = new DOMParser().parseFromString(html, 'text/html');
      const fresh = [...d.querySelectorAll('script[src*="?v="],link[href*="?v="]')].map(e => (e.getAttribute('src') || e.getAttribute('href')).split('/').pop()).sort().join('|');
      if(fresh && fresh !== loaded){
        if(auto && !typing()) location.reload();
        else { const t = document.createElement('div'); t.className = 'notif-toast-wrap'; if(document.getElementById('updToast')) return; t.id = 'updToast'; t.innerHTML = '<div class="notif-toast"><p class="notif-toast-title">🔄 تحديث جديد جاهز</p><p class="notif-toast-body">اضغط هنا لتحديث الصفحة — احفظ ما تكتبه أولاً</p></div>'; t.onclick = () => location.reload(); document.body.appendChild(t); }
      }
    }catch(e){} finally{ busy = false; }
  }
  document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible') check(true); });
  setInterval(() => { if(document.visibilityState === 'visible') check(false); }, 5 * 60000);
})();
