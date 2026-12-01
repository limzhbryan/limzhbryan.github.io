// ==UserScript==
// @name         Pages CMS: Cmd/Ctrl+S to Save
// @namespace    https://limzhbryan.github.io/
// @version      1.0
// @description  Brings back the Cmd+S (Mac) / Ctrl+S (Windows) save shortcut in the Pages CMS editor and stops the browser's "Save page as" box.
// @match        https://app.pagescms.org/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  function findSaveButton() {
    const buttons = Array.from(document.querySelectorAll('button'));
    return buttons.find(function (b) {
      const text = (b.textContent || '').trim();
      return (text === 'Save' || text === 'Create') && b.offsetParent !== null;
    });
  }

  function flash(message) {
    const tip = document.createElement('div');
    tip.textContent = message;
    tip.style.cssText =
      'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:99999;' +
      'background:#222;color:#fff;padding:8px 14px;border-radius:6px;font:14px system-ui,sans-serif;' +
      'opacity:0.92;pointer-events:none';
    document.body.appendChild(tip);
    setTimeout(function () { tip.remove(); }, 1800);
  }

  window.addEventListener('keydown', function (event) {
    if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
    if ((event.key || '').toLowerCase() !== 's') return;

    // Always stop the browser's "Save page as" box on Pages CMS.
    event.preventDefault();
    event.stopPropagation();

    // Let any field being typed in finish updating before saving.
    const active = document.activeElement;
    if (active && typeof active.blur === 'function' && active.tagName !== 'BODY') {
      active.dispatchEvent(new Event('change', { bubbles: true }));
    }

    setTimeout(function () {
      const save = findSaveButton();
      if (!save) return;
      if (save.disabled) {
        flash('Nothing to save yet');
        return;
      }
      save.click();
    }, 50);
  }, true);
})();
