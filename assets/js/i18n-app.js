// ============================================================
// ترجمة لوحات المنصة (العميل والصفحات المشتركة) — مبتدأ من إتقان
// الفكرة: الصفحات مكتوبة بالعربي، وعند اختيار الإنجليزية يُترجَم النص الظاهر
// تلقائياً من القاموس أدناه — بما فيه النصوص التي تُضاف لاحقاً بالجافاسكربت.
// لإضافة ترجمة: أضف سطراً بالشكل  'النص العربي': 'English text',
// لإيقاف الترجمة على عنصر معيّن (مثل رسائل المستخدمين): أضف له data-no-i18n
// ============================================================
(function(){
  const EN = {
    // ---------- روابط رجوع (طلب العروض وما شابه) ----------
    'ما بعد التأسيس': 'Post-incorporation', 'أقسام التأسيس': 'Incorporation sections',
    '← رجوع لطلبات التأسيس': '← Back to incorporation requests',

    // ---------- اللوحة التوضيحية (بوصلة الجاهزية / تقييم الوضع) ----------
    'الخطوة التالية في رحلتك': 'The next step in your journey',
    'لا توجد إجابات خاطئة — فقط أخبرنا بوضعك الحالي': 'There are no wrong answers — just tell us your current situation',
    'يمكنك تعديل إجاباتك لاحقاً من هذه الصفحة': 'You can update your answers later from this page',
    'بعدها نجهّز لك عرض سعر مخصصاً للتأسيس': 'After that, we’ll prepare a custom incorporation quote for you',
    'سؤالان فقط — أقل من دقيقتين': 'Just two questions — under two minutes',
    'يمكنك تعديل إجاباتك لاحقاً خلال ساعتين من التقديم': 'You can update your answers later, within two hours of submitting',
    // ---------- بوابة إتقان: حالة عدم وجود طلبات ----------
    'لا توجد طلبات في هذه الخدمة': 'No requests in this service',
    'جرّب تصفية أخرى من القائمة أعلاه، أو ابدأ طلباً جديداً من إحدى الخدمات بالأعلى.': 'Try a different filter above, or start a new request from one of the services above.',
    'لا توجد طلبات بعد': 'No requests yet',
    'اختر إحدى خدمات إتقان بالأعلى (الدراسات، التأسيس، أو التشغيل) لتبدأ أول طلب لك.': 'Pick one of Itqan’s services above (studies, incorporation, or operations) to start your first request.',
    // ---------- مؤشرات الخطوات (اختيار الدولة / نوع التأسيس) ----------
    'الخطوة 1 من 2': 'Step 1 of 2', 'الخطوة 2 من 2': 'Step 2 of 2',
    // ---------- متابعة التنفيذ: حالات الصفحة الفارغة (تُضاف كاملة لمنع تداخل الترجمة الجزئية) ----------
    'ما عندك طلب تأسيس حالياً': 'You have no incorporation request yet',
    'متابعة التنفيذ تظهر هنا تفصيلياً أول ما ترسل طلب تأسيس وتوافق على عرض من فريق إتقان.': 'Execution tracking appears here in detail as soon as you submit an incorporation request and accept an offer from the Itqan team.',
    'ابدأ طلب التأسيس': 'Start the incorporation request',
    'رحلتك تبدأ بعد اختيار العرض': 'Your journey starts once you choose an offer',
    'أرسلنا لك طلبك وبانتظار موافقتك على أحد العروض الواردة. بعد الموافقة، تظهر لك هنا كل مراحل التنفيذ أولاً بأول.': 'We sent your request and are waiting for you to accept one of the offers received. Once you accept, every execution stage will appear here step by step.',
    'عرض العروض الواردة': 'View the offers received',
    'مراحل التنفيذ بتظهر هنا قريباً': 'Execution stages will appear here soon',
    'فريق إتقان بيجهّز مراحل تنفيذ طلبك الآن، وبمجرد ما تبدأ راح تشوف كل خطوة وحالتها هنا أولاً بأول.': 'The Itqan team is preparing your request’s execution stages now, and once they start you’ll see every step and its status here.',
    // ---------- عام / القائمة الجانبية ----------
    'مبتدأ': 'Mubtada', 'من إتقان': 'by Itqan', 'مبتدأ من إتقان': 'Mubtada by Itqan',
    'لوحة العميل': 'Dashboard', 'نظرة عامة': 'Overview', 'تقييم الجاهزية': 'Readiness Assessment', 'تقييم الوضع': 'Status Assessment',
    'الطلبات': 'Requests', 'طلبات التأسيس': 'Incorporation Requests',
    'خدمات ما بعد التأسيس': 'Post-Incorporation Services', 'متابعة التنفيذ': 'Execution Tracking', 'بياناتي': 'My Profile',
    'الرسائل': 'Messages', 'ملفاتي': 'My Files', 'العروض': 'Offers', 'تسجيل الخروج': 'Sign out',
    'الإشعارات': 'Notifications', 'لا توجد إشعارات.': 'No notifications.',
    'جارٍ التحميل...': 'Loading...', 'إرسال': 'Send', 'حفظ': 'Save', 'إلغاء': 'Cancel', 'تأكيد': 'Confirm',
    'نعم': 'Yes', 'لا': 'No', 'الحالة': 'Status', 'التاريخ': 'Date', 'النوع': 'Type', 'إجراء': 'Action',
    'عرض الملف': 'View file', 'تم التحقق': 'Verified', 'مرفوض': 'Rejected', 'قيد المراجعة': 'Under review',
    'الإمارات': 'UAE', 'البحرين': 'Bahrain', 'قطر': 'Qatar', 'مصر': 'Egypt', 'السعودية': 'Saudi Arabia',
    'واتساب': 'WhatsApp', 'البريد الإلكتروني': 'Email', 'عميل': 'Client', 'العميل': 'Client',
    'يوم': 'days', 'من': 'of', 'عن': 'About', '،': ',',

    'تواصل معنا': 'Contact us', 'مثال: مصري، هندي، باكستاني...': 'e.g. Egyptian, Indian, Pakistani...', 'اسم الشركة': 'Company name',
    'لا توجد مستندات مرفوعة بعد': 'No documents uploaded yet', 'مثال: عقد التأسيس، جواز السفر': 'e.g. Articles of association, passport',
    'اكتب رسالتك هنا...': 'Write your message here...', 'اسمك الكامل': 'Your full name', 'صف احتياجك بإيجاز': 'Briefly describe what you need',
    'أي تفاصيل تحب تشاركها مع فريق إتقان': 'Any details you would like to share with the Itqan team', 'إظهار': 'Show', 'إخفاء': 'Hide',
    '10 أحرف على الأقل': 'At least 10 characters', 'وجرّب': 'and try',
    '👋 أنت تستخدم المنصة كضيف. أكمل حسابك ببريدك وكلمة مرور حتى لا تفقد بياناتك وتتمكن من الدخول من أي جهاز.': '👋 You are using the platform as a guest. Complete your account with an email and password so you keep your data and can sign in from any device.',
    'إكمال الحساب': 'Complete account', 'حفظ وإكمال الحساب': 'Save and complete account',
    'لديك حساب مسجّل بالفعل؟': 'Already have an account?', 'سجّل الدخول': 'Sign in',
    'تخطّي الآن، وأكمل الحساب لاحقاً ←': 'Skip for now, complete your account later ←',
    'أضف بريدك الإلكتروني وكلمة مرور. كل بياناتك وطلباتك الحالية تبقى كما هي، وستتمكن من الدخول من أي جهاز.': 'Add your email and a password. All your current data and requests stay as they are, and you can sign in from any device.',
    'كلمة المرور': 'Password', '10 أحرف على الأقل، وتشمل حرفاً كبيراً وصغيراً ورقماً ورمزاً.': 'At least 10 characters, with upper- and lower-case letters, a digit and a symbol.',
    'لقبول العرض والتوقيع، أكمل حسابك أولاً ببريدك الإلكتروني وكلمة مرور — بياناتك وطلباتك ستبقى كما هي.': 'To accept the offer and sign, first complete your account with an email and password — your data and requests will stay as they are.',
    'أنت تستخدم حساب ضيف — عند تسجيل الخروج لن تستطيع العودة لبياناتك إلا بعد إكمال حسابك. هل تريد الخروج فعلاً؟': 'You are using a guest account — after signing out you cannot return to your data unless you complete your account. Sign out anyway?',
    'ضيف': 'Guest',
    // ---------- تحسينات الواجهة (نوفمبر 2026) ----------
    'خطوتك التالية': 'Your next step', 'رحلة تأسيس شركتك': 'Your company setup journey',
    'ابدأ بتقييم الجاهزية': 'Start the Readiness Assessment', 'أسئلة قصيرة (دقيقتان) نعرف منها وضعك ونجهّز لك الطريق الأنسب للتأسيس.': 'A few short questions (2 minutes) so we understand your situation and prepare the best path for you.',
    'ابدأ الآن': 'Start now', 'أخبرنا عن شركتك': 'Tell us about your company', 'سؤالان فقط، ثم يجهّز لك فريق إتقان عرض سعر التأسيس.': 'Just two questions, then the Itqan team prepares your quote.',
    'ابدأ الطلب': 'Start request', 'اطلب عرض سعر التأسيس': 'Request an incorporation quote', 'أجب عن بعض الأسئلة عن نشاطك، ويجهّز لك فريق إتقان عرضاً مخصصاً.': 'Answer a few questions about your business and the Itqan team will prepare a tailored offer.',
    'اطلب العرض': 'Request quote', 'فريق إتقان يجهّز عرضك': 'The Itqan team is preparing your offer',
    'لا شيء مطلوب منك الآن. سيصلك إشعار فور وصول العرض — عادةً خلال يومي عمل.': 'Nothing needed from you now. You will be notified as soon as the offer arrives — usually within two working days.',
    'راسل الفريق': 'Message the team', 'وصلك عرض — راجعه ووقّع': 'You received an offer — review and sign',
    'اطّلع على تفاصيل العرض والسعر، وإن ناسبك اقبله ووقّع إلكترونياً.': 'Review the offer and price, and if it suits you, accept and sign electronically.',
    'مراجعة العرض': 'Review offer', 'فريق إتقان يحتاج ردّك': 'The Itqan team needs your reply', 'أرسل الرد أو الملف المطلوب حتى نكمل.': 'Send the reply or file requested so we can continue.',
    'في مرحلة': 'In the stage', 'الرد الآن': 'Reply now', 'وقّع عقدك': 'Sign your contract', 'العقد جاهز — راجعه ووقّعه إلكترونياً لنبدأ التنفيذ.': 'Your contract is ready — review and sign it electronically so we can start.',
    'عرض العقد': 'View contract', 'دفعة بانتظار سدادك': 'A payment is awaiting you', 'بعد السداد اضغط «أبلغنا بالسداد» في صفحة العروض حتى نؤكد الاستلام.': 'After paying, press "Report payment" on the Offers page so we can confirm receipt.',
    'عرض الدفعات': 'View payments', 'طلبك قيد التنفيذ': 'Your request is in progress', 'فريق إتقان يعمل على مراحل تأسيس شركتك. تابع كل مرحلة لحظة بلحظة.': 'The Itqan team is working on your incorporation stages. Follow each stage live.',
    'تابع الرحلة': 'Follow the journey', 'الجاهزية': 'Readiness', 'الطلب': 'Request', 'العرض': 'Offer', 'التوقيع': 'Signing', 'التنفيذ': 'Execution', 'التأسيس ✓': 'Incorporated ✓',
    'مراحل التنفيذ:': 'Execution stages:', 'مكتملة': 'completed', '— الحالية:': '— current:',
    'الخطوة': 'Step', 'التالي ←': 'Next →', '→ السابق': '← Back', '✓ استرجعنا إجاباتك السابقة التي لم تُرسل بعد.': '✓ We restored your previous unsent answers.',
    'الرئيسية': 'Home', 'طلبي': 'My request', 'المزيد': 'More', 'التنقل': 'Navigation',
    'لا توجد رسائل حتى الآن. عندك سؤال؟ اكتب لنا وسيرد عليك فريق إتقان في أقرب وقت.': 'No messages yet. Have a question? Write to us and the Itqan team will reply soon.',
    'ارفع مستنداتك من الأعلى (PDF أو صورة أو Word، حتى 10 ميجا) — تصل لفريق إتقان مباشرة ويُشعرك عند اعتمادها.': 'Upload your documents above (PDF, image or Word, up to 10 MB) — they go straight to the Itqan team and you are notified when approved.',
    'لا يوجد طلب بعد': 'No request yet', 'العروض تصلك بعد أن تطلب عرض سعر التأسيس — يستغرق الطلب دقيقتين فقط.': 'Offers arrive after you request an incorporation quote — it takes only two minutes.',
    'اطلب عرض سعر ←': 'Request a quote →', 'لم يصلك عرض بعد — عادةً يصل خلال يومي عمل، وسنرسل لك إشعاراً فور وصوله.': 'No offer yet — it usually arrives within two working days, and we will notify you as soon as it does.',
    'لا يوجد طلب تأسيس بعد': 'No incorporation request yet', 'ابدأ بطلب عرض سعر، ويجهّز لك فريق إتقان عرضاً مخصصاً لحالتك.': 'Start by requesting a quote, and the Itqan team will prepare an offer tailored to you.',
    'تعذّر الاتصال بالإنترنت. تحقق من الاتصال ثم حاول مرة أخرى.': 'Could not connect. Check your internet connection and try again.',
    'انتهت جلستك. سجّل الدخول مرة أخرى ثم أعد المحاولة.': 'Your session expired. Sign in again and retry.',
    'لا تملك صلاحية لتنفيذ هذا الإجراء. إذا كنت تعتقد أن هذا خطأ، راسل فريق إتقان.': 'You do not have permission for this action. If you think this is a mistake, contact the Itqan team.',
    'هذه البيانات مسجّلة مسبقاً.': 'This data is already registered.', 'إحدى القيم المدخلة غير مقبولة. راجع البيانات وحاول مرة أخرى.': 'One of the values is not accepted. Check your data and try again.',
    'يوجد حقل مطلوب لم يُعبّأ. أكمل البيانات ثم حاول مرة أخرى.': 'A required field is empty. Complete it and try again.', 'محاولات كثيرة خلال وقت قصير. انتظر دقيقة ثم حاول مرة أخرى.': 'Too many attempts. Wait a minute and try again.',
    'حجم الملف كبير جداً. الحد الأقصى 10 ميجا.': 'The file is too large. Maximum 10 MB.', 'نوع الملف غير مدعوم. المسموح: PDF أو صورة أو Word.': 'File type not supported. Allowed: PDF, image or Word.',
    'فشل التحقق الأمني. أعد المحاولة.': 'Security check failed. Please retry.', 'حدث خطأ غير متوقع. حاول مرة أخرى، وإذا تكرر راسل فريق إتقان.': 'Something went wrong. Try again, and if it repeats, contact the Itqan team.',
    'رمز الدولة': 'Country code', 'رقم الجوال': 'Mobile number',
    // ---------- تطوير ديسمبر 2026: مراحل التنفيذ وخطواتها (من قاعدة البيانات) ----------
    'مرحلة الاستحواذ على شركة أجنبية': 'Foreign company acquisition', 'مرحلة شحن المستندات': 'Document shipping', 'مرحلة ترخيص الاستثمار': 'Investment license',
    'مرحلة التأسيس': 'Company incorporation', 'مرحلة حجز الاسم التجاري': 'Trade name reservation', 'مرحلة التأسيس وإصدار السجل التجاري': 'Incorporation & commercial registration',
    'مرحلة التسجيل في الجهات الحكومية': 'Government registrations',
    'بدء إجراءات الاستحواذ': 'Start the acquisition', 'بدء إجراءات نقل الملكية للشركة الخارجية': 'Start ownership transfer of the foreign company', 'تصديق المستندات': 'Attest the documents',
    'شحن المستندات': 'Ship the documents', 'التقديم على رخصة الاستثمار': 'Apply for the investment license', 'صدور رخصة الاستثمار': 'Investment license issued',
    'التقديم على عقد التأسيس والسجل التجاري': 'Apply for the articles of association and commercial registration', 'صدور عقد التأسيس والسجل التجاري': 'Articles of association and commercial registration issued',
    'تحديد الاسم التجاري المقترح': 'Choose the proposed trade name', 'إعداد عقد التأسيس أو النظام الأساسي': 'Prepare the articles of association or bylaws', 'إصدار السجل التجاري': 'Commercial registration issued',
    'التسجيل في المنصات الحكومية': 'Register on government platforms', 'التسجيل في الزكاة والضريبة': 'Register with ZATCA (zakat & tax)', 'التسجيل في العنوان الوطني': 'Register the national address',
    'العميل يملك شركة أجنبية قائمة بالفعل — هذه المرحلة غير مطلوبة.': 'You already own a foreign company — this stage is not required.',
    'الاسم التجاري مختار مسبقاً — هذه المرحلة غير مطلوبة.': 'Trade name already chosen — this stage is not required.',
    'لم تبدأ': 'Not started', 'جاري العمل': 'In progress', 'مكتملة ✓': 'Completed ✓', 'إرسال الطلب': 'Submit request', 'عرض التفاصيل': 'View details',
    // ---------- بطاقات العروض والحوارات وشريط الضيف ----------
    'عرض تأسيس شركتك': 'Your incorporation offer', 'فريق إتقان': 'Itqan team', 'بانتظار قرارك': 'Awaiting your decision', 'قيمة العرض': 'Offer amount',
    'مدة التنفيذ المتوقعة': 'Expected duration', 'قبول العرض والتوقيع': 'Accept & sign', 'العقد': 'Contract', 'التفاصيل الكاملة': 'Full details', 'استفسار عن العرض': 'Ask about this offer',
    'الدفعات': 'Payments', 'بالقبول توقّع إلكترونياً على العرض، ثم يبدأ فريق إتقان التنفيذ وتتابع كل مرحلة من «متابعة التنفيذ».': 'Accepting means signing the offer electronically. The Itqan team then starts work, and you can follow every stage under "Execution tracking".',
    'تم قبول العرض وتوقيعه': 'Offer accepted and signed', 'شكراً لثقتك. بدأ فريق إتقان إجراءات تأسيس شركتك، وستصلك الإشعارات مع كل تقدّم. تابع المراحل خطوة بخطوة من «متابعة التنفيذ».': 'Thank you for your trust. The Itqan team has started your company setup, and you will be notified at every step. Follow each stage under "Execution tracking".',
    'متابعة التنفيذ': 'Execution tracking', 'البقاء هنا': 'Stay here', 'إغلاق': 'Close', 'لاحقاً': 'Later',
    'خطوة واحدة قبل التوقيع': 'One step before signing', 'التوقيع على العرض يحتاج حساباً موثّقاً ببريدك الإلكتروني. أضف بريدك وكلمة مرور (أقل من دقيقة) — طلبك وكل بياناتك تبقى كما هي، وتعود لهذه الصفحة مباشرة.': 'Signing requires an account verified by email. Add your email and a password (under a minute) — your request and data stay exactly as they are, and you come straight back here.',
    'إكمال الحساب والمتابعة': 'Complete account & continue', 'حساب ضيف': 'Guest account', '— أضف بريدك وكلمة مرور لحفظ طلباتك والدخول من أي جهاز.': '— add your email and a password to keep your requests and sign in from any device.',
    'إخفاء': 'Hide', 'متاح الآن': 'Available now', 'قريباً': 'Coming soon', 'وصلك عرض': 'Offer received', 'اليوم': 'Today', 'بداية طلبك': 'Your request started',
    '✓ حفظنا تقييم الجاهزية. بقيت خطوة أخيرة: أسئلة قصيرة عن طلبك، ثم يجهّز لك فريق إتقان عرض السعر.': '✓ Your readiness assessment is saved. One last step: a few short questions about your request, then the Itqan team prepares your quote.',
    'أجب عن الأسئلة التي تنطبق عليك — دقيقتان فقط تساعدان فريق إتقان على تحديد الطريق الأنسب لتأسيس شركتك.': 'Answer the questions that apply to you — just two minutes that help the Itqan team find the best path to set up your company.',
    'بما أنك لا تملك شركة خارجية حالياً، سيوفّر لك فريق إتقان شركة مناسبة.': 'Since you do not own a foreign company yet, the Itqan team will provide a suitable one.',
    'كيف تسير رحلتك': 'How your journey works', 'تخبرنا عن نشاطك ووضعك في دقائق.': 'Tell us about your business in minutes.', 'يصلك عرض سعر واضح بالمدة والتكلفة.': 'Receive a clear quote with timeline and cost.',
    'تقبل العرض وتوقّع إلكترونياً من أي مكان.': 'Accept and sign electronically from anywhere.', 'نتولى الإجراءات وتتابع كل مرحلة لحظة بلحظة.': 'We handle the procedures; you follow every stage live.',
    'فريق إتقان معك': 'The Itqan team is with you', 'عندك سؤال عن الإجراءات أو المستندات أو العرض؟ فريقنا يتابع طلبك ويرد عليك هنا أو عبر واتساب.': 'Questions about procedures, documents or your offer? Our team follows your request and replies here or on WhatsApp.',
    'راسل الفريق': 'Message the team', 'واتساب': 'WhatsApp', 'تواصل عبر واتساب': 'Contact us on WhatsApp', 'فتح واتساب': 'Open WhatsApp', 'تفضّل واتساب؟': 'Prefer WhatsApp?',
    'يمكنك التواصل مع فريق إتقان مباشرة عبر واتساب.': 'You can reach the Itqan team directly on WhatsApp.', 'متى يصلك الرد؟': 'When will you get a reply?',
    'يصلك إشعار في المنصة فور رد فريق إتقان، ويمكنك متابعة المحادثة من أي جهاز.': 'You get a notification as soon as the Itqan team replies, and can follow the conversation from any device.',
    'تريد إرسال مستند؟ ارفعه من «ملفاتي» ليُحفظ في ملفك ويراه الفريق مباشرة.': 'Need to send a document? Upload it under "My Files" so it is saved to your file and seen by the team right away.',
    'وصول سريع': 'Quick access', 'البيانات الشخصية': 'Personal details', 'التوقيع': 'Signing',
    'ماذا يحدث بعد الإرسال؟': 'What happens after you submit?', 'مراجعة طلبك': 'Request review', 'يدرس فريق إتقان إجاباتك وحالتك.': 'The Itqan team reviews your answers and situation.',
    'عرض سعر مخصص': 'Tailored quote', 'يصلك عرض بالتكلفة والمدة، مع إشعار فوري.': 'You receive an offer with cost and timeline, with an instant notification.', 'قرارك': 'Your decision',
    'تقبل وتوقّع إلكترونياً، أو تستفسر قبل القرار.': 'Accept and sign electronically, or ask questions first.',
    'العودة إلى العروض': 'Back to offers', 'العودة إلى خدمات ما بعد التأسيس': 'Back to post-incorporation services',
    // ---------- محادثة الطلب ----------
    'إصدار الترخيص': 'Licence issuance', 'حجز الاسم التجاري': 'Trade name reservation',
    'محادثة الطلب': 'Request chat', 'محادثة طلبك': 'Your request chat', 'تواصل مع فريقك مباشرة': 'Talk to your team directly', ' رسالة جديدة': ' new message(s)',
    'فريقك يرد هنا مباشرة، وتصلك الإشعارات فور الرد': 'Your team replies here and you are notified instantly', 'اكتب رسالتك...': 'Type your message...',
    'إرفاق ملف': 'Attach a file', 'إرسال': 'Send', 'لا رسائل بعد': 'No messages yet', 'اكتب سؤالك أو أرسل مستنداً، وسيرد عليك فريق إتقان هنا.': 'Ask a question or send a document — the Itqan team will reply here.',
    'أرسلت المستند المطلوب': 'I have sent the requested document', 'متى الخطوة التالية؟': 'When is the next step?', 'أحتاج اتصالاً هاتفياً': 'I need a phone call',
    'فريق إتقان': 'Itqan team', 'أنت': 'You', 'أمس': 'Yesterday', 'ملف': 'File', 'تعذّر فتح الملف.': 'Could not open the file.',
    // ---------- ترخيص ريادة الأعمال ----------
    'ما نوع الترخيص الذي تحتاجه؟': 'Which licence do you need?', 'ترخيص ريادة أعمال': 'Entrepreneur licence', 'ترخيص استثماري اعتيادي': 'Standard investment licence',
    'لرواد الأعمال وأصحاب المشاريع الناشئة الذين يرغبون في بدء نشاطهم في المملكة.': 'For entrepreneurs and startup founders who want to launch their business in Saudi Arabia.',
    'للمستثمرين والشركات الأجنبية القائمة التي تريد تأسيس شركة أو فرع في المملكة.': 'For investors and existing foreign companies setting up a company or branch in Saudi Arabia.',
    'لست متأكداً؟ اختر «اعتيادي» وسيراجع فريق إتقان حالتك ويقترح الأنسب.': 'Not sure? Choose "Standard" and the Itqan team will review your case and suggest the best fit.',
    'ترخيص ريادة الأعمال': 'Entrepreneur licence', 'متابعة طلب ريادة الأعمال ←': 'Continue entrepreneur application →', 'اختر نوع الترخيص أولاً': 'Choose the licence type first',
    'سنطلب منك بيانات قليلة عن نفسك ونشاطك، وصورة جواز السفر وصورة شخصية، وخمسة أسماء تجارية مقترحة. بعدها يجهّز لك فريق إتقان عرضاً بالتكلفة والمدة والمتطلبات.': 'We will ask for a few details about you and your business, a passport copy, a personal photo and five proposed trade names. The Itqan team then prepares a quote with cost, timeline and requirements.',
    'طلب ترخيص ريادة الأعمال': 'Entrepreneur licence application', 'أربع خطوات قصيرة، ثم يجهّز لك فريق إتقان مسار التأسيس والتكلفة والمستندات المطلوبة.': 'Four short steps — then the Itqan team prepares your setup path, cost and required documents.',
    'الخطوة 1 من 4': 'Step 1 of 4', 'الخطوة 2 من 4': 'Step 2 of 4', 'الخطوة 3 من 4': 'Step 3 of 4', 'الخطوة 4 من 4': 'Step 4 of 4',
    'الخطوة 1 من 5': 'Step 1 of 5', 'الخطوة 2 من 5': 'Step 2 of 5', 'الخطوة 3 من 5': 'Step 3 of 5', 'الخطوة 4 من 5': 'Step 4 of 5', 'الخطوة 5 من 5': 'Step 5 of 5',
    'خمس خطوات قصيرة، ثم يجهّز لك فريق إتقان مسار التأسيس والتكلفة والمستندات المطلوبة.': 'Five short steps — then the Itqan team prepares your setup path, cost and required documents.',
    'فكرة مشروعك': 'Your business idea', 'إجابات قصيرة بأسلوبك — نحوّلها نحن إلى ملف المشروع الريادي الذي تطلبه الحاضنة ووزارة الاستثمار. سطران لكل سؤال يكفيان.': 'Short answers in your own words — we turn them into the startup file the incubator and the Ministry of Investment require. Two lines per question is enough.',
    'ما المشكلة أو الحاجة التي يحلها مشروعك؟': 'What problem or need does your business solve?', 'ما الحل الذي تقدمه؟': 'What is your solution?', 'من عملاؤك المستهدفون؟': 'Who are your target customers?', 'كيف سيحقق المشروع دخلاً؟': 'How will the business make money?', 'ما الذي يميزك عن المنافسين؟': 'What sets you apart from competitors?', '(اختياري)': '(optional)', 'في أي مرحلة مشروعك الآن؟': 'What stage is your business at?', 'فكرة': 'Idea', 'نموذج أولي أو تجربة': 'Prototype or pilot', 'بدأت البيع فعلاً': 'Already selling',
    'مثال: المطاعم الصغيرة تخسر طلبات كثيرة لأنها لا تملك نظام توصيل خاصاً بها.': 'e.g. Small restaurants lose many orders because they have no delivery system of their own.', 'مثال: تطبيق يربط المطاعم بمندوبين مستقلين بعمولة أقل من التطبيقات الكبيرة.': 'e.g. An app connecting restaurants with freelance couriers at a lower commission than the big apps.', 'مثال: المطاعم والمقاهي الصغيرة في الرياض وجدة.': 'e.g. Small restaurants and cafés in Riyadh and Jeddah.', 'مثال: اشتراك شهري للمطعم + عمولة صغيرة على كل طلب.': 'e.g. A monthly subscription per restaurant plus a small fee per order.', 'مثال: خبرة 8 سنوات في قطاع المطاعم، وتقنية تسعير ذكية.': 'e.g. 8 years in the restaurant sector and smart pricing technology.',
    'صف المشكلة التي يحلها مشروعك في سطر على الأقل.': 'Describe the problem your business solves in at least one line.', 'صف الحل الذي تقدمه في سطر على الأقل.': 'Describe your solution in at least one line.', 'اكتب من هم عملاؤك المستهدفون.': 'Tell us who your target customers are.', 'اكتب كيف سيحقق المشروع دخلاً.': 'Tell us how the business will make money.', 'اختر مرحلة مشروعك الآن.': 'Choose your current business stage.',
    'المشكلة': 'Problem', 'الحل': 'Solution', 'العملاء المستهدفون': 'Target customers', 'مصدر الدخل': 'Revenue model', 'ما يميزك': 'Your edge', 'مرحلة المشروع': 'Stage',
    'عنك': 'About you', 'معلومات أساسية نحدد بها المتطلبات المناسبة لحالتك.': 'Basic details so we can determine the right requirements for you.',
    'ما جنسيتك؟': 'What is your nationality?', 'هل ترغب في الحصول على إقامة في المملكة بعد تأسيس الشركة؟': 'Would you like Saudi residency after the company is set up?',
    'لم أقرر بعد': 'Not decided yet', 'بريدك الإلكتروني الشخصي': 'Your personal email', 'رقم الجوال للتواصل': 'Contact mobile number',
    'شركتك ونشاطك': 'Your company & business', 'أخبرنا بما تريد أن تعمل فيه ومن سيكون معك.': 'Tell us what you want to do and who is with you.',
    'هل ستكون الشركة بشريك واحد أم أكثر؟': 'Will the company have one partner or more?', 'شريك واحد (أنا فقط)': 'One partner (just me)', 'أكثر من شريك': 'More than one partner',
    'ما مجال النشاط التجاري الذي ترغب في ممارسته؟': 'What business activity do you want to carry out?',
    'هل يوجد لديك شخص داخل المملكة يمكن تعيينه مديراً للشركة حالياً؟': 'Do you have someone in Saudi Arabia who could be appointed as the company manager now?',
    'لا، سأدير الشركة بنفسي': 'No, I will manage it myself', 'ما سبب رغبتك في تعيين مدير آخر بدلاً منك؟': 'Why would you like to appoint another manager instead of yourself?',
    'الاسم التجاري': 'Trade name', 'اقترح خمسة أسماء مرتبة حسب أفضليتك؛ نتحقق من توفرها ونحجز المتاح منها.': 'Suggest five names in order of preference; we check availability and reserve one.',
    'المستندات والمراجعة': 'Documents & review', 'ارفع المستندين، وراجع بياناتك قبل الإرسال.': 'Upload both documents and review your details before sending.',
    'صورة شخصية حديثة': 'Recent personal photo', 'صورة جواز السفر ساري المفعول': 'Copy of a valid passport', 'ما الأنسب لك؟': 'What suits you best?',
    'يمكنني الحضور': 'I can attend in person', 'أفضّل توكيل شخص داخل المملكة': 'I prefer a power of attorney for someone in Saudi Arabia',
    'إرسال الطلب': 'Submit application', 'حفظ التعديلات': 'Save changes', 'التالي ←': 'Next →', '→ السابق': '← Back',
    'وصل طلبك إلى فريق إتقان': 'Your application reached the Itqan team', 'أكمل طلب ترخيص ريادة الأعمال': 'Complete your entrepreneur licence application',
    'أربع خطوات قصيرة: بياناتك، نشاطك، الأسماء التجارية، والمستندات.': 'Four short steps: your details, business, trade names and documents.', 'متابعة الطلب': 'Continue application',
    'مراجعة حالتك': 'Case review', 'يدرس فريق إتقان بياناتك ومستنداتك.': 'The Itqan team studies your details and documents.', 'عرض واضح': 'A clear quote',
    'يصلك مسار التأسيس والتكلفة التقديرية والمستندات الإضافية إن لزمت.': 'You receive the setup path, estimated cost and any extra documents needed.',
    'بعد موافقتك وتوقيعك نبدأ الإجراءات ونحدّثك بكل مرحلة هنا.': 'Once you approve and sign, we start and update you at every stage here.',
    'عندك سؤال قبل الإرسال؟ راسلنا وسنرد عليك.': 'Have a question before sending? Message us and we will reply.', 'عن الحضور:': 'About attendance:',
    'قد يتطلب الإجراء حضورك عند الموافقة على عقد التأسيس، ويمكن في بعض الحالات إصدار وكالة لشخص داخل المملكة للتوقيع نيابة عنك، وفقاً للمتطلبات والإجراءات المعتمدة.': 'The process may require you to attend when the articles of association are approved; in some cases a power of attorney can be issued to someone in Saudi Arabia to sign on your behalf, according to the applicable requirements.',
    'الجنسية': 'Nationality', 'الإقامة': 'Residency', 'البريد': 'Email', 'الجوال': 'Mobile', 'الشركاء': 'Partners', 'مدير داخل المملكة': 'Manager in Saudi Arabia', 'النشاط': 'Activity', 'الأسماء التجارية': 'Trade names',
    'الاسم الأول (الأفضل)': '1st name (preferred)', 'الاسم الثاني': '2nd name', 'الاسم الثالث': '3rd name', 'الاسم الرابع': '4th name', 'الاسم الخامس': '5th name',
    'JPG أو PNG بخلفية فاتحة': 'JPG or PNG with a light background', 'صفحة البيانات واضحة — صورة أو PDF': 'Clear data page — image or PDF',
    'مثال: مصري، أردني، بريطاني': 'e.g. Egyptian, Jordanian, British', 'مثال: تطبيق لتوصيل الطلبات، متجر إلكتروني، استشارات تقنية...': 'e.g. a delivery app, an online store, tech consulting...',
    'ريادة أعمال': 'Entrepreneurship', 'صورة شخصية': 'Personal photo', 'جواز السفر': 'Passport',
    // ---------- الصفحة الرئيسية (بطاقات) ----------
    'شركتي': 'My company', 'شركتك قيد التأسيس': 'Your company (in formation)', 'مدير حسابك': 'Your account manager', 'فريق إتقان لخدمات الأعمال': 'Itqan Business Services team',
    'آخر دخول': 'Last sign-in', 'كل ما تحتاجه في مكان واحد': 'Everything you need, in one place', 'اضغط على أي بطاقة للانتقال مباشرة': 'Tap any card to go straight there',
    'رحلة التأسيس': 'Setup journey', 'لم يبدأ بعد': 'Not started yet', 'العرض والعقد': 'Offer & contract', 'يصدر بعد طلبك': 'Issued after your request',
    'معتمد · ': 'Approved · ', 'بانتظار قرارك · ': 'Awaiting your decision · ', 'المدفوعات': 'Payments', 'بعد اعتماد العرض': 'After the offer is approved',
    ' دفعة بانتظار السداد': ' payment(s) due', 'لا دفعات مستحقة': 'No payments due', ' ملف محفوظ': ' file(s) saved', 'ارفع مستنداتك بأمان': 'Upload your documents securely',
    ' رسالة من فريقك': ' message(s) from your team', 'تواصل مع فريقك': 'Talk to your team', 'طلباتي': 'My requests', 'آخر طلب: ': 'Latest request: ', 'ابدأ طلب تأسيس': 'Start an incorporation request',
    'خدمات إضافية': 'Extra services', 'محاسبة، موارد بشرية، تأشيرات وغيرها': 'Accounting, HR, visas and more', 'الاسم والتواصل والدولة': 'Name, contact and country',
    'دقيقتان فقط': 'Just 2 minutes', 'مكتمل ✓': 'Completed ✓', 'خدماتي': 'My services',
    // ---------- مركز القيادة (لوحة العميل) ----------
    'مرحباً': 'Welcome', 'راسل فريق إتقان': 'Message the Itqan team', 'من رحلة التأسيس': 'of your setup journey', 'رحلتك خطوة بخطوة': 'Your journey, step by step',
    'آخر رسائل فريق إتقان': 'Latest from the Itqan team', 'كل الرسائل': 'All messages', 'جارٍ تجهيز لوحتك…': 'Preparing your dashboard…',
    'مستشار مخصص يتابع طلبك ويرد على أسئلتك عن الإجراءات والمستندات والعرض.': 'A dedicated advisor follows your request and answers your questions about procedures, documents and your offer.',
    'المرحلة': 'Stage', 'منذ البدء': 'Since start', 'المسار': 'Path', 'تأسيس سعودي': 'Saudi incorporation', 'استثمار أجنبي': 'Foreign investment',
    'عرض السعر': 'Your quote', 'عرضك قيد التجهيز': 'Your quote is being prepared', 'لم يصدر عرض بعد': 'No quote yet',
    'يجهّز فريق إتقان عرضاً بسعر ومدة واضحين، وسيصلك إشعار فور جهوزيته.': 'The Itqan team is preparing a quote with a clear price and timeline. You will be notified as soon as it is ready.',
    'بعد إرسال طلبك يصلك عرض بسعر ومدة واضحين قبل أي التزام.': 'After you submit your request, you get a quote with a clear price and timeline before any commitment.',
    'معتمد ✓': 'Approved ✓', 'بانتظار قرارك': 'Awaiting your decision', 'العقد والدفعات': 'Contract & payments', 'مراجعة العرض والتوقيع': 'Review & sign the offer',
    'ملفاتك': 'Your files', 'إدارة الملفات': 'Manage files', 'رفع ملف': 'Upload a file', 'ملفات محفوظة بأمان في حسابك': 'files stored securely in your account',
    'لا توجد ملفات بعد — ارفع جواز السفر أو السجل عند طلبها': 'No files yet — upload your passport or registration when requested',
    'تقييم سريع لحالتك ومسار التأسيس الأنسب': 'A quick check of your case and the best setup path', 'تفاصيل نشاطك والشركة المطلوبة': 'Your business activity and the company you need',
    'سعر ومدة واضحان قبل أي التزام': 'A clear price and timeline before any commitment', 'اعتماد العرض وتوقيع العقد إلكترونياً': 'Approve the offer and e-sign the contract',
    'إصدار التراخيص والسجل التجاري': 'Licenses and commercial registration issued', 'شركتك جاهزة لبدء العمل': 'Your company is ready to operate',
    'تمت': 'Done', 'الآن': 'Now', 'قادمة': 'Upcoming', 'مكتملة': 'Completed', 'جاري العمل': 'In progress', 'بانتظارك': 'Waiting for you', 'لم تبدأ': 'Not started',
    'التوقيع': 'Signing', 'أنت': 'You', 'إ': 'I',
    'اكتمل تأسيس شركتك 🎉': 'Your company is incorporated 🎉', 'شركتك جاهزة لبدء العمل. فريق إتقان يرافقك أيضاً في خدمات ما بعد التأسيس.': 'Your company is ready to operate. The Itqan team can also support you after incorporation.',
    'خدمات ما بعد التأسيس ←': 'Post-incorporation services →',
    'تهانينا، اكتمل تأسيس شركتك!': 'Congratulations, your company is incorporated!', 'تحتاج دعماً في الموارد البشرية أو المحاسبة أو التسويق بعد التأسيس؟ أخبرنا باحتياجك وسنجهّز لك عرضاً.': 'Need HR, accounting or marketing support after incorporation? Tell us what you need and we will prepare a quote.',
    'راجع العرض ووافق عليه للمتابعة عبر منصة صمام من إتقان.': 'Review and accept the offer to continue on Simam by Itqan.', 'يمكنك الآن متابعة خدماتك أولاً بأول عبر منصة صمام من إتقان.': 'You can now follow your services on Simam by Itqan.',
    // ---------- تثبيت التطبيق على الجوال ----------
    'التطبيق على الجوال': 'Mobile app', 'ثبّت إتقان على شاشة جوالك لتفتح حسابك بضغطة واحدة وتصلك إشعارات طلباتك. لا يحتاج متجر تطبيقات.': 'Install Itqan on your phone to open your account in one tap and get notified about your requests. No app store needed.',
    'ثبّت التطبيق على جوالي': 'Install the app on my phone', 'أضف إتقان إلى الشاشة الرئيسية': 'Add Itqan to your home screen', 'ثبّت إتقان على جوالك': 'Install Itqan on your phone',
    'تابع طلب تأسيس شركتك بضغطة واحدة، وتصلك إشعارات بكل خطوة.': 'Follow your company setup in one tap, with a notification at every step.', 'تثبيت': 'Install', 'تمام': 'OK',
    'المشاركة': 'Share', '«إضافة»': '"Add"', '«تثبيت التطبيق»': '"Install app"', '«إضافة إلى الشاشة الرئيسية»': '"Add to Home Screen"', 'سفاري': 'Safari',
    'اضغط زر': 'Tap the', '(المربع الذي فيه سهم للأعلى) أسفل متصفح سفاري.': '(the square with an up arrow) at the bottom of Safari.', 'اضغط': 'Tap', '، فتظهر أيقونة إتقان على جوالك.': ', and the Itqan icon appears on your phone.',
    'افتح قائمة المتصفح (⋮) واختر': 'Open the browser menu (⋮) and choose', 'أو': 'or', 'انزل واختر': 'Scroll down and choose',
    'للتثبيت على الآيفون افتح هذه الصفحة من متصفح': 'To install on iPhone, open this page in', '، ثم اضغط مشاركة ← إضافة إلى الشاشة الرئيسية.': ', then tap Share → Add to Home Screen.',
    // ---------- رسائل الملفات ----------
    'لم يتم اختيار ملف': 'No file selected', 'حجم الملف أكبر من المسموح (': 'File is larger than allowed (', 'ميجا)': 'MB)',
    'نوع الملف غير مسموح. المسموح: PDF أو صورة (JPG/PNG) أو Word': 'File type not allowed. Allowed: PDF, image (JPG/PNG) or Word',

    // ---------- المصادقة الثنائية / كلمة المرور ----------
    'المصادقة الثنائية': 'Two-factor authentication',
    'حسابك أدمن، ولذلك يلزم تفعيل المصادقة الثنائية. افتح تطبيق مصادقة (Google Authenticator أو Microsoft Authenticator أو Authy) وامسح الرمز:': 'Your account is an admin account, so two-factor authentication is required. Open an authenticator app (Google Authenticator, Microsoft Authenticator or Authy) and scan the code:',
    'أو أدخل المفتاح يدوياً:': 'Or enter the key manually:', 'الرمز المكوّن من 6 أرقام': '6-digit code', 'تفعيل': 'Activate',
    'أدخل الرمز الحالي من تطبيق المصادقة:': 'Enter the current code from your authenticator app:',
    'تعذّر بدء التفعيل:': 'Could not start activation:', 'أدخل 6 أرقام': 'Enter 6 digits', 'الرمز غير صحيح، حاول مجدداً': 'Incorrect code, try again',
    'تعيين كلمة مرور جديدة': 'Set a new password', 'اكتب كلمة المرور الجديدة اللي تبي تستخدمها من الآن.': 'Enter the new password you want to use from now on.',
    'كلمة المرور الجديدة': 'New password', 'تأكيد كلمة المرور': 'Confirm password', 'حفظ كلمة المرور الجديدة': 'Save new password',
    'الرابط غير صالح أو منتهي الصلاحية.': 'The link is invalid or has expired.', 'ارجع لتسجيل الدخول': 'Go back to sign in',
    'وجرّب': 'and try', 'نسيت كلمة المرور': 'Forgot password', 'من جديد.': 'again.', 'كلمة المرور ضعيفة:': 'Weak password:',
    'كلمتا المرور غير متطابقتين': 'Passwords do not match', 'تم تغيير كلمة المرور بنجاح! جارٍ تحويلك لتسجيل الدخول...': 'Password changed! Redirecting you to sign in...',

    // ---------- بوصلة الجاهزية ----------
    'جاوب على الأسئلة اللي تنطبق عليك، واضغط': 'Answer the questions that apply to you, then press', 'إنهاء التقييم': 'Finish assessment', 'بالأسفل.': 'below.',
    'هل تمتلك شركة خارجية حالياً؟': 'Do you currently own a company abroad?', 'من أي دولة تفضل أن تكون شركتك الخارجية؟': 'Which country would you prefer your foreign company to be in?',
    'بما إنك لا تملك شركة خارجية حالياً، سيقوم فريق إتقان بتوفير شركة مناسبة لك.': 'Since you do not own a foreign company, the Itqan team will provide a suitable one for you.',
    'ما هو نوع النشاط المطلوب؟': 'What type of activity do you need?', 'ما نوع النشاط المطلوب؟': 'What type of activity do you need?',
    'خدمي': 'Services', 'صناعي': 'Industrial', 'زراعي': 'Agricultural', 'تجاري': 'Commercial',
    'ما هي جنسيتك؟': 'What is your nationality?', 'هل الشركة ذات مسؤولية محدودة (LLC)؟': 'Is the company a limited liability company (LLC)?',
    'هل تمتلك عقد تأسيس ساري للشركة؟': 'Does the company have a valid articles of association?', 'هل لديك قوائم مالية مدققة لمدة عام على الأقل؟': 'Do you have audited financial statements for at least one year?',
    'ما اسم شركتك الأجنبية؟': 'What is the name of your foreign company?', 'في أي دولة الشركة مسجّلة؟': 'In which country is the company registered?',
    'مستندات شركتك الخارجية (اختياري الآن)': 'Your foreign company documents (optional for now)', 'يمكنك رفعها لاحقاً من': 'You can upload them later from', 'إن أحببت.': 'if you prefer.',
    'تصديق الوثائق من السفارة السعودية بالبلد الأم': 'Attest documents at the Saudi embassy in the home country', 'شحن الوثائق': 'Ship the documents',
    'التقديم على رخصة الاستثمار': 'Apply for the investment license', 'الحصول على رخصة الاستثمار': 'Obtain the investment license',
    'حجز الاسم التجاري': 'Reserve the trade name', 'تأسيس الشركة وعقد التأسيس': 'Incorporate the company and articles of association',
    'فتح ملف الموارد البشرية': 'Open the HR file', 'فتح الملفات الحكومية': 'Open government files',
    'عقد التأسيس (الشركة الأم)': 'Articles of association (parent company)', 'جواز سفر ممثل الشركة': "Company representative's passport", 'السجل التجاري الأجنبي': 'Foreign commercial registration',
    'الرجاء الإجابة على السؤال الأول على الأقل': 'Please answer at least the first question',
    'لا تمتلك شركة أجنبية حالياً — سيقوم فريق إتقان بتوفير شركة مناسبة لك، ويمكنك طلب العروض مباشرة.': 'You do not own a foreign company — the Itqan team will provide a suitable one, and you can request offers right away.',
    'تعديل الشكل القانوني للشركة ليصبح ذا مسؤولية محدودة (LLC)': 'Change the legal form of the company to an LLC', 'استخراج أو تجهيز عقد تأسيس ساري للشركة': 'Obtain or prepare valid articles of association',
    'إعداد قوائم مالية مدققة لمدة عام على الأقل': 'Prepare audited financial statements for at least one year',
    'ملفك يحتاج بعض النقاط قبل التأسيس — راجع مراحل التنفيذ بلوحتك.': 'Your file needs a few items before incorporation — check the steps on your dashboard.',

    // ---------- اختيار الدولة / قريباً / نوع التأسيس ----------
    'ننطلق قريباً في': 'Coming soon to', 'هذه الدولة': 'this country', 'نعمل حالياً على إتاحة خدمات تأسيس الشركات في': 'We are working on launching company incorporation services in',
    'عبر منصة مبتدأ.': 'through the Mubtada platform.', 'عبر منصة مبتدأ من إتقان.': 'through the Mubtada by Itqan platform.',
    'سجّلنا طلبك، وسنُعلمك فور الإطلاق. يمكنك بالتواصل مع فريقنا الآن إن كان لديك استفسار عاجل.': "We've recorded your request and will notify you at launch. You can contact our team now if you have an urgent question.",
    'تواصل معنا على واتساب ←': 'Contact us on WhatsApp →', '← تغيير الدولة': '← Change country',
    'في أي دولة ترغب بتأسيس شركتك؟': 'In which country do you want to set up your company?', 'يمكنك تغيير هذا الاختيار لاحقاً من صفحة «بياناتي».': 'You can change this later from "My Profile".',
    'ما نوع التأسيس الذي تحتاجه؟': 'What type of incorporation do you need?', 'استثمار أجنبي': 'Foreign investment',
    'أنت مستثمر غير سعودي، وتريد تأسيس شركة في السعودية بملكية أجنبية.': 'You are a non-Saudi investor who wants to set up a foreign-owned company in Saudi Arabia.',
    'مواطن سعودي': 'Saudi national', 'أنت مواطن سعودي، وتريد تأسيس شركة محلية لك.': 'You are a Saudi national who wants to set up a local company.',

    // ---------- لوحة العميل ----------
    'مرحباً بك،': 'Welcome,', 'هذه لوحتك الخاصة من فريق إتقان — تابع حالة ملفك وطلباتك من مكان واحد': 'Your personal dashboard from the Itqan team — follow your file and requests in one place',
    'مرحباً،': 'Hello,',
    // ---------- خطوتك التالية (لوحة العميل) — نسخة منقّحة ----------
    'دقيقتان من الأسئلة تكفي لنحدد مسار التأسيس الأنسب لحالتك بدقة.': 'Two minutes of questions are enough for us to pinpoint the right incorporation path for your case.',
    'سؤالان مباشران، ثم يجهّز لك فريق إتقان عرض سعر تأسيس مخصصاً.': 'Two direct questions, then the Itqan team prepares a custom incorporation quote for you.',
    'بضعة أسئلة عن نشاطك التجاري تكفي ليجهّز لك فريق إتقان عرضاً دقيقاً.': 'A few questions about your business activity are enough for the Itqan team to prepare an accurate quote.',
    'فريق إتقان يراجع طلبك الآن': 'The Itqan team is reviewing your request now',
    'لا إجراء مطلوب منك حالياً — سنرسل إشعاراً فور جهوزية عرضك، عادةً خلال يومي عمل.': 'No action is needed from you right now — we’ll notify you as soon as your quote is ready, usually within two business days.',
    'راجع تفاصيل العرض والسعر، وإن ناسبك اعتمده ووقّعه إلكترونياً في دقائق.': 'Review the offer details and price, and if it suits you, accept and sign it electronically in minutes.',
    'فريق إتقان بحاجة لردّك': 'The Itqan team needs your response',
    'عقدك جاهز للتوقيع': 'Your contract is ready to sign',
    'راجع بنود العقد ووقّعه إلكترونياً لنبدأ تنفيذ إجراءات التأسيس فوراً.': 'Review the contract terms and sign it electronically so we can start the incorporation procedures right away.',
    'بعد السداد، اضغط «أبلغنا بالسداد» في صفحة العروض ليؤكد فريق إتقان الاستلام.': 'After payment, click "Let us know you’ve paid" on the offers page so the Itqan team can confirm receipt.',
    'فريق إتقان يعمل على إجراءات تأسيس شركتك رسمياً. تابع كل مرحلة أولاً بأول.': 'The Itqan team is officially processing your company’s incorporation. Follow every stage step by step.',
    'مرحلتك الحالية': 'Current stage', 'عدد الطلبات': 'Requests', 'عدد العروض': 'Offers', 'يوم منذ بداية الطلب': 'days since the request started',
    '💬 آخر رسائل من فريق إتقان': '💬 Latest messages from the Itqan team', 'فتح كل الرسائل والرد': 'Open all messages and reply',
    'بانتظار طلب تأسيس': 'Awaiting an incorporation request', 'قبل التقييم': 'Before assessment', 'بانتظار عروض': 'Awaiting offers', 'بانتظار طلب عروض': 'Awaiting a quote request',
    '🎉 تهانينا، اكتمل تأسيس شركتك!': '🎉 Congratulations, your company is incorporated!',
    'تحتاج دعماً في الموارد البشرية أو المحاسبة أو التسويق أو غيرها بعد التأسيس؟ أخبرنا باحتياجك وسنجهّز لك عرضاً مخصصاً.': 'Need support with HR, accounting, marketing or anything else after incorporation? Tell us what you need and we will prepare a tailored offer.',
    'اطلب خدمات ما بعد التأسيس ←': 'Request post-incorporation services →', '📩 وصلك عرض لخدمات ما بعد التأسيس': '📩 You received an offer for post-incorporation services',
    'راجع العرض ووافق عليه للمتابعة — بعد القبول يصبح بإمكانك الدخول إلى منصة صمام من إتقان لمتابعة خدماتك.': 'Review and accept the offer to continue — after acceptance you can access Simam by Itqan to follow your services.',
    'مراجعة العرض ←': 'Review offer →', '🎉 خدماتك بعد التأسيس جاهزة': '🎉 Your post-incorporation services are ready',
    'يمكنك الآن الدخول إلى منصة صمام من إتقان لمتابعة خدماتك أولاً بأول.': 'You can now access Simam by Itqan to follow your services as they progress.',
    'الذهاب إلى صمام من إتقان ←': 'Go to Simam by Itqan →', 'لا توجد رسائل حتى الآن.': 'No messages yet.',
    'صمام من إتقان': 'Simam by Itqan',

    // ---------- ملفاتي ----------
    'رفع مستند جديد': 'Upload a new document', 'نوع المستند': 'Document type', 'الملف': 'File', 'رفع المستند': 'Upload document',
    'مستنداتي المرفوعة': 'My uploaded documents', 'تاريخ الرفع': 'Upload date', 'أدخل نوع المستند واختر الملف': 'Enter the document type and choose a file',
    'تم رفع المستند بنجاح.': 'Document uploaded successfully.',

    // ---------- رحلة الطلب ----------
    'بانتظار ردك': 'Awaiting your reply', 'فشل جلب الطلب:': 'Failed to load the request:', 'ما عندك طلب تأسيس حالياً.': 'You have no incorporation request yet.',
    'رحلة الطلب تبدأ بعد ما توافق على عرض من العروض الواردة.': 'The journey starts once you accept one of the offers you receive.', 'شوف العروض': 'View offers',
    'مراحل التنفيذ بتظهر هنا قريباً.': 'The execution steps will appear here soon.',
    'يوم منذ البدء — تجاوزنا المدة المتوقعة (': 'days since start — we passed the expected duration (', 'يوم) بـ': 'days) by',
    'يوم، وفريقنا يعمل على إنهائها بأسرع وقت': 'days, and our team is working to finish as soon as possible',
    'يوم منذ البدء — ضمن المدة المتوقعة بعقدك (': 'days since start — within the expected duration in your contract (',
    'يوم منذ بدء رحلتك': 'days since your journey started', 'مراحل مكتملة': 'stages completed',
    'اكتب ردّك هنا (لو مو محتاج ترفع ملف)...': "Write your reply here (if you don't need to upload a file)...",
    '📝 إرسال الرد المكتوب': '📝 Send written reply', '📤 رفع ملف بدل ذلك': '📤 Upload a file instead', 'اكتب ردّك أولاً': 'Write your reply first',

    // ---------- الرسائل ----------
    'الرسائل مع فريق إتقان': 'Messages with the Itqan team', 'لا توجد رسائل بعد — ابدأ المحادثة بكتابة رسالة بالأسفل.': 'No messages yet — start the conversation by writing below.',
    'تعذر تحديد جهة الإدارة': 'Could not find the support team', 'اكتب رسالة...': 'Write a message...', 'اكتب رسالتك...': 'Write your message...',

    // ---------- العروض ----------
    'توقيع اعتماد العرض': 'Sign to accept the offer', 'بتوقيعك هنا، أنت توافق رسمياً على شروط هذا العرض.': 'By signing here, you formally accept the terms of this offer.',
    'الاسم الكامل': 'Full name', 'التوقيع (ارسم بإصبعك أو الماوس)': 'Signature (draw with your finger or mouse)', 'مسح التوقيع': 'Clear signature',
    'تأكيد القبول والتوقيع': 'Confirm acceptance and sign', 'العروض الواردة': 'Received offers', 'ما عندك طلب تأسيس، فما فيه عروض بعد.': 'You have no incorporation request, so there are no offers yet.',
    'اطلب عروض من هنا': 'Request offers here', 'لا توجد عروض بعد — سيتواصل معك مقدمو الخدمة قريباً.': 'No offers yet — we will contact you soon.',
    'مقدّم الخدمة': 'Service provider', 'السعر': 'Price', 'مدة التنفيذ': 'Duration', 'قبول العرض': 'Accept offer', 'محادثة': 'Chat', 'الدفعات': 'Payments',
    'لا توجد دفعات مسجّلة بعد من إتقان.': 'No payments recorded by Itqan yet.', '✅ مؤكَّدة من إتقان': '✅ Confirmed by Itqan',
    'أبلغتَ بالسداد — بانتظار مطابقة إتقان': 'You reported payment — awaiting Itqan confirmation', 'بانتظار سدادك': 'Awaiting your payment', 'أبلغنا بالسداد': 'Report payment',
    'اكتب اسمك الكامل': 'Enter your full name', 'وقّع بخط يدك بالمساحة أعلاه': 'Sign by hand in the area above',
    'ر.س': 'SAR',

    // ---------- خدمات ما بعد التأسيس ----------
    'كل ما تحتاجه لإدارة شركتك بعد التأسيس، مباشرة من فريق إتقان': 'Everything you need to run your company after incorporation, directly from the Itqan team',
    'موارد بشرية': 'Human resources', 'توظيف وتعيين': 'Recruitment and hiring', 'إدارة منصات حكومية (قوى، مقيم، مدد)': 'Government platforms (Qiwa, Muqeem, Mudad)',
    'كتابة السياسات الداخلية': 'Writing internal policies', 'إدارة شؤون الموظفين اليومية': 'Day-to-day employee affairs',
    'حسابات': 'Accounting', 'مسك دفاتر وقيود محاسبية': 'Bookkeeping and journal entries', 'إعداد القوائم المالية': 'Financial statements',
    'الإقرارات الضريبية (VAT/الزكاة)': 'Tax returns (VAT/Zakat)', 'إعداد الرواتب (Payroll)': 'Payroll',
    'تسويق': 'Marketing', 'إدارة حسابات التواصل الاجتماعي': 'Social media management', 'حملات إعلانية مدفوعة': 'Paid ad campaigns',
    'تحسين محركات البحث SEO': 'Search engine optimization (SEO)', 'تصميم هوية بصرية ومحتوى': 'Visual identity and content design',
    'تشغيل': 'Operations', 'إعداد الإجراءات التشغيلية اليومية': 'Daily operating procedures', 'إدارة سلسلة التوريد': 'Supply chain management',
    'إدارة خدمة العملاء': 'Customer service management', 'أتمتة العمليات': 'Process automation',
    'إدارة': 'Management', 'بناء الهيكل التنظيمي': 'Organizational structure', 'وضع الخطط الاستراتيجية': 'Strategic planning',
    'التقارير الإدارية الدورية': 'Periodic management reports', 'تدريب وتأهيل الكوادر الإدارية': 'Training management staff',
    'إدارة مشاريع': 'Project management', 'تخطيط وجدولة المشاريع': 'Project planning and scheduling', 'متابعة التنفيذ والتقارير': 'Execution tracking and reporting',
    'إدارة الميزانيات': 'Budget management', 'إدارة المخاطر': 'Risk management',
    'حوكمة': 'Governance', 'صياغة اللوائح الداخلية': 'Drafting internal regulations', 'الامتثال التنظيمي (Compliance)': 'Regulatory compliance',
    'إعداد سياسات مكافحة غسل الأموال': 'Anti-money-laundering policies', 'هيكلة مجلس الإدارة/اللجان': 'Board and committee structure',
    'اختر ما تحتاجه': 'Choose what you need', 'اختر الخدمات اللي تحتاجها، وحدّد المطلوب بالتفصيل، وفريق إتقان يجهّز لك عرض سعر مخصص.': 'Choose the services you need and describe them in detail, and the Itqan team will prepare a tailored quote.',
    'ملاحظات إضافية (اختياري)': 'Additional notes (optional)', 'طلب عرض سعر': 'Request a quote',
    'قيد المراجعة — بانتظار عرض من إتقان': 'Under review — awaiting an offer from Itqan', 'وصلك عرض سعر': 'You received a quote',
    'تم القبول ✓': 'Accepted ✓', 'تم الرفض': 'Rejected', 'طلبك الحالي': 'Your current request', 'حالة الطلب:': 'Request status:',
    'عرض التفاصيل الكاملة': 'View full details', 'عرض الاتفاقية والتوقيع': 'View agreement and sign',
    '🎉 الانتقال إلى صمام من إتقان لمتابعة خدماتك ←': '🎉 Go to Simam by Itqan to follow your services →',
    'طلب جديد': 'New request', '(بدون تحديد فرعي)': '(no sub-item selected)', 'اختر خدمة واحدة على الأقل': 'Choose at least one service',
    'جارٍ تجهيز الدخول...': 'Preparing sign-in...',
    'تعذر تجهيز الدخول التلقائي — تأكد إن شركتك اكتمل تأسيسها أولاً، أو جرّب تسجّل دخول يدوياً على simam.itqanbs.sa': 'Automatic sign-in failed — make sure your company is fully incorporated, or sign in manually at simam.itqanbs.sa',
    'تعذر تجهيز الدخول التلقائي، جرّب تسجّل دخول يدوياً على simam.itqanbs.sa': 'Automatic sign-in failed, try signing in manually at simam.itqanbs.sa',

    // ---------- بياناتي ----------
    'رقم الجوال (مع رمز الدولة)': 'Mobile number (with country code)', 'الوسيلة المفضلة للتواصل': 'Preferred contact method', 'حفظ التغييرات': 'Save changes',
    'الدولة ونوع التأسيس': 'Country and incorporation type', 'دولة التأسيس': 'Country of incorporation', 'نوع التأسيس': 'Incorporation type',
    'تغيير هذا الاختيار لا يؤثر على طلباتك الحالية، ويُستخدم فقط للطلبات الجديدة.': 'Changing this does not affect your current requests; it only applies to new ones.',
    'تم الحفظ — يطبَّق على طلباتك الجديدة.': 'Saved — applies to your new requests.', 'تم الحفظ — سيتم تحويلك لصفحة الانتظار.': 'Saved — redirecting you to the waiting page.',
    'رقم الجوال غير صحيح — لازم يبدأ برمز الدولة، مثال: 966501234567+': 'Invalid mobile number — it must start with the country code, e.g. +966501234567',
    'تم الحفظ بنجاح.': 'Saved successfully.', 'الاسم': 'Name', 'رقم الجوال': 'Mobile number',

    // ---------- طلب العروض ----------
    'أخبرنا أكثر عن طلبك': 'Tell us more about your request',
    'هذه الأسئلة تساعد فريق إتقان على تقديم عرض دقيق لحالتك — لا حاجة لرفع أي مستندات الآن.': 'These questions help the Itqan team give you an accurate offer — no documents needed now.',
    '📊 تحتاج دراسة جدوى قبل التأسيس؟': '📊 Need a feasibility study before incorporating?',
    'إتقان توفّر دراسات جدوى ودراسات متخصصة عبر متجرها الإلكتروني، لمساعدتك على اتخاذ قرار التأسيس بثقة قبل أن تمضي قدماً.': 'Itqan offers feasibility and specialist studies in its online store, to help you decide with confidence before moving ahead.',
    'تصفح متجر الدراسات ←': 'Browse the studies store →', 'تعذر تحميل الطلب.': 'Could not load the request.',
    'لم يعد بإمكانك تعديل هذا الطلب — تواصل مع فريق إتقان أو قدّم طلباً جديداً.': 'You can no longer edit this request — contact the Itqan team or submit a new one.',
    'تعديل طلبك': 'Edit your request', 'لديك حتى ساعتين من وقت التقديم لتعديل طلبك، طالما ما وصلك عرض بعد.': 'You have up to two hours after submitting to edit your request, as long as no offer has arrived.',
    'ما هي سنة آخر ميزانية مدققة للشركة؟': "What is the year of the company's latest audited financial statement?", '2022 أو أقدم': '2022 or earlier', 'لا توجد ميزانية مدققة': 'No audited statement',
    'هل تم تصديق الأوراق من الخارجية في البلد الأم؟': 'Have the documents been attested by the foreign ministry in the home country?',
    'هل تم تصديق المستندات من السفارة السعودية؟': 'Have the documents been attested by the Saudi embassy?',
    'هل أنت زائر حالي بالمملكة، أم مقيم، أم خارج المملكة؟': 'Are you currently visiting Saudi Arabia, a resident, or outside the Kingdom?',
    'زائر حالي بالمملكة': 'Currently visiting', 'مقيم بالمملكة': 'Resident in Saudi Arabia', 'خارج المملكة': 'Outside Saudi Arabia',
    'هل ترغب بالاستحواذ على شركة سعودية قائمة أم إنشاء شركة جديدة؟': 'Do you want to acquire an existing Saudi company or set up a new one?',
    'استحواذ على شركة قائمة': 'Acquire an existing company', 'إنشاء شركة جديدة': 'Set up a new company',
    'هل المدير العام المعيّن بالشركة مقيم داخل المملكة أم خارجها؟': 'Is the appointed general manager resident inside or outside the Kingdom?',
    'مقيم داخل المملكة': 'Resident inside the Kingdom', 'مقيم خارج المملكة': 'Resident outside the Kingdom',
    'هل يملك المدير العام بالشركة الأم صلاحيات تأسيس شركة بالخارج؟': 'Does the general manager of the parent company have authority to set up a company abroad?',
    'الرجاء تعبئة الحقول الأساسية على الأقل': 'Please fill in at least the main fields', 'الرجاء تعبئة كل الحقول': 'Please fill in all fields',
    'بما أن ملفك غير جاهز بعد، تساعدنا هذه الأسئلة على توجيهك لعرض متخصص بالاستحواذ على شركة مناسبة لك.': 'Since your file is not ready yet, these questions help us direct you to a specialised offer to acquire a suitable company.',
    'ما جنسية المنشأة المطلوب الاستحواذ عليها؟': 'What is the nationality of the company you want to acquire?', 'مثال: الإمارات، مصر، بريطانيا...': 'e.g. UAE, Egypt, UK...',
    'هل ترغب أن يكون لديك شركاء أم ملكية كاملة 100%؟': 'Do you want partners or 100% full ownership?', 'ملكية كاملة 100%': '100% full ownership', 'وجود شركاء': 'With partners',
    'هل أنت مقيم بالمملكة أم خارجها؟': 'Are you resident in the Kingdom or outside it?', 'اختر...': 'Choose...',

    // ---------- طلبات التأسيس ----------
    '+ طلب عرض سعر جديد': '+ New quote request', 'فضلاً أكمل تقييم الجاهزية أولاً للحصول على عروض.': 'Please complete the Readiness Assessment first to get offers.',
    'ما عندك أي طلب تأسيس حالياً.': 'You have no incorporation requests yet.', 'قيد المراجعة — فريق إتقان يجهّز عرضك': 'Under review — the Itqan team is preparing your offer',
    'وصلك عرض — بانتظار موافقتك': 'Offer received — awaiting your approval', 'تم اختيار عرض': 'Offer selected', 'مكتمل': 'Completed', 'ملغى': 'Cancelled',
    '· تاريخ الطلب:': '· Request date:', 'عرض العروض': 'View offers', 'تعديل الطلب': 'Edit request',

    // ---------- تقييم الوضع (مواطن سعودي) ----------
    'أجب على سؤالين فقط، وسنجهّز لك عرض سعر التأسيس.': 'Answer just two questions and we will prepare your incorporation quote.',
    'مؤسسة فردية': 'Sole proprietorship', 'شركة ذات مسؤولية محدودة (شخص واحد)': 'Single-person LLC', 'شركة ذات مسؤولية محدودة': 'Limited liability company',
    'شركة مساهمة مغلقة (شخص واحد)': 'Single-person closed joint-stock company', 'شركة مساهمة مغلقة': 'Closed joint-stock company', 'شركة مساهمة مبسطة': 'Simplified joint-stock company', 'شركة مهنية': 'Professional company',
    'تعديل تقييمك': 'Edit your assessment', 'هل تم تحديد نوع الكيان؟': 'Have you decided on the entity type?', 'نوع الكيان': 'Entity type',
    'هل تم اختيار الاسم التجاري؟': 'Have you chosen the trade name?', 'الرجاء الإجابة على سؤال نوع الكيان.': 'Please answer the entity type question.',
    'الرجاء اختيار نوع الكيان.': 'Please choose the entity type.', 'الرجاء الإجابة على سؤال الاسم التجاري.': 'Please answer the trade name question.',

    // ---------- عرض السعر ----------
    '→ رجوع': '← Back', '🖨️ طباعة / حفظ PDF': '🖨️ Print / Save PDF', 'لم يتم تحديد عرض.': 'No offer specified.',
    'تعذر عرض هذا العرض (قد لا تملك صلاحية الوصول إليه).': 'This offer cannot be shown (you may not have access).', 'لم يحدَّد نطاق خدمات.': 'No scope of services defined.',
    'الخدمة': 'Service', 'الرسم التقديري': 'Estimated fee', 'الإجمالي التقديري (يتحمّله العميل)': 'Estimated total (paid by the client)',
    'عرض تقديم خدمات —': 'Service offer —', 'النشاط:': 'Activity:', '· تاريخ العرض:': '· Offer date:', '· مدة التنفيذ:': '· Duration:',
    'يوم عمل تقريباً': 'working days approx.', 'ثالثاً: الرسوم الحكومية التقديرية': 'Third: Estimated government fees', 'رابعاً: المقابل المالي': 'Fourth: Fees',
    'أتعاب': 'Fees', '(غير شامل ضريبة القيمة المضافة)': '(excluding VAT)',
    '% على الخدمات المحاسبية والموارد البشرية والدعم التشغيلي بعد اكتمال التأسيس.': '% on accounting, HR and operational support services after incorporation.',
    'تحميل الملف المرفق': 'Download attachment', 'تم اعتماد العرض': 'Offer accepted', 'بانتظار اعتماد العميل': 'Awaiting client approval',

    // ---------- بوابة إتقان (portal.html) ----------
    'بوابة إتقان': 'Itqan Portal', 'البوابة': 'Portal', 'أهلاً': 'Welcome',
    'البوابة تجمع منصات إتقان الثلاث بحساب واحد: متجر إتقان للدراسات، ومبتدأ للتأسيس، وصمّام للتشغيل.': 'The portal brings Itqan’s three platforms together in one account: Itqan Store for studies, Mubtada for incorporation, and Simam for operations.',
    'منصة متجر إتقان': 'Itqan Store platform', 'قبل أن تبدأ': 'Before you start', 'الدراسات والاستشارات': 'Studies & consulting',
    'دراسات الجدوى، وخطط العمل، وتقييم الشركات، والاستشارات الإدارية، بعرض سعر واضح.': 'Feasibility studies, business plans, company valuation and management consulting, with a clear price offer.',
    'تصفّح الخدمات': 'Browse services', 'منصة مبتدأ': 'Mubtada platform', 'عند التأسيس': 'At incorporation', 'تأسيس شركتك': 'Incorporate your company',
    'تأسيس الشركات للسعوديين والمستثمرين الأجانب، والترخيص الاستثماري، ومتابعة كل مرحلة.': 'Company formation for Saudis and foreign investors, investment licensing, and tracking every stage.',
    'ابدأ أو تابع التأسيس': 'Start or continue incorporation', 'منصة صمّام': 'Simam platform', 'بعد التأسيس': 'After incorporation', 'خدمات التشغيل (صمّام)': 'Operations services (Simam)',
    'الموارد البشرية، والمحاسبة، والامتثال، والخدمات الحكومية لشركتك، مع متابعة كل طلب لحظة بلحظة.': 'HR, accounting, compliance and government services for your company, with live tracking of every request.',
    'تعرّف على الخدمة': 'Learn about the service', 'افتح طلبات شركتك': 'Open your company requests',
    'طلباتي': 'My requests', 'تصفية الطلبات': 'Filter requests', 'كل الخدمات': 'All services', 'التأسيس': 'Incorporation', 'التشغيل': 'Operations',
    'الطلب': 'Request', 'الحالة': 'Status', 'التاريخ': 'Date', 'فتح': 'Open',
    'لا توجد طلبات في هذه الخدمة.': 'No requests for this service.', 'لا توجد طلبات بعد. اختر خدمة من الأعلى لتبدأ.': 'No requests yet. Choose a service above to get started.',
    'تعذّر تحميل الطلبات. حدّث الصفحة أو راسلنا على واتساب.': 'Couldn’t load your requests. Refresh the page or message us on WhatsApp.', 'جارٍ التحميل…': 'Loading…',
    'بانتظار العروض': 'Awaiting offers', 'قيد المراجعة': 'Under review', 'قيد التنفيذ': 'In progress', 'مكتمل': 'Completed',
    'وصلك عرض سعر': 'You received a price offer', 'مقبول': 'Accepted', 'مرفوض': 'Rejected', 'ملغي': 'Cancelled',
    'جديد': 'New', 'بانتظار اعتمادك': 'Awaiting your approval', 'طلبت تعديلاً': 'You requested a revision', 'بانتظار الملف النهائي': 'Awaiting final file',
    'بانتظار اعتماد شركتك': 'Awaiting your company’s approval', 'مرفوض من الشركة': 'Rejected by the company',
    'بانتظار السداد': 'Awaiting payment', 'مراجعة السداد': 'Payment under review', 'مدفوع': 'Paid', 'تم التسليم': 'Delivered',

    // ---------- بوصلة الجاهزية + قريباً ----------
    'جاوب على الأسئلة اللي تنطبق عليك، واضغط "إنهاء التقييم" بالأسفل.': 'Answer the questions that apply to you, then click "Finish assessment" below.',
    'يمكنك رفعها لاحقاً من "ملفاتي" إن أحببت.': 'You can upload these later from "My files" if you prefer.',
    'عبر منصة مبتدأ. سجّلنا طلبك، وسنُعلمك فور الإطلاق. يمكنك بالتواصل مع فريقنا الآن إن كان لديك استفسار عاجل.': 'via the Mubtada platform. We’ve logged your request and will notify you as soon as it launches. You can contact our team now if you have an urgent question.',

    // ---------- بوابة إتقان (portal.html) — تتمة الشريط الجانبي ----------
    'خدماتك': 'Your services', 'حسابي': 'My account', 'تأسيس الشركات': 'Company formation',

    // ---------- الصفحة الرئيسية index.html ----------
    'بوابة إتقان: الدراسات وتأسيس الشركات وخدمات التشغيل بحساب واحد': 'Itqan Portal: studies, company formation and operations in one account',
    'من فكرة مشروعك إلى': 'From your business idea to', 'شركة تعمل': 'a running company', '، في بوابة واحدة': ', in one portal',
    'بوابة إتقان تجمع ثلاث منصات تخدم منشأتك في كل مرحلة: تطلب دراسة مشروعك، ثم نؤسس شركتك، ثم ندير خدماتها التشغيلية. تسجّل مرة واحدة، وتتابع كل طلباتك من مكان واحد.': 'The Itqan Portal brings three platforms together to serve your business at every stage: request a study for your project, then we incorporate your company, then we run its operations. Sign up once, and track every request in one place.',
    'أنشئ حسابك مجاناً': 'Create your free account', 'التسجيل مجاني، وتدفع فقط مقابل الخدمة التي تطلبها.': 'Registration is free — you only pay for the service you request.',
    'رحلة منشأتك داخل البوابة': 'Your company’s journey through the portal', 'خدمات التشغيل': 'Operations services',
    'ثلاث منصات، ولكل مرحلة منصتها': 'Three platforms, one for every stage',
    'تستطيع استخدام منصة واحدة فقط، أو أن تمر بالمراحل الثلاث مع فريق إتقان نفسه.': 'Use a single platform on its own, or move through all three stages with the same Itqan team.',
    'دراسات الجدوى وخطط العمل': 'Feasibility studies and business plans', 'تقييم الشركات': 'Company valuation', 'الاستشارات الإدارية والحوكمة': 'Management and governance consulting',
    'ادخل المنصة': 'Open the platform', 'تأسيس الشركات للسعوديين': 'Company formation for Saudis', 'الترخيص الاستثماري للمستثمر الأجنبي': 'Investment licensing for foreign investors',
    'متابعة كل مرحلة حتى السجل التجاري': 'Tracking every stage through to the commercial registration',
    'الموارد البشرية والمحاسبة': 'HR and accounting', 'الخدمات الحكومية والامتثال': 'Government services and compliance',
    'تذكير بالتزامات شركتك قبل مواعيدها': 'Reminders for your company’s obligations before they’re due',
    'ماذا تكسب من البوابة؟': 'What do you gain from the portal?', 'بدل ثلاثة حسابات وثلاثة مواقع، مكان واحد لكل ما يخص منشأتك.': 'Instead of three accounts and three websites, one place for everything your business needs.',
    'حساب واحد': 'One account', 'تسجّل مرة واحدة وتدخل المنصات الثلاث دون تسجيل جديد.': 'Sign up once and access all three platforms without registering again.',
    'طلباتك في قائمة واحدة': 'All your requests in one list', 'ترى حالة كل طلباتك من المنصات الثلاث في صفحة واحدة.': 'See the status of every request from all three platforms on one page.',
    'فريق واحد يرافقك': 'One team with you throughout', 'الفريق الذي درس مشروعك هو من يؤسسه ويتابع تشغيله.': 'The same team that studied your project incorporates it and runs its operations.',
    'مثال توضيحي': 'Illustrative example', 'الدراسات': 'Studies', 'دراسة جدوى مطعم': 'Restaurant feasibility study',
    'تأسيس شركة ذات مسؤولية محدودة': 'LLC incorporation', 'تسجيل الموظفين في التأمينات': 'Registering employees for social insurance', 'تجديد رخصة البلدية': 'Renewing the municipal license',
    'منصات أخرى من إتقان': 'Other Itqan platforms', 'منصات مستقلة لاحتياجات مختلفة، تفتح في موقعها الخاص.': 'Independent platforms for different needs, each opening on its own site.',
    'استرداد': 'Estirdad', 'تحصيل الديون المتعثرة عبر مكاتب معتمدة.': 'Collecting overdue debts through accredited collection offices.',
    'سوق الأفندي': 'Al Afandi Marketplace', 'بيع المنشآت والشراكة والاستثمار، وركن الأسر المنتجة.': 'Buying and selling businesses, partnerships and investment, plus Rukn for home-based businesses.',
    'وثيق': 'Wathiq', 'إدارة مكاتب المحاماة: القضايا والجلسات والموكلون.': 'Law-firm management: cases, sessions and clients.',
    'أسئلة شائعة': 'Frequently asked questions', 'هل أحتاج حساباً لكل منصة؟': 'Do I need a separate account for each platform?',
    'لا. حساب واحد في بوابة إتقان يدخلك المنصات الثلاث.': 'No. One Itqan Portal account gives you access to all three platforms.',
    'هل التسجيل في البوابة مجاني؟': 'Is registering on the portal free?',
    'نعم. تدفع فقط مقابل الخدمة التي تطلبها، بعد أن ترى عرض السعر وتوافق عليه.': 'Yes. You only pay for the service you request, after you see and accept the price offer.',
    'هل يمكنني استخدام منصة واحدة فقط؟': 'Can I use just one platform?',
    'نعم. اطلب دراسة فقط، أو تأسيساً فقط، أو خدمات تشغيل فقط. البوابة تعرض لك ما تستخدمه.': 'Yes. Request only a study, only incorporation, or only operations services — the portal only shows you what you use.',
    'لدي حساب سابق في مبتدأ أو صمّام، هل يعمل؟': 'I already have an account on Mubtada or Simam — will it work?',
    'نعم. حسابك نفسه يعمل في البوابة، وطلباتك السابقة تظهر فيها.': 'Yes. The same account works on the portal, and your previous requests appear there.',
    'بوابة من': 'A portal by', 'إتقان لخدمات الأعمال': 'Itqan Business Services', 'تواصل معنا على واتساب': 'Contact us on WhatsApp',
    'لوحتي': 'My dashboard', 'مراحل البوابة': 'Portal stages', 'مثال لصفحة طلباتي': 'Example of the My Requests page',
    'متجر إتقان': 'Itqan Store', 'صمّام': 'Simam', 'شعار متجر إتقان': 'Itqan Store logo', 'شعار مبتدأ': 'Mubtada logo', 'شعار صمّام': 'Simam logo',
    'تسجيل الدخول': 'Sign in',

    // ---------- عناوين صفحات متفرقة (tab titles) ----------
    'قريباً': 'Coming soon', 'اختر دولة التأسيس': 'Choose your country of incorporation', 'طلب عروض': 'Request offers',

    // ---------- أزرار المتابعة (السهم يُعكس اتجاهه مع اللغة) ----------
    'تصفح متجر الدراسات ←': 'Browse the studies store →', 'اطلب خدمات ما بعد التأسيس ←': 'Request post-incorporation services →',
    'مراجعة العرض ←': 'Review the offer →', 'الذهاب إلى صمام من إتقان ←': 'Go to Simam by Itqan →',
    'ابدأ الآن ←': 'Start now →', 'ابدأ الطلب ←': 'Start the request →', 'اطلب العرض ←': 'Request the offer →',
    'راسل الفريق ←': 'Message the team →', 'الرد الآن ←': 'Reply now →', 'عرض العقد ←': 'View the contract →',
    'عرض الدفعات ←': 'View payments →', 'تابع الرحلة ←': 'Follow the journey →', 'اطلب عرض سعر ←': 'Request a price offer →',
    'تواصل معنا على واتساب ←': 'Contact us on WhatsApp →', '← تغيير الدولة': '← Change country',
    '🎉 الانتقال إلى صمام من إتقان لمتابعة خدماتك ←': '🎉 Go to Simam by Itqan to continue your services →'
  };

  // عناوين الصفحات: "X — إتقان" أو "X — مبتدأ من إتقان"
  const TITLE_SUFFIX = [[' — مبتدأ من إتقان', ' — Mubtada by Itqan'], [' — بوابة إتقان', ' — Itqan Portal'], [' — إتقان', ' — Itqan']];

  const AR_RE = /[؀-ۿ]/;
  const LONG_KEYS = Object.keys(EN).filter(k => k.length >= 6).sort((a, b) => b.length - a.length);

  function translate(str){
    if(!str || !AR_RE.test(str)) return str;
    const trimmed = str.trim().replace(/\s+/g, ' ');
    if(EN[trimmed] !== undefined){ return str.replace(str.trim(), EN[trimmed]); }
    // ترجمة الأجزاء الطويلة داخل نص مركّب (مثل: "5 يوم منذ البدء — ...")
    let out = str;
    for(const k of LONG_KEYS){ if(out.includes(k)) out = out.split(k).join(EN[k]); }
    return out;
  }
  function translateTitle(t){
    for(const [ar, en] of TITLE_SUFFIX){ if(t.endsWith(ar)) return translate(t.slice(0, -ar.length)) + en; }
    return translate(t);
  }

  function getLang(){ try{ return localStorage.getItem('itqan_lang') || 'ar'; }catch(e){ return 'ar'; } }
  const ON = getLang() === 'en';
  window.trApp = (s) => ON ? translate(s) : s;

  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE']);
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function skipEl(el){ return !el || SKIP.has(el.tagName) || el.closest('[data-no-i18n]') || el.isContentEditable; }

  function walk(root){
    if(root.nodeType === 3){ const p = root.parentElement; if(!skipEl(p)){ const t = translate(root.nodeValue); if(t !== root.nodeValue) root.nodeValue = t; } return; }
    if(root.nodeType !== 1 || skipEl(root)) return;
    const els = [root, ...root.querySelectorAll('*')];
    for(const el of els){
      if(el.closest('[data-no-i18n]') || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
      for(const a of ATTRS){ const v = el.getAttribute(a); if(v && AR_RE.test(v)){ const t = translate(v); if(t !== v) el.setAttribute(a, t); } }
      if(el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit') && AR_RE.test(el.value)) el.value = translate(el.value);
    }
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while((n = tw.nextNode())){
      if(skipEl(n.parentElement)) continue;
      const t = translate(n.nodeValue); if(t !== n.nodeValue) n.nodeValue = t;
    }
  }

  function addToggle(){
    const ex = document.getElementById('langToggleBtn');
    if(ex){ ex.textContent = ON ? 'AR' : 'EN'; return; }
    const bar = document.querySelector('.app-topbar') || document.querySelector('header.top');
    if(!bar) return;
    const b = document.createElement('button');
    b.id = 'langToggleBtn'; b.className = 'topbar-btn'; b.type = 'button';
    b.textContent = ON ? 'AR' : 'EN';
    bar.appendChild(b);
  }

  // تبديل اللغة: يحفظ الاختيار ويعيد تحميل الصفحة (أضمن طريقة لإرجاع النص العربي الأصلي)
  window.toggleLang = function(){
    try{ localStorage.setItem('itqan_lang', ON ? 'ar' : 'en'); }catch(e){}
    location.reload();
  };
  document.addEventListener('click', (e) => { if(e.target && e.target.id === 'langToggleBtn'){ e.preventDefault(); e.stopImmediatePropagation(); window.toggleLang(); } }, true);

  function start(){
    if(!ON){ addToggle(); return; }
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.title = translateTitle(document.title);
    walk(document.body);
    addToggle();
    new MutationObserver(muts => {
      for(const m of muts){
        if(m.type === 'characterData') walk(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    const _alert = window.alert, _confirm = window.confirm;
    window.alert = (m) => _alert(translate(String(m)));
    window.confirm = (m) => _confirm(translate(String(m)));
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
