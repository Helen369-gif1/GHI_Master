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
    ['.g-visual', 'RP', ['zpar', 24, 0]],            /* parallax + slow zoom (headroom: scale never below 1.14) */
    ['.g-solution-grid > .g-fig', 'R', ['zout', 22, -7]],
    ['.g-voices .g-layout > .g-fig', 'R', ['zin', 25, -12]],
    ['.g-gia .g-fig', 'R'],
    ['.g-impact .g-wrap > .g-fig', 'R', ['panw', 30, -10]],   /* children: slow horizontal pan, same as Stand Together on the Wall page */
    ['.p7-coll .a', '', ['hzin', 14, -2]],            /* Wall hero: each frame has its own quiet camera */
    ['.p7-coll .b', '', ['hpany', 15, -5]],
    ['.p7-coll .c', '', ['hpanx', 12, -3]],
    ['.p7-coll .d', '', ['hzout', 14, -8]],
    ['.p7-inter .p7-ig .m', 'R', ['z6in', 25, -8]],   /* big collage: 1.00-1.06, 25 s */
    ['.p7-voice .ph', 'R', ['z6in', 18, -6]],         /* Add your voice: 1.00-1.06, 18 s */
    ['.p7-op', 'R', ['panw', 30, -10]],               /* Stand together: slow horizontal pan, 30 s */
    ['.g-ribbon', 'R'], ['.g-final-img', 'R']
  ];
  var drifts = [  /* items of asymmetric collages: each its own motion, length and phase */
    ['.g-collage > .g-fig', [['pany', 23, -6], ['zout', 19, -2], ['panx', 25, -11]]],
    ['.p7-ig .two > div', [['panw', 15, -4], ['z6out', 20, -12]]]  /* top right: horizontal, 15 s; bottom right: 1.06-1.00, 20 s */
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
    colsTarget();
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

  /* ---------- page-level pause control (pages without ribbons/videos still need a way to stop the motion) ---------- */
  if (!ctls.length && $$('[data-mo-drift]').length) {
    addCtl(document.body);
    ctls[0].classList.add('mo-ctl-fixed');
  }

  /* ---------- Wall: soft fade when filters / pagination swap the grid ---------- */
  ['pr-grid', 'pr-nomatch'].forEach(function (id) {
    var el = document.getElementById(id); if (!el) return;
    new MutationObserver(function () {
      if (el.hidden) return;
      el.classList.remove('mo-swap'); void el.offsetWidth; el.classList.add('mo-swap');
    }).observe(el, { attributes: true, attributeFilter: ['hidden'], childList: true });
    el.addEventListener('animationend', function (e) { if (e.target === el) el.classList.remove('mo-swap'); });
  });

  /* ---------- scroll-linked: panorama parallax + Wall hero columns ---------- */
  var cols = $$('.p7-coll .col'), ticking = false, scrollOn = false;
  function frame() {
    ticking = false;
    pars.forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var k = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
      n.style.setProperty('--mo-y', (-k * r.height * 0.09).toFixed(1) + 'px');   /* +-9% of frame height; scale 1.2 allows 10% */
    });
    colsTarget();
  }
  /* Wall hero: left column rises, right column sinks, up to COL_MAX px, eased toward the scroll target */
  var COL_MAX = 34, colCur = [0, 0], colTgt = [0, 0], colLoop = false;
  function colsTarget() {
    if (!cols.length) return;
    var k = root.classList.contains('mo-paused') || mqM.matches ? 0 : Math.min(Math.max(window.pageYOffset, 0), 600) / 600;
    colTgt = [-COL_MAX * k, COL_MAX * k];
    if (!colLoop) { colLoop = true; requestAnimationFrame(colStep); }
  }
  function colStep() {
    var busy = false;
    cols.slice(0, 2).forEach(function (c, i) {
      var d = colTgt[i] - colCur[i];
      if (Math.abs(d) > 0.05) { colCur[i] += d * 0.12; busy = true; } else colCur[i] = colTgt[i];
      c.style.setProperty('--mo-cy', colCur[i].toFixed(2) + 'px');
    });
    cols[0].parentNode.style.setProperty('--mo-cap', Math.max(colCur[1], 0).toFixed(2) + 'px');   /* caption follows the sinking column */
    if (busy) requestAnimationFrame(colStep); else colLoop = false;
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function setScroll() {
    var on = !mqM.matches;
    pars.forEach(function (n) { n.classList.toggle('mo-par', on); if (!on) n.style.removeProperty('--mo-y'); });
    if (!on) { cols.forEach(function (c) { c.style.removeProperty('--mo-cy'); }); colCur = [0, 0]; colTgt = [0, 0]; }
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
