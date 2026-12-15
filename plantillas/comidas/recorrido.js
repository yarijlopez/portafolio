/* global window, document, requestAnimationFrame, cancelAnimationFrame, Image, navigator, ResizeObserver, IntersectionObserver */
'use strict';
(function mountScenes() {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  for (const stage of document.querySelectorAll('[data-sequence]')) {
    const panel = stage.querySelector('[data-panel]');
    const view = panel.querySelector('[data-visual]');
    const poster = view.querySelector('img');
    const canvas = view.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    const controls = Array.from(panel.querySelectorAll('[data-point]'));
    const cuts = controls.map((btn) => Number(btn.dataset.point));
    const number = panel.querySelector('[data-frame-number]');
    const limit = Number(stage.dataset.frames) - 1;
    const base = stage.dataset.sequence;
    const cache = new Map();
    const header = document.querySelector('body > header');
    let near = false,
      sticky = false,
      frameId = 0,
      current = -1,
      drawn = -1,
      top = 0;
    let lastRequested = -1,
      direction = 1;
    const url = (index) => base + String(index).padStart(3, '0') + '.webp';
    function paint(index) {
      if (drawn === index) return;
      const image = cache.get(index);
      if (!image || !image.naturalWidth || !image.complete) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      drawn = index;
      canvas.hidden = false;
      poster.style.visibility = 'hidden';
      view.dataset.frame = String(index);
      if (number) number.textContent = String(index + 1).padStart(2, '0');
    }
    function load(index) {
      if (index < 0 || index > limit || cache.has(index)) return;
      const img = new Image();
      cache.set(index, img);
      img.decoding = 'async';
      img.fetchPriority = index === current ? 'high' : 'low';
      img.onload = () => {
        if (index === current && cache.get(index) === img) paint(index);
      };
      img.onerror = () => {
        if (cache.get(index) === img) cache.delete(index);
      };
      img.src = url(index);
    }
    function show(index) {
      if (lastRequested === index && cache.has(index)) return;
      direction = index < lastRequested ? -1 : 1;
      current = lastRequested = index;
      // The current frame has priority. A short sliding window bounds decoded memory.
      const radius = media.matches || navigator.connection?.saveData ? 0 : 6;
      for (const key of cache.keys()) if (Math.abs(index - key) > radius) cache.delete(key);
      load(index);
      paint(index);
      for (let i = 1; i <= radius; i++) {
        load(index + i * direction);
        if (i <= 3) load(index - i * direction);
      }
    }
    function state(p) {
      let active = 0;
      cuts.forEach((cut, i) => {
        if (p >= cut) active = i;
      });
      controls.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === active)));
      stage.dataset.part = String(active);
      stage.style.setProperty('--fraction', p.toFixed(4));
      show(Math.round(p * limit));
    }
    function update() {
      frameId = 0;
      if (!near || media.matches) return;
      const bounds = stage.getBoundingClientRect();
      const span = sticky
        ? bounds.height - panel.offsetHeight
        : Math.min(window.innerHeight - top, bounds.height) * 0.78;
      const distance = sticky ? top - bounds.top : window.innerHeight - bounds.top - span * 0.62;
      state(Math.max(0, Math.min(1, distance / Math.max(1, span))));
    }
    function enqueue() {
      if (!frameId && near && !media.matches) frameId = requestAnimationFrame(update);
    }
    function measure() {
      top = header?.offsetHeight || 0;
      stage.style.setProperty('--head', top + 'px');
      sticky = !media.matches && panel.offsetHeight + top <= window.innerHeight + 1;
      stage.classList.toggle('is-sticky', sticky);
      if (media.matches) {
        if (frameId) cancelAnimationFrame(frameId);
        frameId = 0;
        cache.clear();
        drawn = current = lastRequested = -1;
        canvas.hidden = true;
        poster.style.visibility = '';
        view.removeAttribute('data-frame');
        const selected = Number(stage.dataset.still || 0);
        stage.dataset.part = String(selected);
        controls.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === selected)));
        stage.style.setProperty('--fraction', String(cuts[selected]));
      } else enqueue();
    }
    controls.forEach((btn, i) =>
      btn.addEventListener('click', () => {
        const p = i === 0 ? 0 : i === controls.length - 1 ? 1 : (cuts[i] + cuts[i + 1]) / 2;
        if (media.matches) {
          state(p);
          return;
        }
        const rect = stage.getBoundingClientRect();
        const span = sticky
          ? rect.height - panel.offsetHeight
          : Math.min(window.innerHeight - top, rect.height) * 0.78;
        const offset = sticky ? top : window.innerHeight - span * 0.62;
        const destination =
          window.scrollY + rect.top - offset + (i === 0 ? 0 : Math.ceil(span * p) + 1);
        window.scrollTo({ top: destination, behavior: 'smooth' });
      }),
    );
    const resize = new ResizeObserver(measure);
    resize.observe(panel);
    if (header) resize.observe(header);
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) enqueue();
        else {
          cache.clear();
          lastRequested = -1;
        }
      },
      { rootMargin: '480px 0px' },
    );
    stage.classList.add('ready');
    measure();
    observer.observe(stage);
    media.addEventListener('change', measure);
    window.addEventListener('scroll', enqueue, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('pageshow', enqueue);
  }
})();
