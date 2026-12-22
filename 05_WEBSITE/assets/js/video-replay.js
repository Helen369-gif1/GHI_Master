/* video-replay.js — silent videos with video[data-replay].
   Each time the block is half visible: plays once from the start and stays on its last frame.
   When it leaves the screen: pause and return to the first frame, ready to play again.
   prefers-reduced-motion: nothing plays, the poster frame stays. */
(function () {
  var videos = [].slice.call(document.querySelectorAll('video[data-replay]'));
  if (!videos.length) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  if ((rm && rm.matches) || !('IntersectionObserver' in window)) return;
  function reset(v) { try { v.pause(); v.currentTime = 0; } catch (err) {} }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        try { v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (err) {}
      } else reset(v);
    });
  }, { threshold: 0.5 });
  videos.forEach(function (v) { io.observe(v); });
})();
