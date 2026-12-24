/* Lightweight page-view badge; do not count local/private previews.
   Counts are approximate badge requests, not unique people. */
(() => {
  const host = 'fengwz17.github.io';
  if (location.hostname !== host || location.protocol !== 'https:') return;
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  let path = location.pathname.replace(/\/index\.html$/i, '/').replace(/\/+$/, '');
  if (path !== '' && path !== '/zh' && path !== '/blog' && !path.startsWith('/blog/')) return;
  const el = document.querySelector('[data-pageviews]');
  if (!el) return;
  const image = el.querySelector('img');
  const url = 'https://hits.sh/' + host + path + '.svg?view=total&label=Views&color=64748b&labelColor=475569&style=flat';
  image.addEventListener('load', () => { el.hidden = false; }, {once: true});
  image.addEventListener('error', () => { el.hidden = true; }, {once: true});
  image.src = url;
})();
