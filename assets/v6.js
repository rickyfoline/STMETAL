/* STMetal v6 */
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Entrada do hero
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-ready'); }); });

  // Cabeçalho sólido ao fazer scroll
  var hdr = d.querySelector('[data-hdr]');
  function onScroll() {
    if (hdr) hdr.classList.toggle('is-solid', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu móvel
  var burger = d.querySelector('.burger'), nav = d.getElementById('nav');
  if (burger && nav) {
    function setMenu(open) {
      burger.setAttribute('aria-expanded', open);
      nav.classList.toggle('is-open', open);
      d.body.style.overflow = open ? 'hidden' : '';
      burger.querySelector('.sr').textContent = open ? burger.dataset.close : burger.dataset.open;
    }
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (ev) { if (ev.target.closest('a')) setMenu(false); });
    d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') setMenu(false); });
  }

  // Menu de línguas: fechar ao clicar fora
  d.addEventListener('click', function (ev) {
    d.querySelectorAll('details.lang[open]').forEach(function (el) { if (!el.contains(ev.target)) el.removeAttribute('open'); });
  });

  // Revelação ao entrar no ecrã, com escalonamento por grupo
  var items = [].slice.call(d.querySelectorAll('[data-r]'));
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (en) { return en.isIntersecting; });
      batch.forEach(function (en, i) {
        en.target.style.setProperty('--d', Math.min(i * 0.07, 0.42) + 's');
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Processo: a barra laranja avança passo a passo
  var steps = d.querySelector('[data-steps]');
  if (steps) {
    var lis = [].slice.call(steps.querySelectorAll('[data-step]')), bar = steps.querySelector('.steps__bar');
    function light(n) {
      lis.forEach(function (li, i) { li.classList.toggle('is-on', i < n); });
      if (bar) bar.style.width = (n / lis.length * 100) + '%';
    }
    light(1);
    if (reduce || !('IntersectionObserver' in window)) { light(lis.length); }
    else {
      var so = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        so.disconnect();
        var n = 1;
        var timer = setInterval(function () { n++; light(n); if (n >= lis.length) clearInterval(timer); }, 420);
      }, { threshold: 0.5 });
      so.observe(steps);
    }
  }

  // Paralaxe suave nas fotografias de fundo
  var px = [].slice.call(d.querySelectorAll('[data-parallax]'));
  if (px.length && !reduce) {
    var ticking = false;
    function move() {
      var vh = window.innerHeight;
      px.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        var amp = el.dataset.parallax === 'strong' ? 0.15 : 0.04;
        el.style.transform = 'translate3d(0,' + (p * -amp * r.height * 2).toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }

  // Formulário de orçamento: abre o programa de e-mail com o pedido escrito
  var form = d.querySelector('[data-form]');
  if (form) {
    var M = JSON.parse(form.querySelector('[data-msgs]').textContent);
    var consent = form.querySelector('[data-consent]'), submit = form.querySelector('[data-submit]'), msg = form.querySelector('[data-msg]');
    function sync() {
      submit.disabled = !consent.checked;
      submit.textContent = consent.checked ? M.f_send : M.f_locked;
    }
    consent.addEventListener('change', sync);
    sync();
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = form.elements;
      if (!f.nome.value.trim() || !f.descricao.value.trim()) {
        msg.textContent = M.f_need;
        (f.nome.value.trim() ? f.descricao : f.nome).focus();
        return;
      }
      var svc = [].slice.call(form.querySelectorAll('input[name=servico]:checked')).map(function (i) { return i.value; }).join(', ');
      var body = [
        M.f_l_service + ': ' + (svc || '-'),
        M.f_l_material + ': ' + f.material.value,
        M.f_l_country + ': ' + f.pais.value,
        '',
        f.descricao.value.trim(),
        '',
        M.f_l_name + ': ' + f.nome.value.trim(),
        M.f_l_company + ': ' + (f.empresa.value.trim() || '-')
      ].join('\n');
      var subject = M.f_subject + ' — ' + (svc.split(',')[0] || 'STMetal');
      window.location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      msg.textContent = M.f_done;
    });
  }
})();


