/* motion.js — Living Editorial motion (Homepage + Global Dream Wall).
   Only CSS transforms, IntersectionObserver and rAF. No libraries.
   - Reveals run once, on first entry into the viewport, and only for content that starts below the fold.
   - Continuous motion (ribbons, photo drift, parallax) runs only while its frame is visible and not paused.
   - prefers-reduced-motion: nothing here runs; the static markup stays as authored.
   - Video-ready: <figure data-mo-video><video muted loop playsinline preload="none" poster="..."><source ...></video></figure> */
(function () {
  var mqRM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  if ((mqRM && mqRM.matches) || !('IntersectionObserver' in window)) return;
  var root = document.documentElement, vh = window.innerHeight;
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var STEP = 120;                         /* ms between collage items */
  var mqM = matchMedia('(max-width: 900px)');

  /* ---------- config ---------- */
  /* R reveal once · P parallax · D drift: [kind, seconds, phase seconds] */
  var singles = [
    ['.g-visual', 'R', ['zin', 24, 0]],
    ['.g-solution-grid > .g-fig', 'R', ['zout', 22, -7]],
    ['.g-voices .g-layout > .g-fig', 'R', ['zin', 25, -12]],
    ['.g-gia .g-fig', 'R'],
    ['.g-impact .g-wrap > .g-fig', 'RP'],
    ['.p7-inter .p7-ig .m', 'R', ['zin', 22, -4]],
    ['.p7-voice .ph', 'R', ['zin', 25, -9]],
    ['.p7-op', 'RP'],
    ['.g-ribbon', 'R'], ['.g-final-img', 'R']
  ];
  var drifts = [  /* items of asymmetric collages: each its own motion, length and phase */
    ['.g-collage > .g-fig', [['pany', 23, -6], ['zout', 19, -2], ['panx', 25, -11]]],
    ['.p7-ig .two > div', [['panx', 19, -3], ['zout', 24, -13]]]
  ];
  var groups = [['.g-collage', '.g-fig'], ['#pr-grid', '.p7-pr, .p7-tile'], ['.p7-ig', '.m, .two > div']];

  /* ---------- helpers ---------- */
  function belowFold(n) { return n.getBoundingClientRect().top > vh * 0.98; }

  /* one-time reveal */
  var revealIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      revealIO.unobserve(e.target);
      var t = e.target, items = t._moItems || [t];
      items.forEach(function (n, i) {
        if (t._moItems) n.style.setProperty('--mo-d', (i * STEP) + 'ms');
        n.classList.remove('mo-pre'); n.classList.add('mo-in');
      });
      if (t.classList.contains('g-steps')) t.classList.add('mo-in');
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });

  /* continuous motion: live only while visible */
  var liveIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('mo-live', e.isIntersecting); });
  }, { rootMargin: '80px 0px' });

  function drift(n, d) {
    n.setAttribute('data-mo-drift', '');
    n.style.setProperty('--mo-k', 'mo-' + d[0]);
    n.style.setProperty('--mo-t', d[1] + 's');
    n.style.setProperty('--mo-p', d[2] + 's');
    liveIO.observe(n);
  }

  /* ---------- reveals, drift, parallax targets ---------- */
  var pars = [];
  singles.forEach(function (s) {
    $$(s[0]).forEach(function (n) {
      n.setAttribute('data-mo', '');
      if (s[1].indexOf('R') > -1 && belowFold(n)) n.classList.add('mo-pre');
      if (s[1].indexOf('P') > -1) { n.setAttribute('data-mo-par', ''); pars.push(n); }
      if (s[2]) drift(n, s[2]);
      revealIO.observe(n);
    });
  });
  drifts.forEach(function (g) {
    $$(g[0]).forEach(function (n, i) { if (g[1][i]) drift(n, g[1][i]); });
  });
  groups.forEach(function (g) {
    $$(g[0]).forEach(function (c) {
      var items = $$(g[1], c);
      if (!items.length) return;
      var pre = belowFold(c);
      items.forEach(function (n) { n.setAttribute('data-mo', ''); if (pre) n.classList.add('mo-pre'); });
      c._moItems = items; revealIO.observe(c);
    });
  });

  /* Dream Benefactor Network line */
  $$('.g-steps').forEach(function (s) {
    if (belowFold(s)) {
      s.classList.add('mo-line');
      $$('.g-step', s).forEach(function (n, i) { n.style.setProperty('--mo-d', (i * 0.3) + 's'); });
    } else s.classList.add('mo-in');
    s._moItems = []; revealIO.observe(s);
  });

  /* ---------- pause control ---------- */
  var ctls = [], videos = [];
  function setPaused(p) {
    root.classList.toggle('mo-paused', p);
    ctls.forEach(function (b) {
      b.setAttribute('aria-pressed', p ? 'true' : 'false');
      b.setAttribute('aria-label', p ? 'Play photo motion' : 'Pause photo motion');
    });
    videos.forEach(syncVideo);
  }
  function addCtl(host) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'mo-ctl'; b.innerHTML = '<i aria-hidden="true"></i>';
    b.addEventListener('click', function () { setPaused(!root.classList.contains('mo-paused')); });
    host.appendChild(b); ctls.push(b);
    b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Pause photo motion');
  }

  /* ---------- photo ribbons ---------- */
  var mqs = [];
  function buildMq(host) {
    var tpl = host.querySelector('template'); if (!tpl) return;
    var set = document.createElement('div'); set.className = 'g-mq-set';
    set.appendChild(tpl.content.cloneNode(true));
    var twin = set.cloneNode(true);
    twin.setAttribute('aria-hidden', 'true'); twin.setAttribute('inert', '');
    $$('img', twin).forEach(function (i) { i.alt = ''; });
    var track = document.createElement('div'); track.className = 'g-mq-track';
    track.appendChild(set); track.appendChild(twin);
    host.textContent = ''; host.classList.add('g-mq'); host.appendChild(track);
    host.style.setProperty('--mq-dir', host.getAttribute('data-mq') === 'right' ? 'reverse' : 'normal');
    addCtl(host); liveIO.observe(host);
    mqs.push({ host: host, set: set });
  }
  function timeMq() {      /* constant px/s regardless of width: duration follows set width */
    mqs.forEach(function (m) {
      var w = m.set.offsetWidth, h = m.set.offsetHeight;
      var pps = Math.min(44, Math.max(18, h * 0.07));    /* calm: about 7% of photo height per second */
      if (w) m.host.style.setProperty('--mq-dur', (w / pps).toFixed(1) + 's');
    });
  }
  $$('[data-mq]').forEach(buildMq);
  timeMq();

  /* ---------- video-ready slots ---------- */
  function syncVideo(v) {
    var run = v._moVis && !root.classList.contains('mo-paused');
    if (run) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
  }
  var videoIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target._moVis = e.isIntersecting; syncVideo(e.target); });
  }, { threshold: 0.25 });
  $$('[data-mo-video] video').forEach(function (v) {
    v.muted = true; v.loop = true; v.playsInline = true; v.removeAttribute('controls');
    videos.push(v); videoIO.observe(v); addCtl(v.parentNode);
    v.parentNode.style.position = v.parentNode.style.position || 'relative';
  });

  /* ---------- scroll-linked: panorama parallax + Wall hero columns ---------- */
  var cols = $$('.p7-coll .col'), ticking = false, scrollOn = false;
  function frame() {
    ticking = false;
    pars.forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var k = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
      n.style.setProperty('--mo-y', (-k * r.height * 0.04).toFixed(1) + 'px');
    });
    if (cols.length) {                         /* depth: left column faster, opposite directions */
      var y = Math.min(Math.max(window.pageYOffset, 0), 520);
      cols[0].style.setProperty('--mo-cy', (-y * 0.05).toFixed(1) + 'px');
      if (cols[1]) cols[1].style.setProperty('--mo-cy', (y * 0.02).toFixed(1) + 'px');
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function setScroll() {
    var on = !mqM.matches;
    pars.forEach(function (n) { n.classList.toggle('mo-par', on); if (!on) n.style.removeProperty('--mo-y'); });
    if (!on) cols.forEach(function (c) { c.style.removeProperty('--mo-cy'); });
    if (on && !scrollOn) window.addEventListener('scroll', onScroll, { passive: true });
    if (!on && scrollOn) window.removeEventListener('scroll', onScroll);
    scrollOn = on; if (on) frame();
    timeMq();
  }
  mqM.addEventListener ? mqM.addEventListener('change', setScroll) : mqM.addListener(setScroll);
  var rt; window.addEventListener('resize', function () { vh = window.innerHeight; clearTimeout(rt); rt = setTimeout(timeMq, 150); });
  setScroll();

  root.classList.add('mo-on');
})();
