// Small helpers for www.madeleine-meurer.com (no external libraries).
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Slideshows: publications, thesis gallery
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var slides = slider.querySelectorAll('.slide');
    var dots = slider.querySelector('.dots');
    var i = 0;
    if (!slides.length) return;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle('active', k === i);
        s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
        s.querySelectorAll('a').forEach(function (a) { if (k === i) a.removeAttribute('tabindex'); else a.setAttribute('tabindex', '-1'); });
      });
      if (dots) dots.querySelectorAll('button').forEach(function (d, k) { d.classList.toggle('active', k === i); });
    }
    if (dots) {
      slides.forEach(function (_, k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Show slide ' + (k + 1));
        b.addEventListener('click', function () { show(k); });
        dots.appendChild(b);
      });
    }
    var prev = slider.querySelector('.arr.prev');
    var next = slider.querySelector('.arr.next');
    if (prev) prev.addEventListener('click', function () { show(i - 1); });
    if (next) next.addEventListener('click', function () { show(i + 1); });
    show(0);
  });

  // Photo bands that scroll slower than the page (Wix "parallax")
  var bands = [].slice.call(document.querySelectorAll('.px'));
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function parallax() {
    var vh = window.innerHeight;
    var wide = window.innerWidth >= 1000;
    bands.forEach(function (band) {
      var im = band.querySelector('img');
      if (!im) return;
      if (!wide || still) { im.style.height = ''; im.style.transform = ''; return; }
      var r = band.getBoundingClientRect();
      var h = r.height;
      im.style.height = Math.max(h, vh) + 'px';
      var t = Math.max(-h, Math.min(vh, r.top));
      im.style.transform = 'translate3d(0,' + (-0.8 * t).toFixed(1) + 'px,0)';
    });
  }
  if (bands.length) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { parallax(); ticking = false; }); }
    }, { passive: true });
    window.addEventListener('resize', parallax);
    parallax();
  }

  // Upcoming events: once an event has ended it leaves the upcoming list
  // (on the Events page it moves to the top of the past events list)
  var past = document.querySelector('[data-past]');
  document.querySelectorAll('[data-upcoming]').forEach(function (list) {
    var now = new Date();
    var shown = 0;
    var ended = [];
    list.querySelectorAll('[data-end]').forEach(function (row) {
      var end = new Date(row.getAttribute('data-end'));
      if (end < now) { ended.push(row); } else { shown++; }
    });
    ended.forEach(function (row) {
      if (past) { past.insertBefore(row, past.firstChild); } else { row.style.display = 'none'; }
    });
    var empty = list.parentNode.querySelector('.no-events');
    if (empty && shown === 0) empty.style.display = 'block';
  });

  // Share: copy the page link
  document.querySelectorAll('[data-copy]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (navigator.clipboard) navigator.clipboard.writeText(a.getAttribute('href')).catch(function () {});
    });
  });

  // Contact form: opens the visitor's email app with the message filled in
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = (f.first.value + ' ' + f.last.value).trim();
      var subject = f.title.value || ('Message from ' + (name || 'your website'));
      var body = f.message.value + '\n\n' + name + (f.email.value ? '\n' + f.email.value : '');
      window.location.href = 'mailto:meurer@rsm.nl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
