/* Mentora — theme (light/dark) + language toggle buttons.
   Loaded in <head> after i18n.js. Applies the saved theme before first paint,
   then injects the two buttons into the top bar. */
(function () {
  var d = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var theme = get('theme');
  if (theme !== 'dark' && theme !== 'light') {
    theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  d.setAttribute('data-theme', theme);

  var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function themeColor(th) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', th === 'dark' ? '#0a0f2e' : '#4a35f0');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var host = document.querySelector('.nav-actions');
    if (!host) {
      var nav = document.querySelector('.nav');
      if (nav) { host = document.createElement('div'); host.className = 'nav-actions'; nav.appendChild(host); }
    }
    var box = document.createElement('div');
    box.className = 'ctrls';
    if (host) host.insertBefore(box, host.firstChild);
    else { box.className += ' ctrls-float'; document.body.appendChild(box); }

    var tb = document.createElement('button');
    tb.type = 'button'; tb.className = 'ctrl-btn';
    function paintTheme() {
      var cur = d.getAttribute('data-theme');
      tb.innerHTML = cur === 'dark' ? SUN : MOON;
      var label = t(cur === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      tb.setAttribute('aria-label', label); tb.title = label;
      themeColor(cur);
    }
    tb.addEventListener('click', function () {
      var next = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      d.setAttribute('data-theme', next); set('theme', next); paintTheme();
    });
    paintTheme();

    var lb = document.createElement('button');
    lb.type = 'button'; lb.className = 'ctrl-btn ctrl-lang';
    lb.textContent = LANG === 'ar' ? 'EN' : 'عربي';
    lb.setAttribute('aria-label', t('Switch language')); lb.title = t('Switch language');
    lb.addEventListener('click', function () {
      set('lang', LANG === 'ar' ? 'en' : 'ar');
      location.reload();
    });

    box.appendChild(tb); box.appendChild(lb);
  });
})();
