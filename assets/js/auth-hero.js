// ============================================================
// لوحة تعريفية بجانب نماذج الدخول والتسجيل (على الشاشات الواسعة)
// تعرض للمستثمر — من أي دولة — قيمة المنصة بوضوح قبل أن يكتب بياناته.
// على الجوال تختفي اللوحة ويبقى النموذج وحده.
// ============================================================
(function(){
  const en = (() => { try{ return localStorage.getItem('itqan_lang') === 'en'; }catch(e){ return false; } })();
  const isGuest = /\/auth\/guest/.test(location.pathname);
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
