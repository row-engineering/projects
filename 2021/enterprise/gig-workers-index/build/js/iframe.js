"use strict";

(function () {
  window.iframeInterface = {
    init: function init() {
      var _this = this;

      this.iframes = document.querySelectorAll('iframe');
      window.addEventListener('message', function (e) {
        if (e.origin === location.origin) _this.receiveMessage(e.source, e.data);
      });
    },
    receiveMessage: function receiveMessage(sourceFrame, message) {
      message = JSON.parse(message);

      switch (message.type) {
        case 'height':
          this.resizeIframe(sourceFrame, message.content);
          break;

        case 'text':
          this.updateText(message.selector, message.content);
          break;
      }
    },
    resizeIframe: function resizeIframe(sourceFrame, frameHeight) {
      this.iframes.forEach(function (iframe) {
        if (iframe.contentWindow === sourceFrame) {
          iframe.height = "".concat(frameHeight, "px");
        }
      });
    },
    updateText: function updateText(selector, content) {
      var el = document.querySelector(selector);

      if (el) {
        el.innerText = content;
      }
    }
  };
  iframeInterface.init();
})();