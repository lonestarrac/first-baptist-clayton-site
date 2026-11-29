(function () {
  var toggle = document.querySelector('.mobile-toggle');
  var nav = document.querySelector('.main-nav');
  if (nav && !nav.querySelector('a[href="/tap"]')) {
    var tap = document.createElement('a');
    tap.href = '/tap';
    tap.textContent = 'TAP';
    nav.insertBefore(tap, nav.querySelector('a[href="/give"]'));
  }
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('mobile-open');
    toggle.textContent = open ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
