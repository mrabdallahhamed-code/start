// ============================================================
// محادثة الطلب — العميل ↔ فريق إتقان ↔ المكتب الشريك
// العميل يرى المكتب والأدمن معاً باسم «فريق إتقان»، ولا يرى الملاحظات الداخلية.
// الاستخدام: mountRequestChat(document.getElementById('chat'), requestId, profile)
// ============================================================
(function(){
  const T = s => (window.trApp ? window.trApp(s) : s);
  const QUICK = {
    client: ['أرسلت المستند المطلوب', 'متى الخطوة التالية؟', 'أحتاج اتصالاً هاتفياً'],
    provider: ['نحتاج منك مستنداً إضافياً', 'نعمل على طلبك الآن', 'تم إنجاز المرحلة بنجاح'],
    admin: ['نحتاج منك مستنداً إضافياً', 'نعمل على طلبك الآن', 'تم إنجاز المرحلة بنجاح']
  };
  const dayKey = t => new Date(t).toDateString();
  const timeOf = t => new Date(t).toLocaleTimeString(uiLangEn() ? 'en-GB' : 'ar-SA-u-nu-latn', { hour:'2-digit', minute:'2-digit' });
  const dayLabel = t => {
    const d = new Date(t), today = new Date(), y = new Date(Date.now() - 864e5);
    if(d.toDateString() === today.toDateString()) return T('اليوم');
    if(d.toDateString() === y.toDateString()) return T('أمس');
    return fmtDate(t);
  };

  window.mountRequestChat = function(root, requestId, me){
    if(!root || !requestId) return;
    let state = { role: null, vis: 'all', last: '', busy: false };
    root.classList.add('rc');
    root.innerHTML = `
      <div class="rc-head">
        <div class="rc-title"><span class="rc-live"></span><div><h3>${esc(T('محادثة الطلب'))}</h3><p class="rc-sub"></p></div></div>
        <div class="rc-people"></div>
      </div>
      <div class="rc-tabs" hidden>
        <button type="button" class="on" data-v="all">${esc(T('إلى العميل'))}</button>
        <button type="button" data-v="internal">🔒 ${esc(T('داخلي'))}</button>
      </div>
      <div class="rc-list" aria-live="polite"><div class="rc-empty">${esc(T('جارٍ التحميل...'))}</div></div>
      <div class="rc-quick"></div>
      <form class="rc-form">
        <label class="rc-attach" title="${esc(T('إرفاق ملف'))}"><input type="file" hidden><span>📎</span></label>
        <textarea rows="1" maxlength="3000" placeholder="${esc(T('اكتب رسالتك...'))}"></textarea>
        <button type="submit" class="rc-send" aria-label="${esc(T('إرسال'))}">➤</button>
      </form>
      <div class="rc-file-note" hidden></div>`;
    const list = root.querySelector('.rc-list'), ta = root.querySelector('textarea'), form = root.querySelector('.rc-form');
    const fileIn = root.querySelector('.rc-attach input'), fileNote = root.querySelector('.rc-file-note');
    let pending = null;

    root.querySelectorAll('.rc-tabs button').forEach(b => b.addEventListener('click', () => {
      state.vis = b.dataset.v;
      root.querySelectorAll('.rc-tabs button').forEach(x => x.classList.toggle('on', x === b));
      root.classList.toggle('rc-internal', state.vis === 'internal');
      ta.placeholder = state.vis === 'internal' ? T('ملاحظة داخلية — لا يراها العميل') : (state.role === 'provider' ? T('تصل للعميل باسم فريق إتقان') : T('اكتب رسالتك...'));
    }));
    ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'; });
    ta.addEventListener('keydown', e => { if(e.key === 'Enter' && !e.shiftKey && !e.isComposing){ e.preventDefault(); form.requestSubmit(); } });
    fileIn.addEventListener('change', () => {
      const f = fileIn.files && fileIn.files[0]; if(!f) return;
      const v = window.validateUpload ? validateUpload(f) : { ok:true };
      if(!v.ok){ alert(v.reason); fileIn.value = ''; return; }
      pending = f; fileNote.hidden = false;
      fileNote.innerHTML = `📎 <span data-no-i18n>${esc(f.name)}</span> <button type="button">✕</button>`;
      fileNote.querySelector('button').onclick = () => { pending = null; fileIn.value = ''; fileNote.hidden = true; };
    });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if(state.busy) return;
      const body = ta.value.trim();
      if(!body && !pending) return;
      state.busy = true; root.classList.add('rc-busy');
      let path = null, name = null, bucket = null;
      if(pending){
        bucket = state.role === 'client' ? 'client-documents' : 'offer-attachments';
        path = me.id + '/chat/' + requestId + '/' + Date.now() + '_' + safeFileName(pending.name);
        const { error: ue } = await supabase.storage.from(bucket).upload(path, pending);
        if(ue){ state.busy = false; root.classList.remove('rc-busy'); alert(friendlyError(ue)); return; }
        name = pending.name;
      }
      const { error } = await supabase.rpc('request_chat_send', { p_request: requestId, p_body: body || null, p_visibility: state.vis, p_file_path: path, p_file_name: name, p_bucket: bucket });
      state.busy = false; root.classList.remove('rc-busy');
      if(error){ alert(friendlyError(error)); return; }
      ta.value = ''; ta.style.height = 'auto'; pending = null; fileIn.value = ''; fileNote.hidden = true;
      await load(true);
    });

    function who(m){
      if(m.mine) return T('أنت');
      if(state.role === 'client') return T('فريق إتقان');
      if(m.from === 'client') return (state.clientName || T('العميل'));
      if(m.from === 'provider') return state.providerName || T('المكتب الشريك');
      return T('إتقان');
    }
    function avatar(m){
      if(m.mine) return '';
      if(state.role === 'client' || m.from === 'admin') return '<span class="rc-av itq">إ</span>';
      if(m.from === 'provider') return '<span class="rc-av prv">م</span>';
      return '<span class="rc-av cli">ع</span>';
    }
    function render(d){
      state.role = d.role; state.providerName = d.provider_name; state.clientName = d.client_name;
      const sub = root.querySelector('.rc-sub'), people = root.querySelector('.rc-people'), tabs = root.querySelector('.rc-tabs');
      if(d.role === 'client'){
        sub.textContent = T('فريقك يرد هنا مباشرة، وتصلك الإشعارات فور الرد');
        people.innerHTML = '<span class="rc-av itq">إ</span>';
      } else {
        tabs.hidden = false;
        sub.textContent = d.role === 'provider' ? T('رسائلك للعميل تصله باسم فريق إتقان') : (d.provider_name ? T('المكتب المنفّذ:') + ' ' + d.provider_name : T('بينك وبين العميل'));
        people.innerHTML = '<span class="rc-av cli" title="العميل">ع</span><span class="rc-av itq" title="إتقان">إ</span>' + (d.provider_name || d.role === 'provider' ? '<span class="rc-av prv" title="المكتب">م</span>' : '');
        if(d.role === 'admin' && !d.provider_name){ tabs.querySelector('[data-v="internal"]').hidden = true; }
      }
      root.querySelector('.rc-quick').innerHTML = (QUICK[d.role] || []).map(q => `<button type="button">${esc(T(q))}</button>`).join('');
      root.querySelectorAll('.rc-quick button').forEach(b => b.onclick = () => { ta.value = b.textContent; ta.focus(); ta.dispatchEvent(new Event('input')); });
      const ms = d.messages || [];
      const sig = ms.length + ':' + (ms.length ? ms[ms.length - 1].id : '');
      if(sig === state.last) return false;
      state.last = sig;
      if(!ms.length){
        list.innerHTML = `<div class="rc-empty"><strong>${esc(T('لا رسائل بعد'))}</strong>${esc(d.role === 'client' ? T('اكتب سؤالك أو أرسل مستنداً، وسيرد عليك فريق إتقان هنا.') : T('ابدأ المحادثة مع العميل أو اكتب ملاحظة داخلية.'))}</div>`;
        return true;
      }
      let prevDay = '';
      list.innerHTML = ms.map(m => {
        const dk = dayKey(m.created_at); const sep = dk !== prevDay ? `<div class="rc-day"><span>${esc(dayLabel(m.created_at))}</span></div>` : ''; prevDay = dk;
        const file = m.file_path ? `<button type="button" class="rc-file" data-b="${esc(m.bucket || '')}" data-p="${esc(m.file_path)}">📄 <span data-no-i18n>${esc(m.file_name || T('ملف'))}</span></button>` : '';
        const internal = m.visibility === 'internal' ? `<span class="rc-lock">🔒 ${esc(T('داخلي'))}</span>` : '';
        return `${sep}<div class="rc-msg ${m.mine ? 'mine' : ''} ${m.visibility === 'internal' ? 'internal' : ''}">${avatar(m)}<div class="rc-bubble">
          <div class="rc-meta"><strong>${esc(who(m))}</strong>${internal}<time>${esc(timeOf(m.created_at))}</time></div>
          ${m.body ? `<p data-no-i18n>${esc(m.body)}</p>` : ''}${file}</div></div>`;
      }).join('');
      list.querySelectorAll('.rc-file').forEach(b => b.onclick = async () => {
        const { data, error } = await supabase.storage.from(b.dataset.b).createSignedUrl(b.dataset.p, 120);
        if(error || !data){ alert(T('تعذّر فتح الملف.')); return; }
        window.open(data.signedUrl, '_blank', 'noopener');
      });
      return true;
    }
    async function load(scroll){
      const { data, error } = await supabase.rpc('request_chat_list', { p_request: requestId });
      if(error){ list.innerHTML = `<div class="rc-empty">${esc(friendlyError(error))}</div>`; return; }
      const changed = render(data || {});
      if(changed || scroll) list.scrollTop = list.scrollHeight;
    }
    load(true);
    const timer = setInterval(() => { if(document.visibilityState === 'visible' && !state.busy) load(false); }, 12000);
    root.__stopChat = () => clearInterval(timer);
    if(location.hash === '#chat') setTimeout(() => root.scrollIntoView({ behavior:'smooth', block:'start' }), 400);
  };
})();
