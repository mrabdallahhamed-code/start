// ============================================================
// نظام الأيقونات الموحّد — مبتدأ من إتقان
// يستبدل كل إيموجي يظهر في واجهة المنصة (القائمة الجانبية، الشريط العلوي،
// عناوين البطاقات، الحالات الفارغة، الأزرار...) بأيقونة SVG خطية موحّدة،
// بما فيها النصوص التي تُضاف لاحقاً بالجافاسكربت.
// الإيموجي غير المعرّف هنا يُحذف حتى لا يظهر شيء غير متّسق.
// لا يمس: حقول الإدخال، ورسائل المستخدمين (عنصر عليه data-no-icons).
// ============================================================
(function(){
  const P = {
    home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m14.8 9.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/>',
    building:'<path d="M4 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16"/><path d="M13 10h6a1 1 0 0 1 1 1v10"/><path d="M8 8h1M8 11h1M8 14h1M8 17h1M16 14h1M16 17h1"/><path d="M2 21h20"/>',
    stage:'<path d="M3 7a1 1 0 0 1 1-1h4.5l1.8 2H20a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z"/><path d="M8 13.5h8"/>',
    route:'<circle cx="6" cy="6" r="2.3"/><circle cx="18" cy="18" r="2.3"/><path d="M8.3 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0-2 5.2"/>',
    wallet:'<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h13A1.5 1.5 0 0 1 19 7.5V9H4.5"/><path d="M3 7.5v10A1.5 1.5 0 0 0 4.5 19h14a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 18.5 9H16a2 2 0 1 0 0 4"/>',
    user:'<circle cx="12" cy="8.3" r="3.3"/><path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6"/>',
    chat:'<path d="M4 5.5h16a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H9l-4.2 3.5a.5.5 0 0 1-.8-.4V16H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z"/>',
    folder:'<path d="M3 7a1 1 0 0 1 1-1h4.5l1.8 2H20a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z"/>',
    briefcase:'<rect x="3" y="8" width="18" height="11" rx="1.5"/><path d="M8.5 8V6.5A1.5 1.5 0 0 1 10 5h4a1.5 1.5 0 0 1 1.5 1.5V8M3 13h18"/>',
    clipboard:'<rect x="5.5" y="4.5" width="13" height="16" rx="1.5"/><path d="M9 4.5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v.5M9 11h6M9 15h6"/>',
    users:'<circle cx="8.5" cy="8" r="2.8"/><circle cx="16" cy="9" r="2.2"/><path d="M3.3 19c0-3 2.4-5 5.2-5s5.2 2 5.2 5M14.5 14.3c2.3.4 3.8 2.1 3.8 4.7"/>',
    institution:'<path d="M4 10.5 12 5l8 5.5M4 10.5h16M5.5 10.5V19M9.5 10.5V19M14.5 10.5V19M18.5 10.5V19M3 19h18"/>',
    check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.6 2.6L16.3 9"/>',
    chart:'<path d="M4 20V10M11 20V4M18 20v-7M2.5 20h19"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    star:'<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.5Z"/>',
    alert:'<path d="M10.3 4.3 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z"/><path d="M12 9.5v4M12 17h.01"/>',
    printer:'<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8" rx="1.5"/><path d="M7 14h10v6.5H7z"/>',
    pen:'<path d="M14.5 5.5l4 4L8 20H4v-4L14.5 5.5Z"/><path d="m12.5 7.5 4 4"/>',
    mail:'<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    send:'<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4 18-7Z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
    bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    phone:'<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/>',
    clip:'<path d="m20 11.5-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/>',
    save:'<path d="M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z"/><path d="M7.5 3.5v5h8v-5M7.5 20.5v-6h9v6"/>',
    card:'<rect x="2.5" y="5.5" width="19" height="13" rx="1.5"/><path d="M2.5 10h19M6 15h4"/>',
    bolt:'<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12l1-8Z"/>',
    handshake:'<path d="m11 7-3-2-5 3v7l4 3"/><path d="m13 7 3-2 5 3v7l-6 4-6-5 4-4 3 2"/>',
    search:'<circle cx="11" cy="11" r="6.5"/><path d="m20.5 20.5-4.8-4.8"/>',
    box:'<path d="m3.5 7.5 8.5-4 8.5 4v9l-8.5 4-8.5-4v-9Z"/><path d="m3.5 7.5 8.5 4 8.5-4M12 11.5v9"/>',
    doc:'<path d="M6 3h8l4.5 4.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v4.5h4.5M8.5 13h7M8.5 16.5h7"/>',
    grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    flag:'<path d="M5 21V4M5 4.5h11l-2 4 2 4H5"/>'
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
    return '<svg class="ii-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + '</svg>';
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
