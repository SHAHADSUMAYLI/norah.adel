/* الهيدر والفوتر المشتركان: عدّل هنا مرة واحدة فتتغير كل الصفحات */
const SITE = {
  phone: '0507020386',
  whatsapp: '966507020386',
  email: 'norah.adel86@gmail.com',
};

const NAV_LINKS = [
  { page: 'about',      href: 'index.html',      label: 'نبذة عني' },
  { page: 'identities', href: 'identities.html', label: 'اعمالي' },
  { page: 'experience', href: 'experience.html', label: 'الخبرات والتعليم' },
  { page: 'courses',    href: 'courses.html',    label: 'الدورات' },
  { page: 'contact',    href: 'contact.html',    label: 'تواصل معي' }
];

function renderLayout() {
  const current = document.body.dataset.page;

  const desktopLinks = NAV_LINKS.map(l =>
    `<a href="${l.href}" class="nav-link hover:text-white transition-colors ${l.page === current ? 'active' : ''}">${l.label}</a>`).join('');
  const mobileLinks = NAV_LINKS.map(l =>
    `<a href="${l.href}" class="block py-2.5 px-3 rounded-xl hover:bg-white/10">${l.label}</a>`).join('');

  document.getElementById('site-header').innerHTML = `
  <header class="sticky top-0 z-40 bg-[#2c5660]/85 backdrop-blur-md border-b border-white/15">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <a href="index.html" class="flex items-center gap-3 group">
          <img src="images/logo.png" alt="شعار نورة عادل" class="h-7 sm:h-8 w-auto object-contain group-hover:scale-105 transition-transform">
          <div>
            <span class="block font-display font-black text-lg text-white leading-tight">نورة عادل</span>
            <span class="block text-xs text-white/75 font-medium">تسويق • تصميم جرافيكي • تدريب</span>
          </div>
        </a>
        <nav class="hidden md:flex items-center gap-7 text-sm font-bold text-white/85">${desktopLinks}</nav>
        <div class="flex items-center gap-2.5">
          <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener noreferrer"
             class="hidden sm:inline-flex items-center gap-2 bg-white hover:bg-[#eef6f8] text-[#244952] text-xs sm:text-sm font-extrabold px-4 py-2.5 rounded-xl shadow transition-all">
            <i class="fa-brands fa-whatsapp text-base"></i><span>تواصل مباشر</span>
          </a>
          <button id="mobile-menu-btn" type="button" aria-label="فتح القائمة"
                  class="md:hidden w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
            <i class="fa-solid fa-bars text-lg"></i>
          </button>
        </div>
      </div>
    </div>
    <div id="mobile-menu" class="hidden md:hidden bg-[#244952]/95 border-t border-white/15 px-4 py-4 space-y-2 text-sm font-bold">${mobileLinks}</div>
  </header>`;

  document.getElementById('site-footer').innerHTML = `
  <footer class="relative z-10 py-8 border-t border-white/15 bg-[#22454e]/85 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/80">
      <div class="font-bold">نورة عادل  • أخصائي تسويق وتصميم جرافيكي</div>
      <div class="flex items-center gap-5">
        <a href="tel:${SITE.phone}" class="hover:text-white transition-colors" dir="ltr">${SITE.phone}</a>
        <a href="mailto:${SITE.email}" class="hover:text-white transition-colors">${SITE.email}</a>
      </div>
    </div>
  </footer>`;

  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  btn.addEventListener('click', () => menu.classList.toggle('hidden'));
}