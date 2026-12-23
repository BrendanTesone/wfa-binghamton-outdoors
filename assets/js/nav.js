/**
 * Shared site navigation bar (single source of truth).
 *
 * Edit BRAND or NAV_LINKS below to update <header class="site-nav"> across every page
 * that loads this script. Existing .lesson-pos and .icon-btn pagination controls inside
 * the header are preserved automatically.
 */
(function () {
  'use strict';

  function detectBase() {
    var src = '';
    var current = document.currentScript;
    if (current && current.getAttribute) {
      src = current.getAttribute('src') || '';
    }
    if (!src) {
      var scripts = document.getElementsByTagName('script');
      for (var i = scripts.length - 1; i >= 0; i--) {
        var s = scripts[i].getAttribute('src') || '';
        if (/(^|\/)assets\/js\/nav\.js(\?|#|$)/.test(s)) {
          src = s;
          break;
        }
      }
    }
    if (src) {
      var clean = src.split(/[?#]/)[0];
      var suffix = 'assets/js/nav.js';
      if (clean.length >= suffix.length && clean.slice(-suffix.length) === suffix) {
        return clean.slice(0, -suffix.length);
      }
    }
    var pathname = window.location.pathname || '';
    if (/\/(lessons|leadership|sims)\//.test(pathname)) {
      return '../';
    }
    return '';
  }

  var BASE = detectBase();
  var ROOT_HREF = BASE || './';

  var BRAND = {
    href: ROOT_HREF,
    logoSrc: BASE + 'assets/img/boc-logo.png',
    logoAlt: 'Binghamton Outdoors Club logo',
    title: 'Binghamton Outdoors Club Training',
    subtitle: ''
  };

  var NAV_LINKS = [
    { key: 'wfa', label: 'WFA Field Medicine Course', href: BASE + 'first-aid' },
    { key: 'leadership', label: 'NOLS Leadership Course', href: BASE + 'leadership' },
    { key: 'sim', label: 'Field Sims', href: BASE + 'sim' },
    { key: 'travel', label: 'Trip Forms', href: BASE + 'travel-reimbursement' }
  ];

  function normalizePath(pathname) {
    if (!pathname) return '/';
    return pathname.replace(/\/+$/, '') || '/';
  }

  function isRootIndex(pathname) {
    var raw = pathname || '/';
    var path = normalizePath(raw);
    return (
      path === '/' ||
      /\/index\.html$/.test(path) ||
      /^\/[^/]+\/$/.test(raw)
    );
  }

  function getActiveKey(pathname) {
    var path = normalizePath(pathname);

    if (/\/travel-reimbursement(\/|\.|-|$)/.test(path)) {
      return 'travel';
    }

    if (/\/(sim|sims)(\/|\.html|$)/.test(path)) {
      return 'sim';
    }

    if (/\/leadership(\/|\.html|-exam|-certify|$)/.test(path)) {
      return 'leadership';
    }

    if (/\/(first-aid|lessons|final_exam|certify|reference|curriculum)(\/|\.|-|$)/.test(path)) {
      return 'wfa';
    }

    return null;
  }

  function renderNav() {
    var header = document.querySelector('header.site-nav');
    if (!header) return;

    var activeKey = getActiveKey(window.location.pathname);

    // Preserve any lesson position label and prev/next pagination controls.
    var lessonPos = header.querySelector('.lesson-pos');
    var iconBtns = Array.prototype.slice.call(header.querySelectorAll('.icon-btn'));

    var wrap = document.createElement('div');
    wrap.className = 'wrap';

    // Brand link
    var brand = document.createElement('a');
    brand.className = 'brand';
    brand.href = BRAND.href;
    if (activeKey === 'wfa' && isRootIndex(window.location.pathname)) {
      brand.setAttribute('aria-current', 'page');
    }

    var logo = document.createElement('img');
    logo.className = 'brand-logo';
    logo.src = BRAND.logoSrc;
    logo.alt = BRAND.logoAlt;

    var titleSpan = document.createElement('span');
    titleSpan.textContent = BRAND.title;

    brand.appendChild(logo);
    brand.appendChild(titleSpan);
    if (BRAND.subtitle) {
      var subSpan = document.createElement('span');
      subSpan.className = 'brand-sub';
      subSpan.textContent = BRAND.subtitle;
      brand.appendChild(subSpan);
    }
    wrap.appendChild(brand);

    if (lessonPos) {
      wrap.appendChild(lessonPos);
    }

    // Navigation links
    var nav = document.createElement('nav');
    nav.className = 'nav-links';
    nav.setAttribute('aria-label', 'Site');

    for (var i = 0; i < NAV_LINKS.length; i++) {
      var item = NAV_LINKS[i];
      var link = document.createElement('a');
      link.href = item.href;
      link.textContent = item.label;
      if (item.key === activeKey) {
        link.setAttribute('aria-current', 'page');
      }
      nav.appendChild(link);
    }

    for (var j = 0; j < iconBtns.length; j++) {
      nav.appendChild(iconBtns[j]);
    }

    wrap.appendChild(nav);

    header.innerHTML = '';
    header.appendChild(wrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNav);
  } else {
    renderNav();
  }
})();
