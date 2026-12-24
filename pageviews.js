/* Lightweight page-view badge; do not count local/private previews.
   Counts are approximate badge requests, not unique people. */
(() => {
  const host = 'fengwz17.github.io';
  if (location.hostname !== host || location.protocol !== 'https:') return;
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  let path = location.pathname.replace(/\/index\.html$/i, '/').replace(/\/+$/, '');
  if (path !== '' && path !== '/zh' && path !== '/_index.zh' && path !== '/blog' && !path.startsWith('/blog/')) return;
  const el = document.querySelector('[data-pageviews]');
  if (!el) return;
  const image = el.querySelector('img');
  const url = 'https://hits.sh/' + host + path + '.svg?view=total&label=Views&color=64748b&labelColor=475569&style=flat';
  // Keep counts small and unobtrusive. On Markdown posts they sit beside
  // the existing date/category; elsewhere they align to the lower-right.
  image.style.height = '16px';
  image.style.opacity = '.72';
  el.style.textAlign = 'right';
  el.style.margin = '12px 0 0';
  image.addEventListener('load', () => {
    const meta = document.querySelector('.post-header .meta');
    if (meta) {
      el.style.margin = '0 0 0 12px';
      meta.appendChild(el);
      el.style.display = 'inline-block';
    }
    el.hidden = false;
  }, {once: true});
  image.addEventListener('error', () => { el.hidden = true; }, {once: true});
  image.src = url;
})();
