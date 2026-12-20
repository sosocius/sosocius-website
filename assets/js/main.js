/* SOSOCIUS — interactions (no libraries) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero entrance, header state, gentle parallax ---------- */
  const hero = $('.hero');
  $$('.hero__title .w>span').forEach((s, i) => { s.style.transitionDelay = (0.08 + i * 0.07) + 's'; });
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('loaded')));
  const topState = () => root.classList.toggle('at-top', !!hero && scrollY < hero.offsetHeight - 90 && !root.classList.contains('menu-open'));
  topState(); addEventListener('scroll', topState, { passive: true });
  const art = $('.hero__art');
  if (art && !reduce && matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      art.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5) * -24 + 'px');
      art.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5) * -24 + 'px');
    });
  }

  /* ---------- kinetic word band ---------- */
  const words = ['content', 'creators', 'campaigns', 'influence', 'growth'];
  const tracks = $$('.kcol__track'), solid = $('.kinetic__word span');
  const fill = w => tracks.forEach(t => { t.innerHTML = Array(12).fill(`<span>${w}</span>`).join(''); });
  fill(words[0]);
  if (!reduce && solid) {
    let k = 0;
    setInterval(() => {
      k = (k + 1) % words.length;
      solid.classList.add('out');
      setTimeout(() => { solid.textContent = words[k]; fill(words[k]); solid.classList.remove('out'); }, 260);
    }, 1800);
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.fade').forEach((el, i) => { el.style.transitionDelay = (el.parentElement.children.length > 1 ? (Array.prototype.indexOf.call(el.parentElement.children, el) % 4) * 0.08 : 0) + 's'; io.observe(el); });

  /* ---------- counters ---------- */
  const fmt = n => n.toLocaleString('en-IN') + '+';
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = reduce ? 0 : 1800;
    const tick = now => { const p = dur ? Math.min(1, (now - t0) / dur) : 1; el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }), { threshold: .4 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- brands marquee: duplicate set for a seamless loop ---------- */
  $$('.marquee__track').forEach(t => { const set = $('.marquee__set', t); t.appendChild(set.cloneNode(true)).setAttribute('aria-hidden', 'true'); });

  /* ---------- nav: menu, active link, back to top ---------- */
  const burger = $('.burger'), menu = $('#menu');
  const setMenu = open => { root.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); menu.setAttribute('aria-hidden', !open); };
  burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const links = $$('.nav__links a');
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'about', 'work', 'services', 'contact'].forEach(id => { const s = document.getElementById(id); s && sio.observe(s); });

  const totop = $('.totop');
  addEventListener('scroll', () => totop.classList.toggle('on', scrollY > 600), { passive: true });

  /* ---------- brief form → WhatsApp / email ---------- */
  const form = $('#brief'), status = $('.form__status');
  const val = () => {
    let ok = true;
    [['f-name', v => v.trim().length > 1], ['f-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)], ['f-msg', v => v.trim().length > 4]].forEach(([id, t]) => {
      const el = $('#' + id), good = t(el.value); el.parentElement.classList.toggle('is-err', !good); if (!good && ok) { ok = false; el.focus(); }
    });
    if (!ok) status.textContent = 'Please add your name, a valid email and a short description.';
    return ok;
  };
  const text = () => { const f = new FormData(form); return `Hi SOSOCIUS! I'd like to discuss a campaign.\n\nName: ${f.get('name')}\nEmail: ${f.get('email')}\nBrand: ${f.get('brand') || '—'}\nMain goal: ${f.get('goal')}\n\n${f.get('message')}`; };
  const open = url => { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); };
  form.addEventListener('submit', e => { e.preventDefault(); if (!val()) return; open('https://wa.me/918815123179?text=' + encodeURIComponent(text())); status.textContent = 'Opening WhatsApp with your brief ready to send.'; });
  $('#f-mail').addEventListener('click', () => { if (!val()) return; const f = new FormData(form); open(`mailto:contact@sosocius.com?subject=${encodeURIComponent('Campaign brief — ' + (f.get('brand') || f.get('name')))}&body=${encodeURIComponent(text())}`); status.textContent = 'Opening your email app — or write to contact@sosocius.com.'; });
  form.addEventListener('input', e => e.target.parentElement.classList.remove('is-err'));
})();
