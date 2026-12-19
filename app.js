(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const write = (id, text) => { byId(id).textContent = text; };
  function render(mode) {
    const shared = mode === 'shared';
    const result = window.GVarLinkDemo.compare(mode);
    write('a-symbol', shared ? 'z' : 'zₐ');
    write('b-symbol', shared ? 'z' : 'zᵦ');
    write('variance', result.variance);
    write('covariance', result.covariance);
    write('deviation', result.deviation === 0 ? '0' : '√8 ≈ 2.83');
    write('result-kind', shared ? 'Shared identity' : 'Independent identities');
    write('result-summary', shared ? 'The shared contribution cancels exactly in this affine contrast.' : 'Independent contributions do not cancel, despite equal labels and values.');
    write('source-description', shared ? 'Both writers use the same standardized source z, with mean 0 and variance 1.' : 'Each writer uses a distinct standardized source, with mean 0 and variance 1. The sources are declared uncorrelated.');
    write('formula-result', `4 + 4 − 2 × ${result.covariance} = ${result.variance}`);
    document.querySelector('.symbol-sub-a').textContent = shared ? '' : 'ₐ';
    document.querySelector('.symbol-sub-b').textContent = shared ? '' : 'ᵦ';
    write('uuid-b', shared ? 'UUID A' : 'UUID B');
    write('context-sources', `${result.sourceCount} declared source${shared ? '' : 's'}`);
    write('flow-variance', result.variance);
    write('metadata-identity', shared ? 'Same UUID across both files' : 'A distinct UUID for each file');
  }
  document.querySelectorAll('input[name="identity"]').forEach((input) => {
    input.addEventListener('change', () => render(input.value));
  });
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function activate(tab, focus) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      byId(item.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab, false));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index + tabs.length - 1) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) { event.preventDefault(); activate(next, true); }
    });
  });
  render(document.querySelector('input[name="identity"]:checked').value);
})();
