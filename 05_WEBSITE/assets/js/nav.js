/* Adaptive sticky header: text colour switches light/dark depending on what is under the menu. */
(function () {
  var nav = document.querySelector('.nav');
  if (!nav || !document.elementsFromPoint) return;
  var queued = false;

  function parse(s) {
    var m = (s || '').match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    var p = m[1].split(',').map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) {
    function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  /* returns 'light' (light surface under the menu) or 'dark' */
  function surfaceAt(x, y) {
    var els = document.elementsFromPoint(x, y);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (nav.contains(el) || el === document.documentElement) continue;
      for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
        if (n.getAttribute('data-nav')) return n.getAttribute('data-nav');
        if (n === document.body) break;
        var tag = n.tagName;
        if (tag === 'IMG' || tag === 'VIDEO' || tag === 'PICTURE') return 'dark';
        var cs = getComputedStyle(n), bi = cs.backgroundImage;
        if (bi && bi !== 'none') {
          if (bi.indexOf('url(') > -1) return 'dark';
          var cols = bi.match(/rgba?\([^)]+\)/g);
          if (cols) {
            var sum = 0, k = 0;
            cols.forEach(function (c) { var p = parse(c); if (p && p.a > 0.3) { sum += lum(p); k++; } });
            if (k) return sum / k > 0.4 ? 'light' : 'dark';
          }
        }
        var bg = parse(cs.backgroundColor);
        if (bg && bg.a > 0.5) return lum(bg) > 0.4 ? 'light' : 'dark';
      }
    }
    var b = parse(getComputedStyle(document.body).backgroundColor);
    return b && lum(b) > 0.4 ? 'light' : 'dark';
  }
  function update() {
    queued = false;
    var r = nav.getBoundingClientRect();
    var stuck = r.top <= 0 && window.scrollY > 0;
    nav.classList.toggle('is-stuck', stuck);
    var light = false;
    if (stuck) light = surfaceAt(window.innerWidth / 2, Math.max(r.height / 2, 1)) === 'light';
    nav.classList.toggle('on-light', light);
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  update();
})();

/* Submenus: button toggles, Esc and outside click close */
(function () {
  var subs = [].slice.call(document.querySelectorAll('.nsub'));
  function set(s, open) {
    s.classList.toggle('open', open);
    s.querySelector('.nsub-btn').setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  subs.forEach(function (s) {
    var btn = s.querySelector('.nsub-btn');
    btn.addEventListener('click', function () {
      var open = !s.classList.contains('open');
      subs.forEach(function (o) { set(o, false); });
      s.classList.toggle('dismissed', !open);
      set(s, open);
    });
    s.addEventListener('mouseleave', function () { s.classList.remove('dismissed'); });
    s.addEventListener('focusout', function (e) {
      if (!s.contains(e.relatedTarget)) { s.classList.remove('dismissed'); set(s, false); }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    subs.forEach(function (s) {
      if (s.contains(document.activeElement)) s.querySelector('.nsub-btn').focus();
      s.classList.add('dismissed'); set(s, false);
    });
  });
  document.addEventListener('click', function (e) {
    subs.forEach(function (s) { if (!s.contains(e.target)) set(s, false); });
  });
})();

/* Current page: mark the menu item and its section */
(function () {
  function clean(p) { return p.replace(/index\.html$/, '').replace(/\/?$/, '/'); }
  var here = clean(location.pathname);
  var links = [].slice.call(document.querySelectorAll('.nav .navlinks a, .nav details a'));
  var best = '';
  links.forEach(function (a) {
    var p = clean(a.pathname);
    if (here.indexOf(p) === 0 && p.length > best.length) best = p;
  });
  /* supporter profiles belong to the Wall */
  if (!best && here.indexOf('/supporters/') > -1) {
    var wall = document.querySelector('.nav .navlinks a.wall-nav');
    if (wall) best = clean(wall.pathname);
  }
  if (!best) return;
  links.forEach(function (a) {
    if (clean(a.pathname) !== best) return;
    a.classList.add('is-current');
    if (clean(a.pathname) === here) a.setAttribute('aria-current', 'page');
    var s = a.closest('.nsub');
    if (s) s.classList.add('is-current');
  });
})();
