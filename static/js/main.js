/* ===== مِداد — سكربتات عامة ===== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);

  // الوضع الليلي
  const root = document.documentElement, tbtn = $('#themeToggle');
  const paint = () => { if (tbtn) tbtn.textContent = root.dataset.theme === 'dark' ? '☀️' : '🌙'; };
  paint();
  tbtn && tbtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    paint();
  });

  // إشعارات Toast
  window.toast = function (msg, type = 'info', ms = 4500) {
    const box = $('#toasts'); if (!box) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type === 'message' ? 'info' : type);
    t.setAttribute('role', 'status');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, ms);
  };
  try {
    JSON.parse($('#flash-data').dataset.messages || '[]').forEach(([cat, msg]) => toast(msg, cat));
  } catch (e) {}

  // نسخ إلى الحافظة مع تأكيد بصري
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text;
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta);
      ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    }
  }
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]');
    if (b) {
      const old = b.textContent;
      if (await copyText(b.dataset.copy)) { b.textContent = 'تم النسخ ✓'; toast('تم النسخ', 'success', 1800); }
      else toast('تعذّر النسخ، انسخ يدوياً.', 'error');
      setTimeout(() => (b.textContent = old), 1800);
    }
    if (e.target.closest('[data-print]')) window.print();
    const tg = e.target.closest('[data-toggle]');
    if (tg) {
      const el = $(tg.dataset.toggle); el.hidden = !el.hidden;
      tg.textContent = el.hidden ? 'عرض النص الكامل' : 'إخفاء النص الكامل';
      if (!el.hidden) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // مؤشر قوة كلمة المرور
  const meter = $('#strength');
  if (meter) {
    const input = document.getElementById(meter.dataset.for), bar = $('i', meter), label = $('small', meter);
    input.addEventListener('input', () => {
      const v = input.value;
      let s = 0;
      if (v.length >= 8) s++;
      if (v.length >= 12) s++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
      if (/\d/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      if (!v) s = 0;
      const lv = s <= 2 ? 0 : s === 3 ? 1 : 2;
      bar.style.width = (v ? Math.max(12, s * 20) : 0) + '%';
      bar.style.background = ['#e5484d', '#f5a524', '#17a870'][lv];
      label.textContent = !v ? '8 أحرف على الأقل' : ['ضعيفة', 'متوسطة', 'قوية'][lv];
    });
  }
})();
