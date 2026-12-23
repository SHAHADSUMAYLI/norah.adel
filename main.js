/* وظائف عامة: التخطيط، الظهور عند التمرير، الكتابة الحية */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}

function startTypewriter() {
  const target = document.getElementById('typewriter-phrase');
  if (!target) return;
  const phrases = [
'مُدربة معتمدة.مصممة جرافيك.كاتبة .',
    'تعلّم التصميم والتسويق بروح عملية.. وابدأ خطوتك',
    'أُدرّب وأُؤهّل كفاءات جاهزة لسوق العمل.'
  ];
  let p = 0, c = 0, deleting = false;
  (function tick() {
    const cur = phrases[p];
    if (!deleting) {
      target.textContent = cur.slice(0, ++c);
      if (c === cur.length) { deleting = true; return setTimeout(tick, 1800); }
      setTimeout(tick, 55);
    } else {
      target.textContent = cur.slice(0, --c);
      if (c === 0) { deleting = false; p = (p + 1) % phrases.length; return setTimeout(tick, 350); }
      setTimeout(tick, 30);
    }
  })();
}

document.addEventListener('DOMContentLoaded', () => {
  renderLayout();
  initScrollReveal();
  startTypewriter();
});
  (function () {
      const lightbox = document.getElementById('design-lightbox');
      if (!lightbox) return; // النافذة موجودة في صفحة أعمالي فقط
      const lightboxImg = document.getElementById('lightbox-img');
      const lightboxGroupTitle = document.getElementById('lightbox-group-title');
      const lightboxCounter = document.getElementById('lightbox-counter');
      const lightboxCaption = document.getElementById('lightbox-caption');
      const lightboxNavBar = document.getElementById('lightbox-nav-bar');
      const btnPrev = document.getElementById('lightbox-prev');
      const btnNext = document.getElementById('lightbox-next');
      const btnClose = document.getElementById('lightbox-close');

      let currentGroupImages = [];
      let currentIndex = 0;

      // تجميع الصور حسب كل بطاقة/مجموعة
      document.querySelectorAll('article').forEach((article) => {
        const imgs = Array.from(article.querySelectorAll('img.group-gallery-img'));
        if (!imgs.length) return;

        const headingEl = article.querySelector('h3');
        const groupTitle = headingEl ? headingEl.textContent.trim() : 'تفاصيل العمل';

        imgs.forEach((img, idx) => {
          img.addEventListener('click', () => {
            currentGroupImages = imgs;
            currentIndex = idx;
            renderLightbox(groupTitle);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
          });
        });
      });

      function renderLightbox(groupTitle) {
        const activeImg = currentGroupImages[currentIndex];
        if (!activeImg) return;

        lightboxImg.src = activeImg.getAttribute('src');
        lightboxImg.alt = activeImg.getAttribute('alt') || '';
        lightboxGroupTitle.textContent = groupTitle;
        lightboxCounter.textContent = `صورة ${currentIndex + 1} من ${currentGroupImages.length}`;
        lightboxCaption.textContent = activeImg.getAttribute('alt') || '';

        const hasMultiple = currentGroupImages.length > 1;
        lightboxNavBar.style.display = hasMultiple ? 'flex' : 'none';
      }

      function showNext() {
        if (currentGroupImages.length <= 1) return;
        currentIndex = (currentIndex + 1) % currentGroupImages.length;
        const parentArticle = currentGroupImages[currentIndex].closest('article');
        const title = parentArticle?.querySelector('h3')?.textContent.trim() || 'تفاصيل العمل';
        renderLightbox(title);
      }

      function showPrev() {
        if (currentGroupImages.length <= 1) return;
        currentIndex = (currentIndex - 1 + currentGroupImages.length) % currentGroupImages.length;
        const parentArticle = currentGroupImages[currentIndex].closest('article');
        const title = parentArticle?.querySelector('h3')?.textContent.trim() || 'تفاصيل العمل';
        renderLightbox(title);
      }

      function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }

      btnNext.addEventListener('click', showNext);
      btnPrev.addEventListener('click', showPrev);
      btnClose.addEventListener('click', closeLightbox);

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showNext();
        if (e.key === 'ArrowRight') showPrev();
      });
    })();