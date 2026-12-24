/* affordability.js — S04 only. Display extras; calculators.js (client formulas) is untouched.
   Briefly highlights a result when its value changes. No effect with prefers-reduced-motion. */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('MutationObserver' in window)) return;
  var out = document.querySelectorAll('.s4-calc .results strong');
  [].forEach.call(out, function (el) {
    var t;
    new MutationObserver(function () {
      el.classList.add('s4-tick');
      clearTimeout(t);
      t = setTimeout(function () { el.classList.remove('s4-tick'); }, 90);
    }).observe(el, { childList: true, characterData: true, subtree: true });
  });
})();
