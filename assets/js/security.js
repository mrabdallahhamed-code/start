// ============================================================
// مكتبة الأمان المشتركة — مبتدأ من إتقان
// تُحمَّل قبل أي سكربت آخر في كل صفحة.
//   esc(v)            : تعقيم أي قيمة قبل إدراجها في HTML (نص أو قيمة خاصية)
//   safeInternalPath  : يقبل مساراً داخلياً فقط (يمنع javascript: والروابط الخارجية)
//   safeFileName      : اسم ملف آمن للتخزين
//   validateUpload    : فحص نوع وحجم الملف قبل الرفع
//   openSignedUrl     : فتح رابط موقّع بأمان (noopener)
// ============================================================
(function(){
  const MAP = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;', '`':'&#96;' };
  window.esc = function esc(v){
    if(v === null || v === undefined) return '';
    return String(v).replace(/[&<>"'`]/g, c => MAP[c]);
  };

  // مسار داخلي نسبي أو مطلق داخل نفس الموقع فقط
  window.safeInternalPath = function(link){
    if(typeof link !== 'string') return '';
    const l = link.trim();
    if(!l) return '';
    if(/^[a-z][a-z0-9+.-]*:/i.test(l) || l.startsWith('//') || l.includes('\\')) return '';
    if(!/^[A-Za-z0-9_\-./?=&%#]+$/.test(l)) return '';
    return l;
  };

  window.safeFileName = function(name){
    const base = String(name || 'file').split(/[\\/]/).pop();
    const cleaned = base.replace(/[^A-Za-z0-9._-]/g, '_').replace(/_{2,}/g, '_').slice(-80);
    return cleaned || 'file';
  };

  const ALLOWED = {
    'application/pdf': ['pdf'], 'image/jpeg': ['jpg','jpeg'], 'image/png': ['png'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['docx'],
    'application/msword': ['doc']
  };
  window.UPLOAD_MAX_BYTES = 10 * 1024 * 1024; // 10MB
  window.validateUpload = function(file, opts){
    opts = opts || {};
    const max = opts.maxBytes || window.UPLOAD_MAX_BYTES;
    if(!file) return { ok:false, reason:'لم يتم اختيار ملف' };
    if(file.size > max) return { ok:false, reason:'حجم الملف أكبر من المسموح (' + Math.round(max/1024/1024) + ' ميجا)' };
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const allowedTypes = opts.types || Object.keys(ALLOWED);
    const okType = allowedTypes.includes(file.type) && (ALLOWED[file.type] || []).includes(ext);
    if(!okType) return { ok:false, reason:'نوع الملف غير مسموح. المسموح: PDF أو صورة (JPG/PNG) أو Word' };
    return { ok:true };
  };

  window.openSignedUrl = function(url){
    if(typeof url !== 'string' || !/^https:\/\//i.test(url)) return;
    const w = window.open(url, '_blank', 'noopener,noreferrer');
    if(w) w.opener = null;
  };


  // ---------- رسائل خطأ مفهومة ----------
  // يحوّل رسائل النظام التقنية (بالإنجليزي) إلى رسالة عربية تقول ما المشكلة وما الحل.
  // رسائلنا المكتوبة بالعربي من قاعدة البيانات تبقى كما هي لأنها واضحة أصلاً.
  window.friendlyError = function(err){
    const raw = String((err && (err.message || err.error_description || err.msg)) || err || '');
    const code = String((err && err.code) || '');
    if(/[؀-ۿ]/.test(raw)) return raw;
    const m = raw.toLowerCase();
    if(/failed to fetch|networkerror|network request failed|load failed|timeout/.test(m)) return 'تعذّر الاتصال بالإنترنت. تحقق من الاتصال ثم حاول مرة أخرى.';
    if(/jwt|session|not authenticated|refresh token|auth session missing/.test(m)) return 'انتهت جلستك. سجّل الدخول مرة أخرى ثم أعد المحاولة.';
    if(code === '42501' || /row-level security|permission denied|not allowed|unauthorized|forbidden/.test(m)) return 'لا تملك صلاحية لتنفيذ هذا الإجراء. إذا كنت تعتقد أن هذا خطأ، راسل فريق إتقان.';
    if(code === '23505' || /duplicate key|already exists/.test(m)) return 'هذه البيانات مسجّلة مسبقاً.';
    if(code === '23514' || /check constraint|invalid input value/.test(m)) return 'إحدى القيم المدخلة غير مقبولة. راجع البيانات وحاول مرة أخرى.';
    if(code === '23502' || /null value/.test(m)) return 'يوجد حقل مطلوب لم يُعبّأ. أكمل البيانات ثم حاول مرة أخرى.';
    if(/rate limit|too many/.test(m)) return 'محاولات كثيرة خلال وقت قصير. انتظر دقيقة ثم حاول مرة أخرى.';
    if(/payload too large|entity too large|exceeded the maximum allowed size/.test(m)) return 'حجم الملف كبير جداً. الحد الأقصى 10 ميجا.';
    if(/mime type|invalid file|not supported/.test(m)) return 'نوع الملف غير مدعوم. المسموح: PDF أو صورة أو Word.';
    if(/captcha/.test(m)) return 'فشل التحقق الأمني. أعد المحاولة.';
    return 'حدث خطأ غير متوقع. حاول مرة أخرى، وإذا تكرر راسل فريق إتقان.';
  };

  // تعطيل الإطارات الخارجية (حماية من clickjacking عند غياب رؤوس الخادم)
  if(window.top !== window.self){ try{ window.top.location = window.self.location; }catch(e){ document.documentElement.style.display='none'; } }
})();
