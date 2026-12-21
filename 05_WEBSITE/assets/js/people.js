/* people.js — Global Dream Wall filters (P01-02/P01-03). Static design behaviour: no data source is connected,
   so any active filter shows the "no match" message. Hook for loading/empty/error states: #pr-states. */
(function () {
  var f = document.getElementById('pr-form');
  var g = document.getElementById('pr-grid');
  var n = document.getElementById('pr-nomatch');
  var clear = document.getElementById('pr-clear');
  if (!f || !g || !n || !clear) return;
  function active() {
    if (f.querySelector('#search').value.trim() !== '') return true;
    return ['country', 'role', 'organization'].some(function (id) {
      return f.querySelector('#' + id).selectedIndex > 0;
    });
  }
  function update() {
    var a = active();
    g.hidden = a;
    n.hidden = !a;
  }
  f.addEventListener('input', update);
  f.addEventListener('change', update);
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  clear.addEventListener('click', function () { f.reset(); update(); });
  var nmClear = document.getElementById('pr-nomatch-clear');
  if (nmClear) nmClear.addEventListener('click', function () { clear.click(); clear.focus(); });
})();
