// ============================================================
// نظام الأيقونات الموحّد — مبتدأ من إتقان
// يستبدل كل إيموجي يظهر في واجهة المنصة (القائمة الجانبية، الشريط العلوي،
// عناوين البطاقات، الحالات الفارغة، الأزرار...) بأيقونة SVG خطية موحّدة،
// بما فيها النصوص التي تُضاف لاحقاً بالجافاسكربت.
// الإيموجي غير المعرّف هنا يُحذف حتى لا يظهر شيء غير متّسق.
// لا يمس: حقول الإدخال، ورسائل المستخدمين (عنصر عليه data-no-icons).
// ============================================================
(function(){
  // ---------- روابط نظيفة بدون .html في شريط العنوان ----------
  try{
    const p = location.pathname;
    if(/\.html$/.test(p)){
      const clean = p.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
      history.replaceState(history.state, '', clean + location.search + location.hash);
    }
  }catch(e){}
  function cleanLinks(root){
    if(!root || !root.querySelectorAll) return;
    const list = root.tagName === 'A' ? [root] : root.querySelectorAll('a[href]');
    list.forEach(a => {
      const h = a.getAttribute('href');
      if(!h || /^(https?:|mailto:|tel:|#|javascript:)/i.test(h) && !h.startsWith(location.origin)) return;
      const m = h.match(/^([^?#]*?)(\/index)?\.html([?#].*)?$/);
      if(m) a.setAttribute('href', (m[1] + (m[2] ? '/' : '')) + (m[3] || ''));
    });
  }
  window.__itqanCleanLinks = cleanLinks;
  // أيقونات Lucide (رخصة ISC) — مجموعة احترافية موحّدة
  const P = {
    'home':'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'compass':'<circle cx="12" cy="12" r="10"/> <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
    'building':'<path d="M10 12h4"/> <path d="M10 8h4"/> <path d="M14 21v-3a2 2 0 0 0-4 0v3"/> <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/> <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
    'stage':'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/> <path d="m9 13 2 2 4-4"/>',
    'route':'<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/> <circle cx="18" cy="19" r="3"/> <circle cx="6" cy="5" r="3"/>',
    'wallet':'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    'user':'<circle cx="12" cy="8" r="5"/> <path d="M20 21a8 8 0 0 0-16 0"/>',
    'chat':'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
    'folder':'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    'briefcase':'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/> <rect width="20" height="14" x="2" y="6" rx="2"/>',
    'clipboard':'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/> <path d="M12 11h4"/> <path d="M12 16h4"/> <path d="M8 11h.01"/> <path d="M8 16h.01"/>',
    'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/> <path d="M16 3.128a4 4 0 0 1 0 7.744"/> <path d="M22 21v-2a4 4 0 0 0-3-3.87"/> <circle cx="9" cy="7" r="4"/>',
    'institution':'<path d="M10 18v-7"/> <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/> <path d="M14 18v-7"/> <path d="M18 18v-7"/> <path d="M3 22h18"/> <path d="M6 18v-7"/>',
    'check':'<circle cx="12" cy="12" r="10"/> <path d="m16 9-5.5 5.5L8 12"/>',
    'chart':'<path d="M3 3v16a2 2 0 0 0 2 2h16"/> <path d="M18 17V9"/> <path d="M13 17V5"/> <path d="M8 17v-3"/>',
    'gear':'<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/> <circle cx="12" cy="12" r="3"/>',
    'star':'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/> <path d="M20 2v4"/> <path d="M22 4h-4"/> <circle cx="4" cy="20" r="2"/>',
    'alert':'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/> <path d="M12 9v4"/> <path d="M12 17h.01"/>',
    'printer':'<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/> <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/> <rect x="6" y="14" width="12" height="8" rx="1"/>',
    'pen':'<path d="M13 21h8"/> <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    'mail':'<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/> <rect x="2" y="4" width="20" height="16" rx="2"/>',
    'send':'<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/> <path d="M20.7 3.3 9.34 14.66"/>',
    'globe':'<circle cx="12" cy="12" r="10"/> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/> <path d="M2 12h20"/>',
    'bell':'<path d="M10.268 21a2 2 0 0 0 3.464 0"/> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    'phone':'<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    'clip':'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',
    'save':'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/> <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/> <path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    'card':'<rect width="20" height="14" x="2" y="5" rx="2"/> <line x1="2" x2="22" y1="10" y2="10"/> <path d="M6 14h2"/>',
    'bolt':'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
    'handshake':'<path d="m11 17 2 2a1 1 0 1 0 3-3"/> <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/> <path d="m21 3 1 11h-2"/> <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/> <path d="M3 4h8"/>',
    'search':'<path d="m21 21-4.34-4.34"/> <circle cx="11" cy="11" r="8"/>',
    'box':'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/> <path d="M12 22V12"/> <polyline points="3.29 7 12 12 20.71 7"/> <path d="m7.5 4.27 9 5.15"/>',
    'doc':'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/>',
    'flag':'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
    'grid':'<rect width="7" height="7" x="3" y="3" rx="1"/> <rect width="7" height="7" x="14" y="3" rx="1"/> <rect width="7" height="7" x="14" y="14" rx="1"/> <rect width="7" height="7" x="3" y="14" rx="1"/>',
    'signature':'<path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"/> <path d="M3 21h18"/>',
    'clock':'<circle cx="12" cy="12" r="10"/> <path d="M12 6v6l4 2"/>',
    'layers':'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    'file-sig':'<path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"/> <path d="M14.487 7.858A1 1 0 0 1 14 7V2"/> <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"/> <path d="M8 18h1"/>'
  };
  const MAP = {
    '🏠':'home','🧭':'compass','🏢':'building','🗂':'stage','🛤':'route','💰':'wallet','👤':'user',
    '💬':'chat','📁':'folder','🧑‍💼':'briefcase','📋':'clipboard','👥':'users','🏛':'institution',
    '✅':'check','👍':'check','📊':'chart','⚙':'gear','🎉':'star','⚠':'alert','🖨':'printer',
    '📝':'pen','✍':'pen','📩':'mail','📮':'mail','📤':'send','🌍':'globe','🔔':'bell','📞':'phone',
    '📎':'clip','💾':'save','💳':'card','⚡':'bolt','🤝':'handshake','🔍':'search','📦':'box',
    '📜':'doc','📄':'doc','🚀':'flag','⬅':'grid','➡':'grid'
  };
  const DOTS = {'🟢':'#2E7D5B','🟡':'#C9A227','🔵':'#2F6FB3'};
  const FLAGS = {'🇸🇦':'SA','🇦🇪':'AE','🇧🇭':'BH','🇶🇦':'QA','🇪🇬':'EG'};

  // يلتقط: الأعلام، الإيموجي المركّب، والإيموجي المفرد مع محدّد الشكل
  const RE = /([\u{1F1E6}-\u{1F1FF}]{2})|((?:\p{Extended_Pictographic})(?:️)?(?:‍\p{Extended_Pictographic}(?:️)?)*)/gu;
  const KEEP = new Set(['✓','✔','✕','☰','©','®','™','↔','↩','↪']);

  function svg(name){
    return '<svg class="ii-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + '</svg>';
  }
  function htmlFor(token){
    if(FLAGS[token]) return '<span class="ii-flag">' + FLAGS[token] + '</span>';
    const bare = token.replace(/️/g,'');
    if(DOTS[bare]) return '<span class="ii-dot" style="background:' + DOTS[bare] + '"></span>';
    const name = MAP[bare] || MAP[token];
    return name ? '<span class="ii">' + svg(name) + '</span>' : '';
  }

  const SKIP_TAGS = {SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1,TITLE:1,svg:1,SVG:1,CODE:1,PRE:1};
  function skip(el){
    for(let n = el; n && n !== document.body; n = n.parentNode){
      if(n.nodeType === 1 && (SKIP_TAGS[n.tagName] || n.hasAttribute('data-no-icons') || n.isContentEditable || n.classList.contains('ii') || n.classList.contains('msg-bubble') || n.classList.contains('chat-msg') || n.classList.contains('msg-thread') || n.classList.contains('chat-msgs'))) return true;
    }
    return false;
  }
  function processText(node){
    const t = node.nodeValue;
    if(!t || !RE.test(t)) { RE.lastIndex = 0; return; }
    RE.lastIndex = 0;
    const parent = node.parentNode;
    if(!parent || skip(parent)) return;
    let html = '', last = 0, changed = false, m;
    const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    while((m = RE.exec(t))){
      const tok = m[0];
      if(KEEP.has(tok.replace(/️/g,''))) continue;
      html += esc(t.slice(last, m.index)) + htmlFor(tok);
      last = m.index + tok.length; changed = true;
    }
    if(!changed) return;
    html += esc(t.slice(last));
    // نزيل المسافة الزائدة إن صار النص يبدأ بفراغ بعد حذف إيموجي
    const tmp = document.createElement('span');
    tmp.innerHTML = html;
    const frag = document.createDocumentFragment();
    while(tmp.firstChild) frag.appendChild(tmp.firstChild);
    parent.replaceChild(frag, node);
  }
  function walk(root){
    if(!root) return;
    if(root.nodeType === 1) cleanLinks(root);
    if(root.nodeType === 3){ processText(root); return; }
    if(root.nodeType !== 1 || skip(root)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const list = []; let n;
    while((n = w.nextNode())) list.push(n);
    list.forEach(processText);
    // سمات تظهر للمستخدم (العناوين والتلميحات)
    root.querySelectorAll && root.querySelectorAll('[placeholder],[title]').forEach(el => {
      ['placeholder','title'].forEach(a => {
        const v = el.getAttribute(a);
        if(v && RE.test(v)){ RE.lastIndex = 0; el.setAttribute(a, v.replace(RE, tok => KEEP.has(tok) ? tok : '').replace(/\s{2,}/g,' ').trim()); }
        RE.lastIndex = 0;
      });
    });
  }

  function start(){
    walk(document.body);
    let queued = [];
    let timer = null;
    new MutationObserver(muts => {
      muts.forEach(m => {
        if(m.type === 'characterData') queued.push(m.target);
        m.addedNodes && m.addedNodes.forEach(n => queued.push(n));
      });
      if(timer) return;
      timer = requestAnimationFrame(() => {
        const q = queued; queued = []; timer = null;
        q.forEach(n => { if(n.isConnected) walk(n); });
      });
    }).observe(document.body, { childList:true, subtree:true, characterData:true });
  }
  window.itqanIcon = name => P[name] ? svg(name) : '';
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
