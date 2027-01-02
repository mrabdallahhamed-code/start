// ============================================================
// لوحة تعريفية بجانب نماذج الدخول والتسجيل (على الشاشات الواسعة)
// تعرض للمستثمر — من أي دولة — قيمة المنصة بوضوح قبل أن يكتب بياناته.
// على الجوال تختفي اللوحة ويبقى النموذج وحده.
// ============================================================
(function(){
  const en = (() => { try{ return localStorage.getItem('itqan_lang') === 'en'; }catch(e){ return false; } })();
  const isGuest = /\/auth\/guest/.test(location.pathname);
  // مكتب شريك مدعو: يرى منصة مبتدأ (التأسيس) فقط، دون بقية منصات إتقان
  const isPartner = (() => { try{ if(sessionStorage.getItem('providerInvite')) return true; }catch(e){} return /provider/.test(new URLSearchParams(location.search).get('next') || ''); })();
  if(isPartner){
    const fix = () => {
      const b = document.querySelector('header.top .brand-name'); if(b) b.innerHTML = en ? 'Mubtada <small>Partner offices</small>' : 'مبتدأ <small>بوابة المكاتب الشريكة</small>';
      const n = document.querySelector('main .auth-note'); if(n) n.textContent = en ? 'Create or access your office account to receive and manage company-setup requests on Mubtada.' : 'حساب مكتبكم لاستلام طلبات تأسيس الشركات ومتابعتها على منصة مبتدأ.';
      const l = document.querySelector('main .auth-logo'); if(l){ l.src = '../assets/images/mubtada-mark.png'; l.alt = 'مبتدأ'; l.style.width = '72px'; }
      document.title = (en ? 'Partner offices — Mubtada' : 'المكاتب الشريكة — مبتدأ');
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fix) : fix();
  }
  const T = en ? {
    kicker: isGuest ? 'Mubtada by Itqan' : 'Itqan Portal',
    title: isGuest ? 'Set up your company in Saudi Arabia — from anywhere in the world' : 'One account for every Itqan service',
    sub: isGuest ? 'A guided, transparent journey: we handle the procedures, you follow every step online.' : 'Feasibility studies, company incorporation and post-setup operations — in one place.',
    pts: isGuest
      ? [['Investment license & commercial registration','We prepare and submit everything on your behalf.'],['Clear quote before you commit','Cost and timeline upfront — accept and sign electronically.'],['Live progress tracking','See every stage, document and message in one dashboard.'],['Arabic & English','Built for investors from every country.']]
      : [['Studies & consulting','Feasibility and specialist studies before you invest.'],['Company incorporation','Investment license, registration and setup.'],['Operations after setup','HR, accounting and government services.'],['Arabic & English','One secure account, in your language.']]
  } : {
    kicker: isGuest ? 'مبتدأ من إتقان' : 'بوابة إتقان',
    title: isGuest ? 'أسّس شركتك في السعودية من أي مكان في العالم' : 'حساب واحد لكل خدمات إتقان',
    sub: isGuest ? 'رحلة واضحة خطوة بخطوة: نتولى الإجراءات عنك، وتتابع كل مرحلة عبر الإنترنت.' : 'الدراسات والاستشارات، وتأسيس الشركات، وخدمات التشغيل بعد التأسيس — في مكان واحد.',
    pts: isGuest
      ? [['الترخيص الاستثماري والسجل التجاري','نجهّز الملف ونقدّمه نيابةً عنك.'],['عرض سعر واضح قبل أي التزام','التكلفة والمدة مسبقاً، ثم تقبل وتوقّع إلكترونياً.'],['متابعة لحظية','كل مرحلة ومستند ورسالة في لوحة واحدة.'],['عربي وإنجليزي','مصممة لمستثمرين من كل الدول.']]
      : [['الدراسات والاستشارات','دراسات جدوى ودراسات متخصصة قبل أن تستثمر.'],['تأسيس الشركات','الترخيص الاستثماري والسجل والتأسيس.'],['التشغيل بعد التأسيس','الموارد البشرية والمحاسبة والخدمات الحكومية.'],['عربي وإنجليزي','حساب واحد آمن، بلغتك.']]
  };
  if(isPartner) Object.assign(T, en ? {
    kicker: 'Mubtada — Partner offices', title: 'Work on company-setup requests with Itqan', sub: 'Receive assigned requests, update each stage, share files with the client and track your dues — in one place.',
    pts: [['Assigned requests only','You see just the requests Itqan assigns to your office.'],['Stage-by-stage updates','Every update reaches the client instantly.'],['Clear dues','Your entitlements per request, always visible.']]
  } : {
    kicker: 'مبتدأ — المكاتب الشريكة', title: 'اعمل على طلبات التأسيس مع إتقان', sub: 'استلم الطلبات المسندة إليك، وحدّث كل مرحلة، وشارك الملفات مع العميل، وتابع مستحقاتك — في مكان واحد.',
    pts: [['الطلبات المسندة لمكتبك فقط','لا ترى إلا ما تسنده إتقان إليك.'],['تحديث المراحل لحظياً','كل تحديث يصل للعميل فوراً.'],['مستحقات واضحة','مستحقاتك لكل طلب ظاهرة دائماً.']]
  });
  function build(){
    const main = document.querySelector('main');
    if(!main || document.querySelector('.auth-split')) return;
    const wrap = document.createElement('div');
    wrap.className = 'auth-split';
    const hero = document.createElement('aside');
    hero.className = 'auth-hero'; hero.setAttribute('data-no-i18n', '');
    hero.innerHTML = `<div class="ah-inner">
        <div class="ah-kicker">${T.kicker}</div>
        <h2 class="ah-title">${T.title}</h2>
        <p class="ah-sub">${T.sub}</p>
        <ul class="ah-points">${T.pts.map(p => `<li><span class="ah-check">✓</span><div><strong>${p[0]}</strong><span>${p[1]}</span></div></li>`).join('')}</ul>
      </div>`;
    main.parentNode.insertBefore(wrap, main);
    wrap.appendChild(hero);
    wrap.appendChild(main);
    document.body.classList.add('has-auth-split');
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
