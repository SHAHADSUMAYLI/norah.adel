// إعدادات Tailwind (يجب تحميله بعد سكربت Tailwind CDN)
tailwind.config = {
  theme: { extend: {
    colors: {
      brand: { DEFAULT:'#427b88', dark:'#2c5660', deep:'#1d3c44', light:'#5e96a3', soft:'#dce9ec' },
      muted: { DEFAULT:'#a6a6a6', light:'#c4c4c4', dark:'#7a7a7a' }
    },
    fontFamily: {
      sans:['Tajawal','Cairo','sans-serif'],
      display:['Cairo','Tajawal','sans-serif'],
      serif:['Amiri','serif']
    }
  }}
}
// استبدال حرف النون في الهيدر بالشعار
function replaceHeaderLogo() {
  document.querySelectorAll('#site-header *').forEach(function (el) {
    if (el.children.length === 0 && el.textContent.trim() === 'ن') {
      el.innerHTML = '<img src="images/logo.png" alt="شعار نورة عادل" style="width:100%;height:100%;object-fit:contain;padding:4px;">';
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', replaceHeaderLogo);
} else {
  replaceHeaderLogo();
}