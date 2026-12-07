/* ==========================================================================
   Kubernetes Interactive Guide — Knowledge Atlas Runtime Bridge
   Derives LESSONS from window.KA_SITE.pages, forwards `ka:themechange` to
   `k8s-themechange` so SVG overlays redraw cleanly, and provides helpers.
   ========================================================================== */
(function (root) {
  'use strict';

  var pages = (root.KA_SITE && Array.isArray(root.KA_SITE.pages)) ? root.KA_SITE.pages : [];
  var LESSONS = pages.map(function (p) {
    return {
      id: p.id,
      short: p.shortTitle || p.title,
      title: p.title,
      path: p.path
    };
  });

  function resolveHref(basePath, lessonPath) {
    var prefix = (!basePath || basePath === '.') ? './' : (basePath.replace(/\/+$/, '') + '/');
    return prefix + lessonPath;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function bindCopyButton(btnEl, getTextFn) {
    if (!btnEl) return;
    btnEl.addEventListener('click', function () {
      var text = getTextFn();
      var orig = btnEl.getAttribute('data-orig-label') || btnEl.textContent;
      btnEl.setAttribute('data-orig-label', orig);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btnEl.textContent = '已複製！';
          setTimeout(function () { btnEl.textContent = orig; }, 1600);
        });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        btnEl.textContent = '已複製！';
        setTimeout(function () { btnEl.textContent = orig; }, 1600);
      }
    });
  }

  root.addEventListener('ka:themechange', function (e) {
    var theme = (e && e.detail && e.detail.theme) ||
      (root.KA && typeof root.KA.getTheme === 'function' ? root.KA.getTheme() : 'light');
    root.dispatchEvent(new CustomEvent('k8s-themechange', { detail: theme }));
  });

  root.K8sSite = {
    LESSONS: LESSONS,
    init: function () {},
    resolveHref: resolveHref,
    escapeHtml: escapeHtml,
    bindCopyButton: bindCopyButton
  };
})(window);
