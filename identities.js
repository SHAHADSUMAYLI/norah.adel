/* عرض الهويات البصرية والتصفية والمعاينة بملء الشاشة */
let currentFilter = 'all';
let lightboxCollectionId = null;
let lightboxSlideIndex = 0;

function attachImageFallback(imgEl, it) {
  let step = 0;
  const chain = [it.primary, it.secondary, it.tertiary, it.fallback];
  imgEl.src = chain[0];
  imgEl.onerror = () => {
    step++;
    if (step < chain.length) imgEl.src = chain[step]; else imgEl.onerror = null;
  };
}

function renderIdentities() {
  const grid = document.getElementById('identities-grid');
  const list = currentFilter === 'all' ? identityCollections : identityCollections.filter(c => c.category === currentFilter);
  grid.innerHTML = '';

  list.forEach(col => {
    const active = col.items[col.activeIndex] || col.items[0];
    const multi = col.items.length > 1;
    const card = document.createElement('article');
    card.className = 'glass-card rounded-3xl overflow-hidden flex flex-col justify-between reveal-item is-visible';
    card.innerHTML = `
      <div>
        <div class="relative aspect-[16/11] w-full overflow-hidden bg-[#1e3f47] group cursor-pointer" data-open-lightbox="${col.id}">
          <img id="img-${col.id}" alt="${col.name}" class="w-full h-full object-cover live-photo-motion transition-transform duration-700 group-hover:scale-105">
          <div class="absolute inset-0 bg-gradient-to-t from-[#162f35]/70 via-transparent to-transparent pointer-events-none"></div>
          <button type="button" data-open-lightbox="${col.id}" class="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-white/90 hover:bg-white text-[#22454e] text-xs font-extrabold px-3.5 py-2 rounded-xl shadow transition-all">
            <i class="fa-solid fa-expand"></i><span>معاينة كاملة</span>
          </button>
          ${multi ? `
          <button type="button" data-prev-col="${col.id}" aria-label="الصورة السابقة" class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#173138]/75 hover:bg-[#173138] text-white flex items-center justify-center transition-all"><i class="fa-solid fa-chevron-right text-sm"></i></button>
          <button type="button" data-next-col="${col.id}" aria-label="الصورة التالية" class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#173138]/75 hover:bg-[#173138] text-white flex items-center justify-center transition-all"><i class="fa-solid fa-chevron-left text-sm"></i></button>` : ''}
        </div>
        <div class="p-6 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display text-2xl font-black text-white">${col.name}</h3>
            <span class="text-xs font-extrabold px-3 py-1 rounded-full bg-white/15 text-white/90">${col.subtitle}</span>
          </div>
          <p class="text-sm text-white/80 leading-relaxed">${col.description}</p>
        </div>
      </div>
      ${multi ? `<div id="thumbs-${col.id}" class="thumb-strip flex items-center gap-2.5 px-6 pb-6 overflow-x-auto"></div>` : ''}`;
    grid.appendChild(card);

    attachImageFallback(card.querySelector(`#img-${col.id}`), active);

    if (multi) {
      const box = card.querySelector(`#thumbs-${col.id}`);
      col.items.forEach((it, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `relative shrink-0 w-16 h-12 rounded-xl overflow-hidden border-2 transition-all ${idx === col.activeIndex ? 'border-white scale-105 shadow-md' : 'border-white/25 opacity-70 hover:opacity-100'}`;
        b.setAttribute('aria-label', it.caption);
        const t = document.createElement('img');
        t.alt = it.caption; t.className = 'w-full h-full object-cover';
        attachImageFallback(t, it);
        b.appendChild(t);
        b.addEventListener('click', () => { col.activeIndex = idx; renderIdentities(); });
        box.appendChild(b);
      });
    }
  });

  const step = (attr, dir) => grid.querySelectorAll(`[${attr}]`).forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const col = identityCollections.find(c => c.id === btn.getAttribute(attr));
    if (!col) return;
    col.activeIndex = (col.activeIndex + dir + col.items.length) % col.items.length;
    renderIdentities();
  }));
  step('data-prev-col', -1);
  step('data-next-col', 1);

  grid.querySelectorAll('[data-open-lightbox]').forEach(el => el.addEventListener('click', e => {
    e.stopPropagation();
    const col = identityCollections.find(c => c.id === el.dataset.openLightbox);
    if (col) openLightbox(col.id, col.activeIndex);
  }));
}

