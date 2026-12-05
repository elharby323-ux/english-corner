/* quiz typography helpers: per-question text direction (English questions read LTR, Arabic stay RTL)
   and keeping a question on one line by shrinking the font a little, wrapping only when it truly cannot fit */
(function () {
  function isLatin(s) {
    var a = 0, l = 0, c;
    for (var i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if (c >= 0x0600 && c <= 0x06FF) a++;
      else if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) l++;
    }
    return l > a;
  }
  function applyDir() {
    document.querySelectorAll('.card.q, .card.qz').forEach(function (box) {
      var p = box.querySelector('.qp, .qq'); if (!p) return;
      var ltr = isLatin(p.textContent || '');
      p.setAttribute('dir', ltr ? 'ltr' : 'rtl');
      p.style.textAlign = ltr ? 'left' : '';
      var opts = box.querySelector('.opts');
      if (opts) opts.setAttribute('dir', ltr ? 'ltr' : 'rtl');
    });
  }
  function fitQp() {
    document.querySelectorAll('.q .qp, .qq').forEach(function (p) {
      p.style.fontSize = ''; p.style.whiteSpace = 'nowrap';
      var fs = parseFloat(getComputedStyle(p).fontSize) || 15;
      while (p.scrollWidth > p.clientWidth + 1 && fs > 11) { fs -= 0.5; p.style.fontSize = fs + 'px'; }
      if (p.scrollWidth > p.clientWidth + 1) { p.style.fontSize = ''; p.style.whiteSpace = 'normal'; }
    });
  }
  function run() { applyDir(); fitQp(); }
  var t;
  function soon() { clearTimeout(t); t = setTimeout(run, 60); }
  window.addEventListener('load', soon);
  window.addEventListener('resize', soon);
  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('app') || document.body;
    new MutationObserver(soon).observe(app, { childList: true, subtree: true });
    soon();
  });
})();
