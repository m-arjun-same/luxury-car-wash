/* Gate removal (Buddy's order): the Forge intro/cookie gate never shows.
   CSS hides it instantly; this script clicks the app's own ENTER button
   until the app actually dismisses the gate — a click that lands before
   React hydration is swallowed, so it retries until the button is gone.
   The gate node is NEVER removed by hand — React owns it; yanking it out
   crashes the app. CSS keeps it invisible if no click ever lands. */
(function () {
  function unlock() {
    document.documentElement.style.removeProperty('overflow');
    if (document.body) document.body.style.removeProperty('overflow');
  }
  function enterBtn() {
    var gate = document.querySelector('.bvdQTf');
    if (!gate) return null;
    var btns = gate.querySelectorAll('button, a');
    for (var i = 0; i < btns.length; i++) {
      if (/ENTER/i.test(btns[i].textContent || '')) return btns[i];
    }
    return null;
  }
  var iv = setInterval(function () {
    var b = enterBtn();
    if (b) { b.click(); } else { unlock(); }
    if (!document.querySelector('.bvdQTf')) { clearInterval(iv); unlock(); }
  }, 400);
  setTimeout(function () { clearInterval(iv); unlock(); }, 15000);
})();
