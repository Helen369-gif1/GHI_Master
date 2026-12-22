/* video-once.js — silent videos.
   video.p7-video / video.g-video / video[data-once]: plays once when half visible, then stays on its last frame.
   video[data-loop] (also .p7-video with data-loop): loops while half visible; pauses off screen; resumes each time it re-enters.
   prefers-reduced-motion: nothing plays, the poster frame stays. */
(function () {
  var videos = [].slice.call(document.querySelectorAll('video.p7-video:not([data-replay]), video.g-video:not([data-replay]), video[data-once], video[data-loop]'));
  if (!videos.length) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  if ((rm && rm.matches) || !('IntersectionObserver' in window)) return; /* poster frame stays */
  function play(v) { try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (err) {} }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target, loops = v.hasAttribute('data-loop');
      if (e.isIntersecting) {
        if (!loops) io.unobserve(v);
        if (loops && document.documentElement.classList.contains('mo-paused')) return;
        play(v);
      } else if (loops) v.pause();
    });
  }, { threshold: 0.5 });
  videos.forEach(function (v) { if (v.hasAttribute('data-loop')) v.loop = true; io.observe(v); });
})();
