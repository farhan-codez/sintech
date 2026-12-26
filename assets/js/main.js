/* SINTIM Luxury Rides - shared behaviour
   Header solidifies on scroll · mobile drawer.
   The hero search bar submits natively; it needs no JavaScript. */

(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var toggle = document.getElementById('nav-toggle');
  var nav    = document.getElementById('primary-nav');

  /* --- Sticky header ---------------------------------------------------- */

  if (header) {
    var stuck = false;

    var sync = function () {
      var next = window.scrollY > 24;
      if (next === stuck) return;
      stuck = next;
      header.classList.toggle('is-stuck', stuck);
    };

    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  /* --- Mobile drawer ---------------------------------------------------- */

  if (toggle && nav) {
    var setNav = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';

      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus();
      }
    };

    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        toggle.focus();
      }
    });

    // Leaving the mobile breakpoint must not strand an open drawer.
    var wide = window.matchMedia('(min-width: 1024px)');
    if (wide.addEventListener) {
      wide.addEventListener('change', function (e) { if (e.matches) setNav(false); });
    }
  }
})();
