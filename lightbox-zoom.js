(() => {
  const init = () => {
    const img = document.getElementById('lightbox-img');
    const box = document.getElementById('design-lightbox');
    if (!img || !box) return;
    const stage = img.parentElement;
    const MAX = 5;
    let s = 1, x = 0, y = 0, moved = false, last = null;
    const pts = new Map();

    const render = () => {
      const mx = stage.clientWidth * (s - 1) / 2;
      const my = stage.clientHeight * (s - 1) / 2;
      x = Math.min(mx, Math.max(-mx, x));
      y = Math.min(my, Math.max(-my, y));
      img.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      img.classList.toggle('is-zoomed', s > 1);
    };
    const reset = () => { s = 1; x = y = 0; pts.clear(); last = null; render(); };
    const zoomAt = (next, cx, cy) => {
      next = Math.min(MAX, Math.max(1, next));
      const r = stage.getBoundingClientRect();
      const px = cx - r.left - r.width / 2;
      const py = cy - r.top - r.height / 2;
      x = px - (px - x) * next / s;
      y = py - (py - y) * next / s;
      s = next;
      render();
    };
    const measure = () => {
      const [a, b] = [...pts.values()];
      return b
        ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }
        : a ? { x: a.x, y: a.y, d: 0 } : null;
    };

    img.draggable = false;
    img.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      img.setPointerCapture(e.pointerId);
      if (!pts.size) moved = false; else moved = true;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
      last = measure();
    });
    img.addEventListener('pointermove', e => {
      const p = pts.get(e.pointerId);
      if (!p) return;
      p.x = e.clientX; p.y = e.clientY;
      if (Math.hypot(p.x - p.x0, p.y - p.y0) > 5) moved = true;
      const now = measure();
      if (now.d && last.d) zoomAt(s * now.d / last.d, now.x, now.y);
      if (s > 1) { x += now.x - last.x; y += now.y - last.y; render(); }
      last = now;
    });
    const end = e => { pts.delete(e.pointerId); last = measure(); };
    img.addEventListener('pointerup', end);
    img.addEventListener('pointercancel', end);

    img.addEventListener('click', e => {
      e.stopPropagation();
      if (moved) return;
      s > 1 ? reset() : zoomAt(2.5, e.clientX, e.clientY);
    });
    stage.addEventListener('wheel', e => {
      e.preventDefault();
      zoomAt(s * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
    }, { passive: false });

    new MutationObserver(reset).observe(img, { attributes: true, attributeFilter: ['src'] });
    new MutationObserver(reset).observe(box, { attributes: true, attributeFilter: ['class'] });
  };

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', init)
    : init();
})();

/* عداد الصور والتنقل داخل المجموعة نفسها فقط */
(() => {
  const init = () => {
    const $ = id => document.getElementById(id);
    const box = $('design-lightbox'), img = $('lightbox-img');
    if (!box || !img) return;
    let list = [], i = 0;

    const label = () => {
      if (!list.length) return;
      const text = `الصورة ${i + 1} من ${list.length}`;
      const set = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
      set($('lightbox-caption'), text);
      set($('lightbox-counter'), text);
    };
    const show = n => {
      i = (n + list.length) % list.length;
      img.src = list[i].src;
      img.alt = list[i].alt;
      label();
    };

    document.addEventListener('click', e => {
      const t = e.target.closest('.group-gallery-img');
      if (t) {
        list = [...(t.closest('article') || t.parentElement).querySelectorAll('.group-gallery-img')];
        i = list.indexOf(t);
        setTimeout(() => show(i));
        return;
      }
      const step = e.target.closest('#lightbox-next') ? 1 : e.target.closest('#lightbox-prev') ? -1 : 0;
      if (step && list.length) {
        e.stopImmediatePropagation();
        show(i + step);
      }
    }, true);

    window.addEventListener('keydown', e => {
      const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
      if (!step || !list.length || !box.classList.contains('active')) return;
      e.stopImmediatePropagation();
      show(i + step);
    }, true);

    // إذا كتب identities.js اسم الصورة، نرجع العداد
    const obs = new MutationObserver(label);
    ['lightbox-caption', 'lightbox-counter'].forEach(id =>
      $(id) && obs.observe($(id), { childList: true, characterData: true, subtree: true }));
  };
  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', init)
    : init();
})();