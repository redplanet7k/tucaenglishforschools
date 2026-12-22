(function () {
  'use strict';
  var d = document, b = d.body;
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var behavior = rm ? 'auto' : 'smooth';

  /* voltar ao topo */
  var toTop = d.createElement('button');
  toTop.type = 'button'; toTop.className = 'to-top'; toTop.setAttribute('aria-label', 'Voltar ao topo');
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: behavior }); });
  b.appendChild(toTop);

  /* cabeçalho que encolhe + botão voltar ao topo */
  var ticking = false;
  function onScroll() {
    var y = window.pageYOffset || d.documentElement.scrollTop || 0;
    b.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('show', y > 600);
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* menu hambúrguer */
  var tg = d.querySelector('.nav-toggle'), nav = d.getElementById('menu-principal');
  function setMenu(open) {
    if (!tg || !nav) return;
    nav.classList.toggle('open', open);
    tg.setAttribute('aria-expanded', open ? 'true' : 'false');
    tg.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  if (tg && nav) {
    tg.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    d.addEventListener('click', function (e) { if (!nav.contains(e.target) && !tg.contains(e.target)) setMenu(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); tg.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* rolagem suave em links internos (#id) e no link para o início */
  d.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var h = a.getAttribute('href');
    if (!h) return;
    if (h.charAt(0) === '#' && h.length > 1) {
      var t = d.getElementById(decodeURIComponent(h.slice(1)));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: behavior, block: 'start' }); if (history.replaceState) history.replaceState(null, '', h); }
    } else if (/^(index\.html|\.\/|\/)$/.test(h)) {
      e.preventDefault(); window.scrollTo({ top: 0, behavior: behavior });
    }
  });

  /* seções e cartões aparecem uma única vez ao entrar na tela */
  if (!rm && 'IntersectionObserver' in window) {
    var els = [].slice.call(d.querySelectorAll('.hero > *, main section h2, main section .wrap > p, main section .grid > *, main section .units, main section .free'));
    els.forEach(function (el) {
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--d', Math.min(idx, 3) * 70 + 'ms');
      el.classList.add('reveal');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        io.unobserve(el);
        setTimeout(function () { el.classList.remove('reveal', 'in'); el.style.removeProperty('--d'); }, 1000);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* mascote Tuca */
  var btn = d.querySelector('.tuca-btn'), say = d.querySelector('.tuca-say');
  if (btn && say) {
    var jumper = btn.querySelector('.tuca-l2'), box = btn.closest('.mascot');
    var PH = ['Hello! 👋', "Let's learn English!", 'You can do it!', 'Great job!', 'Keep going!', 'English is fun!'];
    var n = 0, timer = null;
    if (jumper) jumper.addEventListener('animationend', function () { jumper.classList.remove('jump'); });
    btn.addEventListener('click', function () {
      if (jumper) { jumper.classList.remove('jump'); void jumper.offsetWidth; jumper.classList.add('jump'); }
      say.textContent = PH[n % PH.length]; n++;
      say.classList.remove('below'); say.classList.add('show');
      if (say.getBoundingClientRect().left < 8) say.classList.add('below');
      if (box) box.classList.add('talking');
      clearTimeout(timer);
      timer = setTimeout(function () { say.classList.remove('show'); if (box) box.classList.remove('talking'); }, 2000);
    });
  }
})();
