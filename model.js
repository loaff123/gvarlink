(function (root) {
  'use strict';
  function compare(mode) {
    if (mode !== 'shared' && mode !== 'independent') throw new RangeError('Unknown source identity mode');
    const covariance = mode === 'shared' ? 4 : 0;
    const variance = 4 + 4 - 2 * covariance;
    return { covariance, variance, deviation: Math.sqrt(variance), mean: 2, sourceCount: mode === 'shared' ? 1 : 2 };
  }
  const api = { compare };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GVarLinkDemo = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
