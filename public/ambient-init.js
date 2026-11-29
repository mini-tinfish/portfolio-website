/*
 * Ambient effects preference, applied before the page is drawn (so entrance
 * effects never flash). "on" or "off" from the visitor's own choice, saved in
 * this browser only; otherwise off when the system asks for reduced motion.
 * Without JavaScript the attribute is never set and no effect runs.
 */
(function () {
  var value = null;
  try { value = window.localStorage.getItem('emt-ambient'); } catch (error) { value = null; }
  if (value !== 'on' && value !== 'off') {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    value = still ? 'off' : 'on';
  }
  document.documentElement.setAttribute('data-ambient', value);
})();
