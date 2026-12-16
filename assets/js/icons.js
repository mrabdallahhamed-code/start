// ============================================================
// نظام الأيقونات الموحّد للمنصة — يستبدل الإيموجي داخل عناصر
// القائمة الجانبية (.side-link .ic) بأيقونات SVG خط واحد متّسقة.
// الفكرة: كل صفحة تبقي الإيموجي كما هو في HTML (للتوافق ولو تعطّل
// هذا الملف)، وهذا السكربت يستبدلها وقت التحميل بأيقونة SVG مطابقة.
// لإضافة أيقونة جديدة: أضف مدخلاً في EMOJI_MAP بالمفتاح (الإيموجي)
// وقيمة اسم الأيقونة في ICONS أدناه.
// ============================================================
(function(){
  const ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"></path><path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9"></path>',
    compass: '<circle cx="12" cy="12" r="9"></circle><path d="m14.8 9.2-2 5.6-5.6 2 2-5.6 5.6-2Z"></path>',
    building: '<path d="M4 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16"></path><path d="M13 10h6a1 1 0 0 1 1 1v10"></path><path d="M8 8h1M8 11h1M8 14h1M8 17h1"></path><path d="M16 14h1M16 17h1"></path><path d="M2 21h20"></path>',
    'folder-stage': '<path d="M3 7a1 1 0 0 1 1-1h4.5l1.8 2H20a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z"></path><path d="M8 13.5h8"></path>',
    route: '<circle cx="6" cy="6" r="2.3"></circle><circle cx="18" cy="18" r="2.3"></circle><path d="M8.3 6H15a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H9a3 3 0 0 0-3 3v0a3 3 0 0 0 1 2.2"></path>',
    wallet: '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h13A1.5 1.5 0 0 1 19 7.5V9H4.5"></path><path d="M3 7.5v10A1.5 1.5 0 0 0 4.5 19h14a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 18.5 9H16a2 2 0 1 0 0 4"></path>',
    user: '<circle cx="12" cy="8.3" r="3.3"></circle><path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6"></path>',
    chat: '<path d="M4 5.5h16a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H9l-4.2 3.5a.5.5 0 0 1-.8-.4V16H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z"></path>',
    folder: '<path d="M3 7a1 1 0 0 1 1-1h4.5l1.8 2H20a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z"></path>',
    briefcase: '<rect x="3" y="8" width="18" height="11" rx="1.5"></rect><path d="M8.5 8V6.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5V8"></path><path d="M3 13h18"></path>',
    clipboard: '<rect x="5.5" y="4.5" width="13" height="16" rx="1.5"></rect><path d="M9 4.5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v.5"></path><path d="M9 11h6M9 15h6M9 7h2"></path>',
    users: '<circle cx="8.5" cy="8" r="2.8"></circle><circle cx="16" cy="9" r="2.2"></circle><path d="M3.3 19c0-3 2.4-5 5.2-5s5.2 2 5.2 5"></path><path d="M14.5 14.3c2.3.4 3.8 2.1 3.8 4.7"></path>',
    institution: '<path d="M4 10.5 12 5l8 5.5"></path><path d="M4 10.5h16"></path><path d="M5.5 10.5V19M9.5 10.5V19M14.5 10.5V19M18.5 10.5V19"></path><path d="M3 19h18"></path>',
    'check-circle': '<circle cx="12" cy="12" r="9"></circle><path d="m8 12.3 2.6 2.6L16.3 9"></path>',
    chart: '<path d="M4 20V10M11 20V4M18 20v-7"></path><path d="M2.5 20h19"></path>',
    gear: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 13.5a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V20a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H4a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H10a1.7 1.7 0 0 0 1-1.6V4a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.6 1H20a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z"></path>'
  };

  // تطابق كل إيموجي مستخدم بالقائمة الجانبية عبر المنصة بأيقونته
  const EMOJI_MAP = {
    '🏠': 'home',
    '🧭': 'compass',
    '🏢': 'building',
    '🗂️': 'folder-stage',
    '🛤️': 'route',
    '💰': 'wallet',
    '👤': 'user',
    '💬': 'chat',
    '📁': 'folder',
    '🧑‍💼': 'briefcase',
    '📋': 'clipboard',
    '👥': 'users',
    '🏛️': 'institution',
    '✅': 'check-circle',
    '📊': 'chart',
    '⚙️': 'gear'
  };

  function svgFor(name){
    const body = ICONS[name];
    if(!body) return null;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  function run(){
    document.querySelectorAll('.ic').forEach(function(el){
      const emoji = el.textContent.trim();
      const name = EMOJI_MAP[emoji];
      if(!name) return;
      const svg = svgFor(name);
      if(svg) el.innerHTML = svg;
    });
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
