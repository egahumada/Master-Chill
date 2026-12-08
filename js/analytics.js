(function () {
  'use strict';

  var cfg = window.MASTER_CHILL_ANALYTICS_CONFIG || {};
  var rawCode = typeof cfg.goatcounterCode === 'string' ? cfg.goatcounterCode.trim() : '';
  var validCode = /^[a-z0-9-]+$/i.test(rawCode) ? rawCode.toLowerCase() : '';
  var customEndpoint = typeof cfg.endpoint === 'string' ? cfg.endpoint.trim() : '';
  var endpoint = customEndpoint || (validCode ? 'https://' + validCode + '.goatcounter.com/count' : '');
  var scriptSrc = typeof cfg.scriptSrc === 'string' && cfg.scriptSrc.trim()
    ? cfg.scriptSrc.trim()
    : 'https://gc.zgo.at/count.js';

  var state = {
    enabled: !!endpoint,
    loaded: false,
    failed: false,
    pendingEvents: []
  };

  function sendToGoatCounter(payload) {
    if (!state.enabled || state.failed) return false;
    try {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count(payload);
        return true;
      }
    } catch (_) {
      // No interrumpir el juego ante fallos de analítica
    }
    return false;
  }

  function flushPendingEvents() {
    if (!state.enabled || state.failed || !state.pendingEvents.length) return;
    var queue = state.pendingEvents.slice();
    state.pendingEvents.length = 0;
    for (var i = 0; i < queue.length; i++) {
      sendToGoatCounter(queue[i]);
    }
  }

  function initGoatCounter() {
    if (!state.enabled) return;
    try {
      window.goatcounter = window.goatcounter || {};
      if (cfg.allowLocal === true) {
        window.goatcounter.allow_local = true;
      }

      if (typeof window.goatcounter.count === 'function') {
        state.loaded = true;
        return;
      }

      var existing = document.querySelector('script[data-goatcounter]');
      if (existing) return;

      var script = document.createElement('script');
      script.async = true;
      script.src = scriptSrc;
      script.setAttribute('data-goatcounter', endpoint);
      script.onload = function () {
        state.loaded = true;
        flushPendingEvents();
      };
      script.onerror = function () {
        state.failed = true;
        state.pendingEvents.length = 0;
      };
      (document.head || document.documentElement).appendChild(script);
    } catch (_) {
      state.failed = true;
      state.pendingEvents.length = 0;
    }
  }

  function trackMatchStart() {
    if (!state.enabled || state.failed) return false;
    var payload = {
      path: 'partida-iniciada',
      title: 'Partida iniciada (1P vs CPU)',
      event: true,
      no_session: true
    };
    if (sendToGoatCounter(payload)) return true;
    if (!state.loaded && state.pendingEvents.length < 10) {
      state.pendingEvents.push(payload);
    }
    return false;
  }

  window.MasterChillAnalytics = {
    provider: 'goatcounter',
    isEnabled: function () { return state.enabled && !state.failed; },
    trackMatchStart: trackMatchStart
  };

  initGoatCounter();
})();
