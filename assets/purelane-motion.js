/**
 * Purelane shared motion controller
 * - Progressive enhancement only: every section is fully usable with this
 *   script absent (no-JS renders all content immediately visible, static).
 * - Respects prefers-reduced-motion at every entry point.
 * - No external dependencies. Loaded once with `defer`.
 */
(function () {
  'use strict';

  // Guard against double-init: multiple Purelane sections each request this
  // file via asset_url, and a merchant could add the same section type more
  // than once. The browser caches the file, but each <script> tag would
  // otherwise re-run this IIFE and double up observers/marquee clones.
  if (window.__plMotionInitialized) return;
  window.__plMotionInitialized = true;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- scroll reveal ---------------- */
  function initReveal() {
    var items = document.querySelectorAll('.pl-rv');
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('pl-in'); });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('pl-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- marquee duplication + explicit pause control ----------------
     Sections render one copy of their track in Liquid (so screen readers
     and no-JS visitors get a single, correctly-ordered list). This script
     clones the content once so the CSS animation can loop seamlessly,
     and hides the clone from assistive tech. It also wires up a visible
     pause/play button (WCAG 2.2.2: Pause, Stop, Hide) in addition to the
     hover/focus auto-pause, since hover/focus alone isn't reachable by
     screen-reader-only users navigating linearly.
  ------------------------------------------------------- */
  function initMarquee() {
    var wraps = document.querySelectorAll('.pl-marquee');
    wraps.forEach(function (wrap) {
      var track = wrap.querySelector('[data-pl-marquee-track]');
      var toggle = wrap.querySelector('[data-pl-marquee-toggle]');
      var label = toggle ? toggle.querySelector('[data-pl-marquee-toggle-label]') : null;

      if (track && track.dataset.plCloned !== 'true') {
        var clone = track.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.removeAttribute('data-pl-marquee-track');
        clone.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
        track.parentNode.appendChild(clone);
        track.dataset.plCloned = 'true';

        if (reduceMotion) {
          wrap.style.setProperty('--pl-marquee-duration', '0s');
          clone.style.display = 'none';
        }
      }

      if (toggle) {
        toggle.style.display = 'inline-flex';
        var paused = reduceMotion; // start paused if the user prefers reduced motion
        var applyState = function () {
          wrap.classList.toggle('pl-marquee--paused', paused);
          toggle.setAttribute('aria-pressed', String(paused));
          if (label) label.textContent = paused ? 'Play scrolling' : 'Pause scrolling';
        };
        applyState();
        toggle.addEventListener('click', function () {
          paused = !paused;
          applyState();
        });
      }
    });
  }

  /* ---------------- keyboard-friendly rail scroll buttons ---------------- */
  function initRailControls() {
    var rails = document.querySelectorAll('[data-pl-rail]');
    rails.forEach(function (rail) {
      var prev = rail.parentElement.querySelector('[data-pl-rail-prev]');
      var next = rail.parentElement.querySelector('[data-pl-rail-next]');
      if (!prev && !next) return;
      var step = function () {
        var card = rail.querySelector(':scope > *');
        return card ? card.getBoundingClientRect().width + 22 : 280;
      };
      if (next) {
        next.addEventListener('click', function () {
          rail.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' });
        });
      }
      if (prev) {
        prev.addEventListener('click', function () {
          rail.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' });
        });
      }
    });
  }

  /* ---------------- hero rotator (optional, only on hero section) -------- */
  function initHeroRotator() {
    var stage = document.querySelector('[data-pl-hero-stage]');
    if (!stage) return;
    var slides = [].slice.call(stage.querySelectorAll('[data-pl-hero-slide]'));
    var dots = [].slice.call(stage.parentElement.querySelectorAll('[data-pl-hero-dot]'));
    if (slides.length < 2) return;

    var i = 0;
    var timer = null;

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) { s.classList.toggle('is-active', idx === i); });
      dots.forEach(function (d, idx) {
        d.classList.toggle('is-active', idx === i);
        d.setAttribute('aria-current', idx === i ? 'true' : 'false');
      });
    }
    function play() {
      if (timer || reduceMotion) return;
      timer = setInterval(function () { go(i + 1); }, 4200);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { stop(); go(idx); play(); });
    });
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', play);
    stage.addEventListener('focusin', stop);
    stage.addEventListener('focusout', play);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? play() : stop(); });
      }, { threshold: 0.2 }).observe(stage);
    } else {
      play();
    }
  }

  function init() {
    initReveal();
    initMarquee();
    initRailControls();
    initHeroRotator();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
