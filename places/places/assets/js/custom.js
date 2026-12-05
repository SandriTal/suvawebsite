/*
 * Places — free Bootstrap 5 template by uiCookies (https://uicookies.com)
 * Vanilla JavaScript. No jQuery, no plugins.
 */
(function () {
  'use strict';

  /* Navbar: solid + auto-hide/reveal after scrolling */
  function initNavbar() {
    var nav = document.querySelector('.probootstrap_navbar');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      var st = window.scrollY;
      if (st > 150) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled', 'sleep', 'awake');
      if (st > 350) nav.classList.add('awake');
      else if (nav.classList.contains('awake')) { nav.classList.remove('awake'); nav.classList.add('sleep'); }
    }, { passive: true });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* Smooth scroll for in-page anchors; close the mobile menu after a jump */
  function initSmoothScroll() {
    document.querySelectorAll('a.smoothscroll[href^="#"], #probootstrap-navbar a[href^="#"], .home-tallinn a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href || href === '#' || href.length < 2) return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        var menu = document.querySelector('#probootstrap-menu.show');
        if (menu && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
      });
    });
  }

  /* Scroll-triggered reveals (.probootstrap-animate + data-animate-effect) */
  function initAnimations() {
    var items = document.querySelectorAll('.probootstrap-animate');
    if (!items.length) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('probootstrap-animated'); });
      return;
    }
    var queue = [], flushTimer = null;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || entry.target.classList.contains('probootstrap-animated')) return;
        queue.push(entry.target);
        observer.unobserve(entry.target);
      });
      if (queue.length && !flushTimer) {
        flushTimer = setTimeout(function () {
          queue.forEach(function (el, k) {
            setTimeout(function () {
              var effect = el.getAttribute('data-animate-effect') || 'fadeInUp';
              el.classList.add(effect, 'probootstrap-animated');
            }, k * 50);
          });
          queue = [];
          flushTimer = null;
        }, 50);
      }
    }, { rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initSmoothScroll();
    initAnimations();
  });
})();
