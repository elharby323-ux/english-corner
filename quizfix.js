/* keep quiz questions on one line: shrink the font a little, wrap only when it truly cannot fit */
(function () {
  function fitQp() {
    document.querySelectorAll('.q .qp, .qq').forEach(function (p) {
      p.style.fontSize = ''; p.style.whiteSpace = 'nowrap';
      var fs = parseFloat(getComputedStyle(p).fontSize) || 15;
      while (p.scrollWidth > p.clientWidth + 1 && fs > 11) { fs -= 0.5; p.style.fontSize = fs + 'px'; }
      if (p.scrollWidth > p.clientWidth + 1) { p.style.fontSize = ''; p.style.whiteSpace = 'normal'; }
    });
  }
  var t;
  function soon() { clearTimeout(t); t = setTimeout(fitQp, 60); }
  window.addEventListener('load', soon);
  window.addEventListener('resize', soon);
  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('app') || document.body;
    new MutationObserver(soon).observe(app, { childList: true, subtree: true });
    soon();
  });
})();
