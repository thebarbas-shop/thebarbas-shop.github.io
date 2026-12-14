// The Barbas Barber Shop — interacciones del sitio
(function () {
  'use strict';
  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.classList.add('js');

  // ---------- Hora de Bogotá (UTC-5, sin horario de verano) ----------
  function bogotaNow() {
    var now = new Date();
    return new Date(now.getTime() + now.getTimezoneOffset() * 60000 - 5 * 3600000);
  }
  function money(n) { return '$' + Math.round(n).toLocaleString('es-CO'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // ---------- Abierto / cerrado ----------
  function updateOpen() {
    var bo = bogotaNow();
    var day = bo.getDay();
    var h = bo.getHours() + bo.getMinutes() / 60;
    var close = day === 0 ? 18 : 20;
    var isOpen = h >= 10 && h < close;
    var text = isOpen
      ? 'Abierto ahora · cierra a las ' + (day === 0 ? '6:00' : '8:00') + ' p.m.'
      : 'Cerrado · abre a las 10:00 a.m.';
    document.querySelectorAll('[data-open-text]').forEach(function (el) { el.textContent = text; });
    document.querySelectorAll('[data-open-dot]').forEach(function (el) { el.classList.toggle('open', isOpen); });
  }

  // ---------- Cuenta regresiva al próximo partido ----------
  var cdBox = document.querySelector('[data-countdown]');
  function countdownTarget() {
    var raw = cdBox ? (cdBox.getAttribute('data-fecha') || '').trim() : '';
    if (raw) {
      var t = new Date(raw.replace(' ', 'T') + (raw.length <= 16 ? ':00' : '') + '-05:00').getTime();
      if (!isNaN(t)) return t;
    }
    var bo = bogotaNow();
    var day = bo.getDay();
    var h = bo.getHours() + bo.getMinutes() / 60;
    var add = (6 - day + 7) % 7;
    if (add === 0 && h >= 19) add = 7;
    return Date.UTC(bo.getFullYear(), bo.getMonth(), bo.getDate() + add, 19 + 5, 0, 0);
  }
  var target = countdownTarget();
  function updateCountdown() {
    if (!cdBox) return;
    var left = Math.max(0, Math.floor((target - Date.now()) / 1000));
    var d = Math.floor(left / 86400); left %= 86400;
    var hh = Math.floor(left / 3600); left %= 3600;
    var mm = Math.floor(left / 60); var ss = left % 60;
    var map = { d: d, h: hh, m: mm, s: ss };
    cdBox.querySelectorAll('[data-cd]').forEach(function (el) { el.textContent = pad(map[el.getAttribute('data-cd')]); });
  }

  // ---------- Palabras que rotan ----------
  var rotWords = document.querySelectorAll('[data-rotator] span');
  var rotIndex = 0;
  function rotate() {
    if (!rotWords.length) return;
    rotWords[rotIndex].classList.remove('on');
    rotIndex = (rotIndex + 1) % rotWords.length;
    rotWords[rotIndex].classList.add('on');
  }

  updateOpen();
  updateCountdown();
  var tick = 0;
  setInterval(function () {
    tick++;
    updateCountdown();
    if (tick % 30 === 0) updateOpen();
  }, 1000);
  if (!reduceMotion) setInterval(rotate, 2600);

  // ---------- Cinta: repetir el contenido hasta cubrir la pantalla para que el bucle nunca quede vacío ----------
  // La animación mueve la cinta -50%: cada mitad debe ser más ancha que la pantalla.
  var mq = document.querySelector('[data-marquee]');
  if (mq) {
    var mqBase = mq.innerHTML;
    var mqWidth = 0;
    var fillMarquee = function () {
      var need = Math.max(window.innerWidth, mq.parentElement.offsetWidth) + 200;
      if (need === mqWidth) return;
      mqWidth = need;
      mq.innerHTML = mqBase;
      var copies = 1;
      while (mq.scrollWidth < need && copies < 30) { mq.innerHTML += mqBase; copies++; }
      mq.innerHTML += mq.innerHTML;
      mq.style.animationDuration = (30 * copies) + 's'; // misma velocidad sin importar el ancho
    };
    fillMarquee();
    var mqTimer = null;
    window.addEventListener('resize', function () { clearTimeout(mqTimer); mqTimer = setTimeout(fillMarquee, 200); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { mqWidth = 0; fillMarquee(); });
  }

  // ---------- Pestañas ----------
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = list.querySelectorAll('[role="tab"]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on));
          var panel = document.getElementById(t.getAttribute('data-target'));
          if (panel) panel.hidden = !on;
        });
      });
    });
  });

  // ---------- Acordeón de empresas ----------
  var acc = document.querySelector('[data-accordion]');
  if (acc) {
    var items = acc.querySelectorAll('.acc-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.acc');
      btn.addEventListener('click', function () {
        var willOpen = btn.getAttribute('aria-expanded') !== 'true';
        items.forEach(function (other) {
          var b = other.querySelector('.acc');
          var open = other === item && willOpen;
          b.setAttribute('aria-expanded', String(open));
          b.querySelector('.sign').textContent = open ? '−' : '+';
          other.querySelector('.acc-body').hidden = !open;
        });
      });
    });
  }

  // ---------- Calculadora de cashback ----------
  var calc = document.querySelector('[data-calc]');
  if (calc) {
    var pct = parseFloat(calc.getAttribute('data-pct')) || 8;
    document.querySelectorAll('[data-pct]').forEach(function (el) { if (el !== calc) el.textContent = pct; });
    var range = calc.querySelector('input[type=range]');
    var update = function () {
      var spend = Number(range.value);
      var back = spend * pct / 100;
      calc.querySelector('[data-spend]').textContent = money(spend);
      calc.querySelector('[data-back-month]').textContent = money(back);
      calc.querySelector('[data-back-year]').textContent = money(back * 12);
    };
    range.addEventListener('input', update);
    update();
  }

  // ---------- Aparición al hacer scroll ----------
  var reveal = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('in'); });
  }

  // ---------- Parallax y barra de progreso ----------
  var heroBg = document.querySelector('[data-hero-bg]');
  var layers = Array.prototype.slice.call(document.querySelectorAll('[data-speed]'));
  var frame = null;
  function applyScroll() {
    frame = null;
    var y = window.scrollY || root.scrollTop || 0;
    var vh = window.innerHeight || 800;
    var max = Math.max(1, root.scrollHeight - vh);
    body.style.setProperty('--prog', Math.min(1, y / max).toFixed(4));
    if (reduceMotion) return;
    if (heroBg) heroBg.style.transform = 'translate3d(0,' + Math.min(y * 0.35, 320) + 'px,0)';
    layers.forEach(function (el) {
      var p = el.parentElement.getBoundingClientRect();
      var s = parseFloat(el.getAttribute('data-speed')) || 0.1;
      var o = Math.max(-40, Math.min(40, (p.top + p.height / 2 - vh / 2) * -s));
      el.style.transform = 'translate3d(0,' + o.toFixed(1) + 'px,0)';
    });
  }
  function onScroll() { if (!frame) frame = requestAnimationFrame(applyScroll); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  applyScroll();

  // ---------- Mouse: aro, destello de tijera, botones magnéticos y tarjetas 3D ----------
  var hero = document.querySelector('.hero');
  var last = null;
  document.addEventListener('mousemove', function (e) {
    body.style.setProperty('--px', e.clientX + 'px');
    body.style.setProperty('--py', e.clientY + 'px');
    if (reduceMotion) return;
    var t = e.target.closest ? e.target.closest('.mag, .tilt') : null;
    if (last && last !== t) last.style.transform = '';
    last = t;
    if (!t) return;
    var b = t.getBoundingClientRect();
    var dx = (e.clientX - b.left) / b.width - 0.5;
    var dy = (e.clientY - b.top) / b.height - 0.5;
    if (t.classList.contains('mag')) {
      t.style.transform = 'translate(' + (dx * 16).toFixed(1) + 'px,' + (dy * 12).toFixed(1) + 'px)';
    } else {
      t.style.transform = 'perspective(900px) rotateX(' + (-dy * 9).toFixed(2) + 'deg) rotateY(' + (dx * 11).toFixed(2) + 'deg) translateY(-6px)';
    }
  });
  document.addEventListener('mouseleave', function () { if (last) { last.style.transform = ''; last = null; } });
  document.addEventListener('mousedown', function (e) {
    body.style.setProperty('--cx', e.clientX + 'px');
    body.style.setProperty('--cy', e.clientY + 'px');
    body.classList.remove('snip');
    void body.offsetWidth;
    body.classList.add('snip');
  });
  if (hero) {
    hero.addEventListener('mousemove', function (e) {
      var b = hero.getBoundingClientRect();
      body.style.setProperty('--mx', (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
      body.style.setProperty('--my', (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
    });
  }

  // ---------- Fondos de sección: burbujas (bar) y monedas (club) ----------
  // Posiciones fijas (semilla) para que se vean igual en cada visita; en celular, la mitad.
  var seed = 42;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var few = window.innerWidth < 760 ? 0.5 : 1;
  document.querySelectorAll('[data-burbujas]').forEach(function (el) {
    var n = Math.round((parseInt(el.getAttribute('data-burbujas'), 10) || 30) * few), h = '';
    for (var i = 0; i < n; i++) {
      var s = 8 + rnd() * 22;
      h += '<span class="bu" style="left:' + (rnd() * 100).toFixed(1) + '%;width:' + s.toFixed(0) + 'px;height:' + s.toFixed(0) + 'px;--dx:' + ((rnd() - 0.5) * 80).toFixed(0) +
        'px;animation-duration:' + (9 + rnd() * 10).toFixed(1) + 's;animation-delay:-' + (rnd() * 18).toFixed(1) + 's"></span>';
    }
    el.innerHTML = h;
  });
  document.querySelectorAll('[data-monedas]').forEach(function (el) {
    var n = Math.round((parseInt(el.getAttribute('data-monedas'), 10) || 12) * few), h = '';
    for (var i = 0; i < n; i++) {
      var s = 22 + rnd() * 34, x = rnd() < 0.5 ? rnd() * 18 : 82 + rnd() * 16; // solo en los costados
      h += '<span class="co" style="left:' + x.toFixed(1) + '%;top:' + (5 + rnd() * 85).toFixed(1) + '%;width:' + s.toFixed(0) + 'px;height:' + s.toFixed(0) +
        'px;animation-duration:' + (4 + rnd() * 5).toFixed(1) + 's;animation-delay:-' + (rnd() * 5).toFixed(1) + 's"></span>';
    }
    el.innerHTML = h;
  });
})();