/* ===== المعاينة بملء الشاشة ===== */
function openLightbox(id, index) {
  lightboxCollectionId = id;
  lightboxSlideIndex = index || 0;
  const m = document.getElementById('lightbox-modal');
  m.classList.remove('hidden'); m.classList.add('flex');
  updateLightboxSlide();
}
function closeLightbox() {
  const m = document.getElementById('lightbox-modal');
  m.classList.add('hidden'); m.classList.remove('flex');
  lightboxCollectionId = null;
}
function updateLightboxSlide() {
  const col = identityCollections.find(c => c.id === lightboxCollectionId);
  if (!col) return;
  const it = col.items[lightboxSlideIndex] || col.items[0];
  document.getElementById('lightbox-title').textContent = col.name;
  document.getElementById('lightbox-subtitle').textContent = `${col.subtitle} — ${it.caption}`;
  attachImageFallback(document.getElementById('lightbox-img'), it);
  const dots = document.getElementById('lightbox-dots');
  dots.innerHTML = '';
  col.items.forEach((_, idx) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.className = `h-2.5 rounded-full transition-all ${idx === lightboxSlideIndex ? 'w-7 bg-white' : 'w-2.5 bg-white/35 hover:bg-white/60'}`;
    d.addEventListener('click', () => { lightboxSlideIndex = idx; updateLightboxSlide(); });
    dots.appendChild(d);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderIdentities();

  const tabs = document.querySelectorAll('#identity-tabs .identity-tab');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter || 'all';
    renderIdentities();
  }));

  const modal = document.getElementById('lightbox-modal');
  const move = dir => {
    const col = identityCollections.find(c => c.id === lightboxCollectionId);
    if (!col) return;
    lightboxSlideIndex = (lightboxSlideIndex + dir + col.items.length) % col.items.length;
    updateLightboxSlide();
  };
  document.getElementById('close-lightbox-btn').addEventListener('click', closeLightbox);
  document.getElementById('prev-slide-btn').addEventListener('click', () => move(-1));
  document.getElementById('next-slide-btn').addEventListener('click', () => move(1));
  modal.addEventListener('click', e => { if (e.target === modal) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
});
document.addEventListener("DOMContentLoaded", () => {
  const items = Array.from(
    document.querySelectorAll("[data-lightbox-src], [data-full], .lightbox-trigger")
  );

  if (!items.length) return;

  let modal = document.getElementById("siteLightboxModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "siteLightboxModal";
    modal.className = "site-lightbox-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="site-lightbox-backdrop" data-lightbox-close></div>
      <div class="site-lightbox-dialog" role="dialog" aria-modal="true">
        <button type="button" class="site-lightbox-close" data-lightbox-close aria-label="إغلاق">&times;</button>
        <button type="button" class="site-lightbox-nav site-lightbox-prev" aria-label="السابق">&#10094;</button>
        <div class="site-lightbox-stage">
          <img src="" alt="" class="site-lightbox-img">
        </div>
        <button type="button" class="site-lightbox-nav site-lightbox-next" aria-label="التالي">&#10095;</button>
        <div class="site-lightbox-meta">
          <span class="site-lightbox-caption"></span>
          <span class="site-lightbox-counter"></span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const imgEl = modal.querySelector(".site-lightbox-img");
  const captionEl = modal.querySelector(".site-lightbox-caption");
  const counterEl = modal.querySelector(".site-lightbox-counter");
  const prevBtn = modal.querySelector(".site-lightbox-prev");
  const nextBtn = modal.querySelector(".site-lightbox-next");
  const closeEls = modal.querySelectorAll("[data-lightbox-close]");

  let activeGroup = [];
  let currentIndex = 0;

  function getItemData(el) {
    const childImg = el.tagName === "IMG" ? el : el.querySelector("img");
    const src =
      el.getAttribute("data-lightbox-src") ||
      el.getAttribute("data-full") ||
      (childImg ? childImg.getAttribute("src") : "");
    const caption =
      el.getAttribute("data-caption") ||
      el.getAttribute("data-title") ||
      (childImg ? childImg.getAttribute("alt") : "") ||
      "";
    const group = el.getAttribute("data-lightbox-group") || "default";
    return { src, caption, group };
  }

  function renderSlide() {
    const current = activeGroup[currentIndex];
    if (!current) return;

    imgEl.src = current.src;
    imgEl.alt = current.caption;
    captionEl.textContent = current.caption;

    if (activeGroup.length > 1) {
      counterEl.textContent = `${currentIndex + 1} / ${activeGroup.length}`;
      prevBtn.style.display = "flex";
      nextBtn.style.display = "flex";
    } else {
      counterEl.textContent = "";
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
    }
  }

  function openAt(clickedEl) {
    const clickedData = getItemData(clickedEl);
    if (!clickedData.src) return;

    activeGroup = items
      .filter((el) => getItemData(el).group === clickedData.group)
      .map((el) => getItemData(el));

    currentIndex = activeGroup.findIndex(
      (item) => item.src === clickedData.src && item.caption === clickedData.caption
    );
    if (currentIndex < 0) currentIndex = 0;

    renderSlide();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    imgEl.src = "";
  }

  function showNext() {
    if (!activeGroup.length) return;
    currentIndex = (currentIndex + 1) % activeGroup.length;
    renderSlide();
  }

  function showPrev() {
    if (!activeGroup.length) return;
    currentIndex = (currentIndex - 1 + activeGroup.length) % activeGroup.length;
    renderSlide();
  }

  items.forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openAt(el);
    });
  });

  closeEls.forEach((el) => el.addEventListener("click", closeModal));
  nextBtn.addEventListener("click", showNext);
  prevBtn.addEventListener("click", showPrev);

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") showPrev();
    if (e.key === "ArrowLeft") showNext();
  });
});