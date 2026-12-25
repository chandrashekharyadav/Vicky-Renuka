(function () {
  'use strict';
  var W = window.WEDDING, root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MONTHS = 'January February March April May June July August September October November December'.split(' ');
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function parts(d) { var p = d.split('-'); return { y: p[0], m: MONTHS[p[1] - 1], d: p[2] }; }

  /* ---- details from details.js ---- */
  W.events.forEach(function (e) {
    var p = parts(e.date), li = el('li', 'rise' + (e.main ? ' main' : '')), d = el('div', 'd'), t = el('div');
    d.append(el('b', '', p.d), p.m, el('br'), p.y);
    var h = el('h3', '', e.hi); h.lang = 'hi';
    t.append(h, el('p', '', e.en));
    if (e.note) t.append(el('p', '', e.note));
    if (e.weekday) d.append(el('span', '', e.weekday));
    li.append(d, t); $('events').append(li);
    if (e.main) {
      document.querySelector('[data-day]').textContent = +p.d;
      document.querySelector('[data-month]').textContent = p.m + ' ' + p.y;
      document.querySelector('[data-weekday]').textContent = e.weekday || '';
    }
  });
  (function (v, box) {
    if (!v.name) { box.append(el('p', 'todo', 'Venue ki jaankari yahan aayegi')); return; }
    box.append(el('b', '', v.name), el('p', '', v.address));
    if (/^https:\/\//.test(v.mapUrl)) { var a = el('a', 'btn', 'Open in Google Maps'); a.href = v.mapUrl; a.target = '_blank'; a.rel = 'noopener'; box.append(a); }
  })(W.venue, $('venue'));

  /* ---- countdown, hidden once the date has passed ---- */
  var target = new Date(W.weddingDate).getTime(), clock;
  function tick() {
    var s = Math.floor((target - Date.now()) / 1000);
    if (!(s > 0)) { $('count').hidden = true; clearInterval(clock); return; }
    $('count').hidden = false;
    $('cd').textContent = Math.floor(s / 86400); $('ch').textContent = Math.floor(s % 86400 / 3600);
    $('cm').textContent = Math.floor(s % 3600 / 60); $('cs').textContent = s % 60;
  }
  clock = setInterval(tick, 1000); tick();

  /* ---- scalloped arch outline ---- */
  function foil(x, y, w, bottom, rise, n) {
    var pts = [], i, a;
    for (i = 0; i <= n; i++) { a = i / n * Math.PI / 2; pts.push([x + w / 2 * (1 - Math.cos(a)), y + rise * (1 - Math.sin(a))]); }
    for (i = n - 1; i >= 0; i--) pts.push([2 * x + w - pts[i][0], pts[i][1]]);
    var s = 'M' + x + ',' + bottom + 'L' + pts[0];
    for (i = 1; i < pts.length; i++) { var r = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * .56; s += 'A' + r + ',' + r + ' 0 0 1 ' + pts[i]; }
    return s + 'L' + (x + w) + ',' + bottom + 'Z';
  }
  function flower(x, y, r, c) {
    var s = '<g transform="translate(' + x + ' ' + y + ')">';
    for (var i = 0; i < 8; i++) s += '<ellipse cy="' + -r * .6 + '" rx="' + r * .3 + '" ry="' + r * .5 + '" fill="' + c + '" transform="rotate(' + i * 45 + ')"/>';
    return s + '<circle r="' + r * .3 + '" fill="#f6d991"/></g>';
  }
  function diya(x, y) {
    return '<circle cx="' + x + '" cy="' + (y - 14) + '" r="30" fill="url(#glow)"/><path d="M' + (x - 17) + ' ' + y + 'q17 20 34 0z" fill="#b8742a" stroke="#f6d991"/><path d="M' + x + ' ' + (y - 25) + 'q10 14 0 25q-10-11 0-25z" fill="#ffcf57"/>';
  }
  function buildStage() {
    var st = $('stage'), w = st.clientWidth, h = st.clientHeight, x = Math.round(w * .115), top = Math.round(h * .1), bot = h - 104, rise = Math.min(w * .42, h * .3);
    var inner = foil(x, top, w - 2 * x, bot, rise, 5), s;
    st.style.setProperty('--x', x + 'px'); st.style.setProperty('--t', top + 'px'); st.style.setProperty('--b', h - bot + 'px');
    s = '<defs><pattern id="jaali" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13 1Q25 13 13 25Q1 13 13 1ZM0 13Q13 1 26 13Q13 25 0 13Z" fill="none" stroke="#d3a64f" stroke-opacity=".38"/></pattern>' +
      '<linearGradient id="au" x2="1"><stop stop-color="#9b6d25"/><stop offset=".2" stop-color="#f6d991"/><stop offset=".5" stop-color="#c7973f"/><stop offset=".8" stop-color="#f6d991"/><stop offset="1" stop-color="#9b6d25"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffcf57" stop-opacity=".7"/><stop offset="1" stop-color="#e9951f" stop-opacity="0"/></radialGradient></defs>';
    var wall = 'M0 0H' + w + 'V' + h + 'H0Z' + inner;
    s += '<path fill-rule="evenodd" d="' + wall + '" fill="#6b1222"/><path fill-rule="evenodd" d="' + wall + '" fill="url(#jaali)"/>';
    s += '<path d="' + inner + '" fill="none" stroke="url(#au)" stroke-width="13"/><path d="' + inner + '" fill="none" stroke="#4a0c18" stroke-width="3.5" stroke-dasharray="1 9" stroke-linecap="round"/>';
    s += '<rect y="' + bot + '" width="' + w + '" height="' + (h - bot) + '" fill="#4a0c18"/><rect y="' + bot + '" width="' + w + '" height="9" fill="url(#au)"/><rect y="' + (bot + 14) + '" width="' + w + '" height="2" fill="#d3a64f"/>';
    [.1, .24, .76].forEach(function (k, i) { s += diya(w * k, bot + (i % 3 ? 58 : 46)); });
    var c = ['#e9951f', '#f0b23e', '#d9566a'];
    for (var i = 0; i < 9; i++) s += flower(w * i / 8, bot + 4, 11, c[i % 3]);
    $('frame').setAttribute('viewBox', '0 0 ' + w + ' ' + h); $('frame').innerHTML = s;
    var g = '';
    for (i = 0; i < 9; i++) {
      var n = Math.round(3 + Math.pow(Math.abs(i - 4) / 4, 1.7) * 12), b = '';
      for (var j = 0; j < n; j++) b += '<circle cx="9" cy="' + (9 + j * 13) + '" r="7.5" fill="' + (j % 4 === 3 ? '#fbf1dc' : j % 2 ? '#e9951f' : '#f0b23e') + '"/><circle cx="9" cy="' + (9 + j * 13) + '" r="4" fill="#c86f10" opacity=".45"/>';
      b += '<path d="M9 ' + (n * 13 + 2) + 'q8 12 0 24q-8-12 0-24z" fill="#1f7a55"/>';
      g += '<svg viewBox="0 0 18 ' + (n * 13 + 28) + '" style="left:' + (3 + i * 11.75) + '%;animation-delay:' + -i * .7 + 's">' + b + '</svg>';
    }
    $('garlands').innerHTML = g;
  }
  function buildCover() {
    var c = $('cover').firstElementChild, w = c.clientWidth, h = c.clientHeight, m = h * .55, f = h * .56;
    var pat = function (id, col) { return '<pattern id="' + id + '" width="44" height="44" patternUnits="userSpaceOnUse"><g fill="none" stroke="' + col + '" stroke-opacity=".34"><path d="M22 6c9 6 9 16 0 22c-9-6-9-16 0-22zM22 28v9M0 28c9 6 9 16 0 22M44 28c-9 6-9 16 0 22"/></g></pattern>'; };
    document.querySelector('.env-body').innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '"><defs>' + pat('pb', '#a9742b') + '</defs>' +
      ['M0 0L' + w / 2 + ' ' + m + 'L0 ' + h + 'Z|#efdcb6', 'M' + w + ' 0L' + w / 2 + ' ' + m + 'L' + w + ' ' + h + 'Z|#efdcb6', 'M0 ' + h + 'L' + w / 2 + ' ' + (m - 14) + 'L' + w + ' ' + h + 'Z|#fbf1dc'].map(function (p) {
        p = p.split('|'); return '<path d="' + p[0] + '" fill="' + p[1] + '" stroke="#d3a64f" stroke-width="1.5"/><path d="' + p[0] + '" fill="url(#pb)"/>';
      }).join('') + '</svg>';
    var flap = foil(-3, -f, w + 6, 4, f * .72, 6);
    document.querySelector('.env-flap').innerHTML = '<svg viewBox="0 0 ' + w + ' ' + f + '"><defs>' + pat('pf', '#f6d991') + '</defs><g transform="scale(1 -1)"><path d="' + flap + '" fill="#6b1222" stroke="#d3a64f" stroke-width="5"/><path d="' + flap + '" fill="url(#pf)"/></g></svg>';
  }
  var lastW = 0, lastH = 0, opened = false;
  function build() {
    var w = $('stage').clientWidth, h = $('stage').clientHeight;
    if (w === lastW && h === lastH) return;
    lastW = w; lastH = h; buildStage(); if (!opened) buildCover();
  }
  build(); addEventListener('resize', build);

  /* ---- scenes in the arch ---- */
  var scenes = document.querySelectorAll('.scene'), dots = $('dots'), cur = 0, timer;
  ['Blessings', 'Monogram', 'Names', 'Date'].forEach(function (n, i) {
    var b = el('button', i ? '' : 'on'); b.type = 'button'; b.setAttribute('aria-label', n); dots.append(b);
    b.addEventListener('click', function (e) { e.stopPropagation(); clearInterval(timer); show(i); });
  });
  function show(i) {
    cur = i % scenes.length;
    scenes.forEach(function (s, k) { s.classList.toggle('on', k === cur); dots.children[k].classList.toggle('on', k === cur); });
  }
  $('stage').addEventListener('click', function () { clearInterval(timer); show(cur + 1); });

  /* ---- petals ---- */
  var cv = $('petals'), cx = cv.getContext('2d'), P = [], prev = 0, running = false;
  var COL = ['#e9951f', '#f0b23e', '#d9566a', '#f4b7bd'];
  function fit() { var r = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0); }
  function petal(high) { var w = Math.min(innerWidth, 480); return { x: (innerWidth - w) / 2 + Math.random() * w, y: high ? -Math.random() * innerHeight * .8 : -20, r: 4 + Math.random() * 4, v: .7 + Math.random(), a: Math.random() * 6, c: COL[Math.random() * 4 | 0] }; }
  function draw(t) {
    if (document.hidden) { running = false; return; }
    var k = Math.min(3, (t - prev) / 16 || 1); prev = t; cx.clearRect(0, 0, innerWidth, innerHeight);
    if (P.length < 9 && Math.random() < .02 * k) P.push(petal());
    P = P.filter(function (p) {
      p.y += p.v * k; p.a += .025 * k; p.x += Math.sin(p.a) * .7 * k;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, .5 + .5 * Math.abs(Math.cos(p.a))); cx.fillStyle = p.c; cx.beginPath(); cx.moveTo(0, -p.r * 1.5); cx.quadraticCurveTo(p.r * 1.3, 0, 0, p.r * 1.3); cx.quadraticCurveTo(-p.r * 1.3, 0, 0, -p.r * 1.5); cx.fill(); cx.restore();
      return p.y < innerHeight + 20;
    });
    requestAnimationFrame(draw);
  }
  function fall() { if (!calm && opened && !running) { running = true; requestAnimationFrame(draw); } }
  fit(); addEventListener('resize', fit); document.addEventListener('visibilitychange', fall);

  /* ---- music: a soft santoor-like melody made in the browser ---- */
  var AC, out, loop, step = 0, at = 0, playing = false;
  var NOTES = [0, 4, 7, 9, 12, 9, 7, 4, 2, 4, 7, 12, 14, 12, 9, 7, 9, 12, 16, 14, 12, 9, 7, 9, 7, 4, 2, 4, 0, null, null, null];
  function pluck(f, t, v, len) {
    var g = AC.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(out);
    [[1, 1], [2.003, .4], [3.01, .14]].forEach(function (h) { var o = AC.createOscillator(), a = AC.createGain(); o.type = 'triangle'; o.frequency.value = f * h[0]; a.gain.value = h[1]; o.connect(a); a.connect(g); o.start(t); o.stop(t + len); });
  }
  function schedule() {
    if (at < AC.currentTime) at = AC.currentTime + .1;
    while (at < AC.currentTime + 1.2) {
      var n = NOTES[step % 32];
      if (n !== null) pluck(293.66 * Math.pow(2, n / 12), at, .13, 1.9);
      if (step % 4 === 0) pluck(146.83 * (step % 8 ? 1.5 : 1), at, .1, 3);
      step++; at += .42;
    }
  }
  function music(on) {
    try {
      if (on) {
        if (!AC) {
          AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.gain.value = .8;
          var d = AC.createDelay(), f = AC.createGain(); d.delayTime.value = .31; f.gain.value = .32; out.connect(AC.destination); out.connect(d); d.connect(f); f.connect(d); f.connect(AC.destination);
        }
        AC.resume(); schedule(); clearInterval(loop); loop = setInterval(schedule, 400);
      } else if (AC) { clearInterval(loop); AC.suspend(); }
      playing = on;
    } catch (e) { playing = false; }
    $('music').setAttribute('aria-pressed', playing); $('music').setAttribute('aria-label', playing ? 'Turn music off' : 'Turn music on');
  }
  $('music').addEventListener('click', function () { music(!playing); });
  document.addEventListener('visibilitychange', function () { if (AC && playing) { if (document.hidden) { clearInterval(loop); AC.suspend(); } else music(true); } });

  /* ---- open the cover ---- */
  $('cover').addEventListener('click', function () {
    if (opened) return; opened = true; music(true); $('cover').classList.add('opening');
    setTimeout(function () {
      $('cover').classList.add('gone'); root.classList.remove('locked'); root.classList.add('opened');
      for (var i = 0; i < 34; i++) P.push(petal(true));
      fall();
      if (!calm) timer = setInterval(function () { show(cur + 1); if (cur === 3) clearInterval(timer); }, 5500);
    }, calm ? 50 : 2850);
  });

  /* ---- reveal on scroll ---- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    document.querySelectorAll('.rise').forEach(function (n) { io.observe(n); });
  } else document.querySelectorAll('.rise').forEach(function (n) { n.classList.add('in'); });
})();
