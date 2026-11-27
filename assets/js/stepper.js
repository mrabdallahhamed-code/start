// ============================================================
// نماذج على خطوات — مبتدأ من إتقان
// يحوّل نموذجاً طويلاً (عناوين + حقول) إلى خطوات قصيرة مع شريط تقدّم،
// ويحوّل القوائم المنسدلة القصيرة إلى أزرار سهلة اللمس، ويحفظ الإجابات تلقائياً كمسودة.
// الاستخدام: makeStepper(document.getElementById('formArea'), { perStep: 2, draftKey: 'req_offers' })
// ============================================================
(function(){
  const EN = (() => { try{ return localStorage.getItem('itqan_lang') === 'en'; }catch(e){ return false; } })();
  function readDraft(key){ try{ return JSON.parse(localStorage.getItem('draft_' + key) || 'null'); }catch(e){ return null; } }
  function writeDraft(key, val){ try{ localStorage.setItem('draft_' + key, JSON.stringify(val)); }catch(e){} }
  window.clearFormDraft = function(key){ try{ localStorage.removeItem('draft_' + key); }catch(e){} };

  // قائمة منسدلة قصيرة ← أزرار اختيار (القائمة الأصلية تبقى مخفية وتُحدَّث، فلا يتغير منطق الحفظ)
  function chipify(sel){
    const opts = [...sel.options].filter(o => o.value !== '');
    if(!opts.length || opts.length > 6) return;
    const wrap = document.createElement('div');
    wrap.className = 'chips';
    opts.forEach(o => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = o.textContent; b.dataset.value = o.value;
      b.addEventListener('click', () => {
        sel.value = o.value;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      wrap.appendChild(b);
    });
    const sync = () => wrap.querySelectorAll('.chip').forEach(b => b.classList.toggle('selected', b.dataset.value === sel.value));
    sel.addEventListener('change', sync);
    sel.classList.add('chip-source');
    sel.after(wrap);
    sync();
  }

  window.makeStepper = function(root, opts){
    opts = opts || {};
    const perStep = opts.perStep || 2;
    const draftKey = opts.draftKey;

    // تجميع كل سؤال: عنوان + الحقل الذي بعده
    const kids = [...root.children];
    const intro = [], questions = [], tail = [];
    let i = 0;
    while(i < kids.length && kids[i].tagName !== 'LABEL') intro.push(kids[i++]);
    while(i < kids.length){
      const el = kids[i];
      if(el.tagName === 'LABEL' && kids[i + 1] && /^(SELECT|INPUT|TEXTAREA)$/.test(kids[i + 1].tagName)){
        questions.push([el, kids[i + 1]]); i += 2;
      } else { tail.push(el); i++; }
    }
    if(questions.length <= perStep) return; // قصير أصلاً

    const steps = [];
    for(let q = 0; q < questions.length; q += perStep) steps.push(questions.slice(q, q + perStep));

    const head = document.createElement('div');
    head.className = 'stepper-head';
    head.innerHTML = '<div class="stepper-count"></div><div class="stepper-track"><div class="stepper-fill"></div></div>';
    root.insertBefore(head, root.firstChild);
    intro.forEach(el => head.before(el));

    const panes = steps.map(group => {
      const pane = document.createElement('div');
      pane.className = 'stepper-pane';
      group.forEach(([l, f]) => { pane.appendChild(l); pane.appendChild(f); if(f.tagName === 'SELECT') chipify(f); });
      root.appendChild(pane);
      return pane;
    });

    const nav = document.createElement('div');
    nav.className = 'stepper-nav';
    nav.innerHTML = '<button type="button" class="btn ghost stepper-back">→ السابق</button><button type="button" class="btn stepper-next">التالي ←</button>';
    root.appendChild(nav);
    const lastPane = panes[panes.length - 1];
    tail.forEach(el => { if(el.tagName === 'BUTTON') lastPane.appendChild(el); else root.appendChild(el); });
    const submitBtn = lastPane.querySelector('button.btn:not(.chip)');

    let cur = 0;
    const show = (n) => {
      cur = Math.max(0, Math.min(panes.length - 1, n));
      panes.forEach((p, k) => p.classList.toggle('active', k === cur));
      head.querySelector('.stepper-count').textContent = (EN ? 'Step ' + (cur + 1) + ' of ' : 'الخطوة ' + (cur + 1) + ' من ') + panes.length;
      head.querySelector('.stepper-fill').style.width = Math.round((cur + 1) / panes.length * 100) + '%';
      nav.querySelector('.stepper-back').style.visibility = cur === 0 ? 'hidden' : 'visible';
      nav.querySelector('.stepper-next').style.display = cur === panes.length - 1 ? 'none' : '';
      if(submitBtn) submitBtn.style.display = cur === panes.length - 1 ? '' : 'none';
    };
    nav.querySelector('.stepper-back').addEventListener('click', () => { show(cur - 1); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    nav.querySelector('.stepper-next').addEventListener('click', () => { show(cur + 1); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

    // الحفظ التلقائي (مسودة على هذا الجهاز فقط) — لا يُستخدم عند تعديل طلب موجود
    const fields = questions.map(q => q[1]);
    if(draftKey && !opts.editing){
      const d = readDraft(draftKey);
      if(d) fields.forEach(f => { if(f.id && d[f.id] !== undefined && !f.value){ f.value = d[f.id]; f.dispatchEvent(new Event('change')); } });
      const save = () => { const v = {}; fields.forEach(f => { if(f.id) v[f.id] = f.value; }); writeDraft(draftKey, v); };
      fields.forEach(f => { f.addEventListener('change', save); f.addEventListener('input', save); });
      if(d && Object.values(d).some(Boolean)){
        const note = document.createElement('p');
        note.className = 'hint stepper-draft';
        note.textContent = '✓ استرجعنا إجاباتك السابقة التي لم تُرسل بعد.';
        head.after(note);
      }
    }
    show(0);
  };
})();
