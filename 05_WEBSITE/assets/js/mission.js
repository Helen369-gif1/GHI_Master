/* mission.js — M01 Our Mission only.
   - every block that has [data-m1-group] plays its entrance each time it comes back on screen
     (enters at 15% visible, resets only after it has fully left the screen)
   - the wide photo can be a silent looping video: fill data-video / data-video-m on #m1-wide
     (plays while on screen, starts from the beginning on each entry, stops when it leaves, pause button)
   prefers-reduced-motion: nothing runs, the page stays static. */
(function () {
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = !!(rm && rm.matches);
  if (reduced || !('IntersectionObserver' in window)) return;
  var root = document.documentElement;

  /* ---- wide photo as video ---- */
  var fig = document.getElementById('m1-wide');
  if (fig) {
    var small = matchMedia('(max-width:860px)').matches;
    var src = (small && fig.getAttribute('data-video-m')) || fig.getAttribute('data-video');
    if (src) {
      var img = fig.querySelector('img');
      var v = document.createElement('video');
      v.muted = true; v.loop = fig.getAttribute('data-loop') !== '0'; v.playsInline = true; v.preload = 'metadata';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.poster = img.currentSrc || img.src; v.src = src;
      fig.insertBefore(v, fig.firstChild);
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'm1-vbtn'; b.innerHTML = '<i aria-hidden="true"></i>';
      b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Pause video');
      fig.appendChild(b);
      var active = false, userPaused = false;
      var setPaused = function (on) {
        userPaused = on;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.setAttribute('aria-label', on ? 'Play video' : 'Pause video');
      };
      var sync = function () {
        if (active && !userPaused) {
          var p = v.play();
          if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') setPaused(true); });
        } else v.pause();
      };
      b.addEventListener('click', function () { setPaused(!userPaused); sync(); });
      new IntersectionObserver(function (es) {
        var e = es[es.length - 1];
        if (!active && e.intersectionRatio >= 0.49) { active = true; try { v.currentTime = 0; } catch (err) {} sync(); }
        else if (active && !e.isIntersecting) { active = false; sync(); }
      }, { threshold: [0, 0.5] }).observe(fig);
    }
  }

  /* ---- entrances, repeated on every return ---- */
  var groups = [].slice.call(document.querySelectorAll('[data-m1-group]'));
  root.classList.add('m1-js');
  groups.forEach(function (g) {
    var shown = false;
    var set = function (on) {
      g.classList.add('m1-noanim');
      void g.offsetWidth;
      if (!on) g.classList.remove('m1-in');
      g.classList.remove('m1-noanim');
      if (on) { void g.offsetWidth; g.classList.add('m1-in'); }
      shown = on;
    };
    new IntersectionObserver(function (es) {
      var e = es[es.length - 1];
      if (!shown && e.intersectionRatio >= 0.149) set(true);
      else if (shown && !e.isIntersecting) set(false);
    }, { threshold: [0, 0.15] }).observe(g);
  });
})();
