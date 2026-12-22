/* join.js — J02 design-review helper. Visual state preview only: nothing is sent, saved or stored. */
(function () {
  var root = document.documentElement;
  var form = document.getElementById('join-form');
  if (!form) return;
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  var radios = document.querySelectorAll('input[name="jstate"]');
  var hl = document.getElementById('j-hl');
  var req = form.querySelectorAll('input[required]');
  var body = form.querySelector('.j-body');

  function setState(s) {
    root.setAttribute('data-jstate', s);
    form.setAttribute('aria-busy', s === 'loading' ? 'true' : 'false');
    req.forEach(function (i) { if (s === 'error') i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); });
    form.querySelectorAll('.j-body input').forEach(function (i) { i.disabled = (s === 'loading'); });
    var join = form.querySelector('.j-join');
    if (join) { if (s === 'loading') { join.setAttribute('aria-disabled', 'true'); join.setAttribute('tabindex', '-1'); } else { join.removeAttribute('aria-disabled'); join.removeAttribute('tabindex'); } }
    if (body) { if (s === 'unavailable') body.setAttribute('hidden', ''); else body.removeAttribute('hidden'); }
    radios.forEach(function (r) { r.checked = (r.value === s); });
  }
  radios.forEach(function (r) { r.addEventListener('change', function () { if (r.checked) setState(r.value); }); });
  if (hl) hl.addEventListener('change', function () { if (hl.checked) root.setAttribute('data-jhl', ''); else root.removeAttribute('data-jhl'); });

  var m = /[?&]state=(loaded|loading|error|unavailable)\b/.exec(location.search);
  setState(m ? m[1] : 'loaded');
  if (/[?&]review=1\b/.test(location.search) && hl) { hl.checked = true; root.setAttribute('data-jhl', ''); }
})();
