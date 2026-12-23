/* نموذج التواصل عبر واتساب */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const message =
      `السلام عليكم نورة عادل\nالاسم: ${v('sender-name')}\nالجوال: ${v('sender-phone')}\n` +
      `الخدمة: ${v('service-type')}\nالتفاصيل: ${v('project-notes')}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    feedback.textContent = 'تم تجهيز رسالتك وفتح واتساب للتواصل المباشر.';
    feedback.classList.remove('hidden');
  });
});
