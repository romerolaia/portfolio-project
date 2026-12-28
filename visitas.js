/* Visit counter: Vercel Web Analytics (no cookies). Only runs on the live domain.
   Opening any page once with ?mis-visitas=no stops counting that browser; ?mis-visitas=si counts it again. */
(function () {
  var KEY = 'lr-no-contar', off = false;
  try {
    var q = new URLSearchParams(location.search).get('mis-visitas');
    if (q === 'no') localStorage.setItem(KEY, '1');
    if (q === 'si') localStorage.removeItem(KEY);
    off = localStorage.getItem(KEY) === '1';
    if (q === 'no' || q === 'si') {
      history.replaceState(null, '', location.pathname + location.hash);
      document.addEventListener('DOMContentLoaded', function () {
        var n = document.createElement('div');
        n.textContent = off ? 'Listo: este navegador ya no cuenta como visita.' : 'Listo: este navegador vuelve a contar como visita.';
        n.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:9999;background:#161827;color:#fff;font:15px/1.4 Inter,sans-serif;padding:14px 22px;border-radius:100px;box-shadow:0 12px 32px rgba(0,0,0,.25);text-align:center';
        document.documentElement.appendChild(n);
        setTimeout(function () { n.remove(); }, 6000);
      });
    }
  } catch (e) {}
  if (off || !/(^|\.)laiaromerodesign\.com$/.test(location.hostname)) return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
