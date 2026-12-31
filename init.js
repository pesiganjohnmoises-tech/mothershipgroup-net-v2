(function () {
  'use strict';

  try {
    document.documentElement.classList.add('js');
  } catch (error) {
    /* no-op: content stays visible without the js flag */
  }
})();
