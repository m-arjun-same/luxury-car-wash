/* Gate removal (Buddy's order): the Forge intro/cookie gate never shows.
   CSS hides it instantly; this script clicks the app's own ENTER button so
   the app dismisses the gate itself (unlocks scroll, starts animations).
   Fallback: if no button appears, remove the gate node + force-unlock. */
(function () {
  var done = false;
  function unlock() {
    document.documentElement.style.removeProperty('overflow');
    document.body && document.body.style.removeProperty('overflow');
  }
  function kill() {
    if (done) return;
    var gate = document.querySelector('.bvdQTf');
    var btns = gate ? gate.querySelectorAll('button, a') : [];
    for (var i = 0; i < btns.length; i++) {
      if (/ENTER/i.test(btns[i].textContent || '')) {
        done = true;
        btns[i].click();
        setTimeout(function () { var g = document.querySelector('.bvdQTf'); if (g) g.remove(); unlock(); }, 900);
        return;
      }
    }
  }
  var iv = setInterval(kill, 120);
  setTimeout(function () {
    clearInterval(iv);
    var g = document.querySelector('.bvdQTf');
    if (g && !done) { g.remove(); unlock(); }
  }, 4000);
})();