/* Obras em imagens: filtro por área e visualizador de fotos e vídeos */
(function () {
  var d = document;
  var chips = [].slice.call(d.querySelectorAll('.gal__chip'));
  var cards = [].slice.call(d.querySelectorAll('.gal__card'));
  function filter(a) {
    a = String(a);
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.filter === a); });
    cards.forEach(function (c) { c.hidden = a !== '0' && c.dataset.area !== a; if (!c.hidden) c.classList.add('is-in'); });
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { filter(c.dataset.filter); }); });
  d.querySelectorAll('[data-filter-go]').forEach(function (a) {
    a.addEventListener('click', function () { filter(a.dataset.filterGo); });
  });

  var lb = d.querySelector('[data-lb]');
  if (!lb || typeof lb.showModal !== 'function') return;
  var stage = lb.querySelector('[data-lb-stage]'), title = lb.querySelector('[data-lb-title]'),
      count = lb.querySelector('[data-lb-count]'), thumbs = lb.querySelector('[data-lb-thumbs]'),
      of = lb.dataset.of, items = [], cur = 0, opener = null, base = '';
  var play = '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg>';

  function show(i) {
    cur = (i + items.length) % items.length;
    var m = items[cur], el;
    title.textContent = m.c || base;
    stage.querySelectorAll('video').forEach(function (v) { v.pause(); });
    stage.innerHTML = '';
    if (m.t === 'v') {
      el = d.createElement('video');
      el.src = m.src; el.poster = m.poster; el.controls = true; el.playsInline = true;
      el.muted = true; el.loop = true; el.autoplay = true; el.preload = 'metadata';
    } else {
      el = d.createElement('img');
      el.src = m.src; el.srcset = m.set; el.sizes = '100vw'; el.alt = title.textContent + ' — ' + ({en: 'photo', fr: 'photo'}[d.documentElement.lang.slice(0, 2)] || 'foto') + ' ' + (cur + 1);
    }
    el.width = m.w; el.height = m.h;
    stage.appendChild(el);
    count.textContent = (cur + 1) + ' ' + of + ' ' + items.length;
    [].forEach.call(thumbs.children, function (b, k) { b.setAttribute('aria-current', k === cur); if (k === cur) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
    var nx = items[(cur + 1) % items.length];
    if (nx && nx.t === 'i') { var pre = new Image(); pre.srcset = nx.set; pre.sizes = '100vw'; }
  }

  function open(btn) {
    items = JSON.parse(btn.dataset.gal); opener = btn;
    base = btn.dataset.title; title.textContent = base;
    thumbs.innerHTML = '';
    items.forEach(function (m, k) {
      var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', (k + 1) + ' ' + of + ' ' + items.length);
      var im = d.createElement('img'); im.src = m.t === 'v' ? m.poster : m.set.split(', ')[0].split(' ')[0]; im.alt = ''; im.loading = 'lazy';
      b.appendChild(im); if (m.t === 'v') b.insertAdjacentHTML('beforeend', play);
      b.addEventListener('click', function () { show(k); });
      thumbs.appendChild(b);
    });
    var many = items.length > 1;
    lb.querySelector('[data-lb-prev]').hidden = !many; lb.querySelector('[data-lb-next]').hidden = !many;
    lb.showModal(); d.body.style.overflow = 'hidden';
    show(0);
  }

  d.querySelectorAll('.gal__open').forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  lb.querySelector('[data-lb-close]').addEventListener('click', function () { lb.close(); });
  lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('close', function () { stage.innerHTML = ''; d.body.style.overflow = ''; if (opener) opener.focus(); });
  lb.addEventListener('click', function (ev) { if (ev.target === stage) lb.close(); });
  lb.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowLeft') show(cur - 1);
    else if (ev.key === 'ArrowRight') show(cur + 1);
  });
  var x0 = null;
  stage.addEventListener('touchstart', function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (ev) {
    if (x0 === null) return;
    var dx = ev.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1));
  });
})();

/* Aviso de cookies: só informativo; guarda no localStorage que foi fechado */
(function () {
  var box = document.querySelector('[data-ck]'), KEY = 'stmetal-aviso-cookies';
  if (!box) return;
  try { if (localStorage.getItem(KEY)) return; } catch (err) {}
  box.hidden = false;
  requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-in'); }); });
  box.querySelector('[data-ck-ok]').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (err) {}
    box.classList.remove('is-in');
    setTimeout(function () { box.hidden = true; }, 400);
  });
})();
