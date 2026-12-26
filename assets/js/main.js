/* SINTIM Luxury Rides - shared behaviour
   Header solidifies on scroll · mobile drawer · scroll reveals · page transitions.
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

  /* --- Scroll reveal ---------------------------------------------------- */

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduced) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* --- Page transitions ------------------------------------------------- */

  var transition = document.createElement('div');
  transition.className = 'page-transition';
  transition.innerHTML = '<div class="page-transition__bar"></div>';
  document.body.appendChild(transition);

  var links = document.querySelectorAll('a[href]');
  links.forEach(function (link) {
    var href = link.getAttribute('href');
    // Skip external, anchor, mailto, tel, wa.me links
    if (!href) return;
    if (href.startsWith('http') || href.startsWith('mailto') ||
        href.startsWith('tel') || href.startsWith('https') ||
        href.startsWith('#') || href.startsWith('javascript:')) return;

    link.addEventListener('click', function (e) {
      var target = href;
      // Only intercept same-origin navigation
      try {
        var url = new URL(target, window.location.origin);
        if (url.origin !== window.location.origin) return;
      } catch (err) { return; }

      e.preventDefault();

      transition.classList.add('is-active');

      setTimeout(function () {
        window.location.href = target;
      }, 450);
    });
  });

  // Fade out transition overlay on load
  window.addEventListener('load', function () {
    setTimeout(function () {
      transition.classList.remove('is-active');
    }, 300);
  });
})();
