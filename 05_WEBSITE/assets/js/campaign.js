/* campaign.js — C02 The First Million only. Scoped to #c2-pano, #c2-collage, #c2-wallfig.
   - collage: items appear one by one (180 ms apart, 700 ms each, opacity + scale .97 -> 1) every time the
     block comes back on screen; it is reset only after it has fully left the screen; invite tile last
   - Wall photo: one slow 10 s zoom 1.00 -> 1.035 inside a fixed frame, once
   - panorama: silent video (data-loop="1" loops it); starts from the beginning when half visible, stops when it
     has left the screen; pause button; the still image is the poster until it plays
   prefers-reduced-motion: nothing runs, static page. */
(function () {
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = !!(rm && rm.matches);
  var hasIO = 'IntersectionObserver' in window;
  var $ = function (id) { return document.getElementById(id); };

  /* ---- panorama video (works only once a video file is named in the markup) ---- */
  var fig = $('c2-pano');
  if (fig && !reduced && hasIO) {
    var small = window.matchMedia('(max-width:700px)').matches;
    var src = (small && fig.getAttribute('data-video-m')) || fig.getAttribute('data-video');
    if (src) {
      var img = fig.querySelector('img');
      var v = document.createElement('video');
      var loop = fig.getAttribute('data-loop') === '1';
      v.muted = true; v.loop = loop; v.playsInline = true; v.preload = 'metadata';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.poster = img.currentSrc || img.src; v.src = src;
      fig.insertBefore(v, fig.firstChild);
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'c2-pano-btn'; b.innerHTML = '<i aria-hidden="true"></i>';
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
          /* autoplay refused (power saving etc.): show the Play button instead of a false Pause */
          if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') setPaused(true); });
        } else v.pause();
      };
      b.addEventListener('click', function () { setPaused(!userPaused); sync(); });
      /* start at half visible, stop only when fully gone, so scrolling around one edge does not restart it */
      new IntersectionObserver(function (es) {
        var e = es[es.length - 1];
        if (!active && e.intersectionRatio >= 0.49) {
          active = true;
          try { v.currentTime = 0; } catch (err) {}
          sync();
        } else if (active && !e.isIntersecting) {
          active = false;
          sync();
        }
      }, { threshold: [0, 0.5] }).observe(fig);
    }
  }
  if (reduced || !hasIO) return;

  /* ---- collage: staggered reveal on every entry ---- */
  var col = $('c2-collage');
  if (col) {
    var items = [].slice.call(col.children);
    var shown = false;
    var hide = function () {
      col.classList.add('c2-noanim');
      items.forEach(function (n) { n.style.transitionDelay = ''; n.classList.add('c2-pre'); });
      void col.offsetWidth; /* apply the start state before transitions come back */
      col.classList.remove('c2-noanim');
      shown = false;
    };
    var show = function () {
      items.forEach(function (n, i) {
        n.style.transitionDelay = (i * 180) + 'ms';
        n.classList.remove('c2-pre');
      });
      shown = true;
    };
    hide();
    /* enter at 15% of the block, reset only at 0% */
    new IntersectionObserver(function (es) {
      var e = es[es.length - 1];
      if (!shown && e.intersectionRatio >= 0.149) show();
      else if (shown && !e.isIntersecting) hide();
    }, { threshold: [0, 0.15] }).observe(col);
  }

  /* ---- Wall photo: single slow zoom ---- */
  var wf = $('c2-wallfig');
  if (wf) {
    var io2 = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io2.disconnect(); wf.classList.add('c2-zoom');
    }, { threshold: 0.35 });
    io2.observe(wf);
  }
})();
