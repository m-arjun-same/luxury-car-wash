/* Gate removal (Buddy's order): the Forge intro/cookie gate never shows.
   CSS hides it instantly; this script clicks the app's own ENTER button so
   the app dismisses the gate itself (unlocks scroll, starts animations).
   The gate node is NEVER removed by hand — React owns it; yanking it out
   crashes the app. CSS keeps it invisible if the click never lands. */
(function () {
  var clicked = false;
  function unlock() {
    document.documentElement.style.removeProperty('overflow');
    if (document.body) document.body.style.removeProperty('overflow');
  }
  function kill() {
    var gate = document.querySelector('.bvdQTf');
    if (!gate) { unlock(); return; }
    if (clicked) return;
    var btns = gate.querySelectorAll('button, a');
    for (var i = 0; i < btns.length; i++) {
      if (/ENTER/i.test(btns[i].textContent || '')) {
        clicked = true;
        btns[i].click();
        setTimeout(unlock, 1000);
        return;
      }
    }
  }
  var iv = setInterval(kill, 120);
  setTimeout(function () { clearInterval(iv); unlock(); }, 5000);
})();
