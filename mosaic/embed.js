/*
 * Mosaic demo embed for GHL pages.
 *
 * Paste into a GHL Custom Code element:
 *   <div class="mosaic-page" data-page="credentialing"></div>
 *   <script src="https://steveyjones.github.io/eh-pages/mosaic/embed.js"></script>
 *
 * data-page   file name in /mosaic without .html (default: index)
 * data-mode   "full"   (default) the page fills the whole browser window over the GHL page
 *             "inline" the page sits in the GHL layout, one screen tall, scrolling inside
 *
 * The page is fetched fresh from GitHub on every visit, so a push to the repo
 * shows on the GHL page within a few minutes. GHL never needs to change.
 */
(function () {
  var ORIGIN = 'https://steveyjones.github.io';
  var BASE = ORIGIN + '/eh-pages/mosaic/';

  function mount(el) {
    if (el.getAttribute('data-mosaic-ready')) return;
    el.setAttribute('data-mosaic-ready', '1');

    var page = (el.getAttribute('data-page') || 'index').replace(/\.html$/i, '').replace(/[^a-z0-9-]/gi, '');
    var mode = (el.getAttribute('data-mode') || 'full').toLowerCase();

    var f = document.createElement('iframe');
    f.src = BASE + page + '.html?v=' + Date.now();
    f.title = 'Mosaic · ' + page;
    f.setAttribute('allow', 'clipboard-write; fullscreen');
    f.style.border = '0';
    f.style.display = 'block';
    f.style.width = '100%';
    f.style.background = '#F6F3EE';

    if (mode === 'inline') {
      f.style.height = '100vh';
      f.style.height = '100dvh';
    } else {
      f.style.position = 'fixed';
      f.style.top = '0';
      f.style.left = '0';
      f.style.right = '0';
      f.style.bottom = '0';
      f.style.height = '100%';
      f.style.zIndex = '2147483000';
      document.documentElement.style.overflow = 'hidden';
      if (document.body) document.body.style.overflow = 'hidden';
    }
    el.appendChild(f);
  }

  function run() {
    var els = document.querySelectorAll('.mosaic-page');
    for (var i = 0; i < els.length; i++) mount(els[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  // GHL can render custom code late; check again once it settles.
  setTimeout(run, 800);
})();
