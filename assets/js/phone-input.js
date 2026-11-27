// ============================================================
// اختيار رمز الدولة لرقم الجوال — مبتدأ من إتقان
// يضيف قائمة بالأعلام قبل كل حقل جوال (input[type=tel])، والعميل يكتب رقمه المحلي فقط.
// الحقل نفسه يبقى يحمل الرقم الكامل بالصيغة الدولية (+966…)، فلا يتغير شيء في منطق الحفظ.
// ============================================================
(function(){
  const C = [
    ['SA','🇸🇦','السعودية','Saudi Arabia','966'],['EG','🇪🇬','مصر','Egypt','20'],['AE','🇦🇪','الإمارات','UAE','971'],
    ['KW','🇰🇼','الكويت','Kuwait','965'],['QA','🇶🇦','قطر','Qatar','974'],['BH','🇧🇭','البحرين','Bahrain','973'],
    ['OM','🇴🇲','عُمان','Oman','968'],['JO','🇯🇴','الأردن','Jordan','962'],['LB','🇱🇧','لبنان','Lebanon','961'],
    ['IQ','🇮🇶','العراق','Iraq','964'],['SY','🇸🇾','سوريا','Syria','963'],['PS','🇵🇸','فلسطين','Palestine','970'],
    ['YE','🇾🇪','اليمن','Yemen','967'],['SD','🇸🇩','السودان','Sudan','249'],['LY','🇱🇾','ليبيا','Libya','218'],
    ['TN','🇹🇳','تونس','Tunisia','216'],['DZ','🇩🇿','الجزائر','Algeria','213'],['MA','🇲🇦','المغرب','Morocco','212'],
    ['TR','🇹🇷','تركيا','Türkiye','90'],['PK','🇵🇰','باكستان','Pakistan','92'],['IN','🇮🇳','الهند','India','91'],
    ['BD','🇧🇩','بنغلاديش','Bangladesh','880'],['ID','🇮🇩','إندونيسيا','Indonesia','62'],['MY','🇲🇾','ماليزيا','Malaysia','60'],
    ['PH','🇵🇭','الفلبين','Philippines','63'],['CN','🇨🇳','الصين','China','86'],['GB','🇬🇧','بريطانيا','United Kingdom','44'],
    ['US','🇺🇸','أمريكا / كندا','USA / Canada','1'],['FR','🇫🇷','فرنسا','France','33'],['DE','🇩🇪','ألمانيا','Germany','49'],
    ['NG','🇳🇬','نيجيريا','Nigeria','234'],['ET','🇪🇹','إثيوبيا','Ethiopia','251']
  ];
  const isEn = () => { try{ return localStorage.getItem('itqan_lang') === 'en'; }catch(e){ return false; } };
  const digits = (s) => String(s || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');

  function detect(full){
    const d = digits(full);
    // أطول رمز مطابق أولاً
    return [...C].sort((a, b) => b[4].length - a[4].length).find(c => d.startsWith(c[4]));
  }

  function enhance(input){
    if(input.dataset.phoneEnhanced) return;
    input.dataset.phoneEnhanced = '1';

    const wrap = document.createElement('div');
    wrap.className = 'phone-field'; wrap.dir = 'ltr';
    const sel = document.createElement('select');
    sel.className = 'phone-cc'; sel.setAttribute('aria-label', isEn() ? 'Country code' : 'رمز الدولة');
    sel.innerHTML = C.map(c => `<option value="${c[4]}">\u200E${c[1]} +${c[4]}\u200E · ${isEn() ? c[3] : c[2]}</option>`).join('');
    const local = document.createElement('input');
    local.type = 'tel'; local.inputMode = 'tel'; local.autocomplete = 'tel-national'; local.className = 'phone-local';
    local.placeholder = '5XXXXXXXX'; local.maxLength = 15;

    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(sel); wrap.appendChild(local); wrap.appendChild(input);
    input.type = 'hidden';

    const fromFull = () => {
      const c = detect(input.value);
      if(c){ sel.value = c[4]; local.value = digits(input.value).slice(c[4].length); }
      else if(input.value){ local.value = digits(input.value); }
    };
    const toFull = () => {
      let n = digits(local.value).replace(/^0+/, '');       // حذف الصفر في بداية الرقم المحلي
      if(n.startsWith(sel.value) && n.length > 9) n = n.slice(sel.value.length); // كتب الرمز مرتين
      input.value = n ? '+' + sel.value + n : '';
    };
    fromFull();
    if(!input.value) sel.value = '966';
    sel.addEventListener('change', toFull);
    local.addEventListener('input', toFull);
    local.addEventListener('blur', () => { toFull(); fromFull(); });

    // عندما تملأ الصفحة الرقم برمجياً (مثل صفحة «بياناتي»)
    const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    Object.defineProperty(input, 'value', {
      get(){ return desc.get.call(this); },
      set(v){ desc.set.call(this, v); if(document.activeElement !== local) fromFull(); },
      configurable: true
    });
  }

  function run(){ document.querySelectorAll('input[type="tel"]:not(.phone-local)').forEach(enhance); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.enhancePhoneInputs = run;
})();
