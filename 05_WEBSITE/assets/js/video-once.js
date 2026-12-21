/* video-once.js — each video.g-video plays once when half visible, then stays on its last frame. */
(function () {
  var videos = [].slice.call(document.querySelectorAll('video.g-video'));
  if (!videos.length) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  if ((rm && rm.matches) || !('IntersectionObserver' in window)) return; /* poster frame stays */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      try {
        var p = e.target.play();
        if (p && p.catch) p.catch(function () {});
      } catch (err) {}
    });
  }, { threshold: 0.5 });
  videos.forEach(function (v) { io.observe(v); });
})();
