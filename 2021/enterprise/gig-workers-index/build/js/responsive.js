"use strict";

(function () {
  window.ResponsiveIframes = {
    init: function init() {
      var _this = this;

      this.iframes = document.querySelectorAll('iframe');
      window.addEventListener('message', function (e) {
        if (e.origin === location.origin) _this.resizeIframe(e.source, e.data);
      });
    },
    resizeIframe: function resizeIframe(sourceFrame, frameHeight) {
      this.iframes.forEach(function (iframe) {
        if (iframe.contentWindow === sourceFrame) {
          if (typeof frameHeight === 'number') {
            iframe.height = "".concat(frameHeight, "px");
          }
        }
      });
    }
  };
  ResponsiveIframes.init();
})();