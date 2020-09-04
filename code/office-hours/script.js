(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

var _ajax = _interopRequireDefault(require("../../shared/utils/ajax"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

(function () {
  var OfficeHours = {
    init: function init() {
      this.container = document.querySelector('.image__wrapper.parallax');
      if (!this.container) return;
      this.switchMasthead();
      this.parallax();
      this.arrangeHeader(); // this.srcset = this.getImgSrcset()
      // this.amendReadingHeader()
    },
    switchMasthead: function switchMasthead() {
      document.body.classList.remove('masthead-state-1');
      document.body.classList.add('masthead-state-2');
      document.querySelector('.masthead').style.visibility = 'visible';
    },
    parallax: function parallax() {
      var min = location.host.split('.')[1] === 'org' ? '.min' : '';
      var path = "/wp-content/themes/orbis/static-assets/js/vendor/parallax".concat(min, ".js");
      var script = document.createElement('script');
      script.src = path;
      script.onload = this.addParallaxLayers.bind(this);
      document.body.insertAdjacentElement('beforeend', script);
    },
    addParallaxLayers: function addParallaxLayers() {
      // add layers
      var layersCount = 3;

      for (var i = 1; i <= layersCount; i++) {
        var img = document.createElement('img');
        var path = '/wp-content/projects/code/office-hours/assets';
        img.src = "".concat(path, "/office_hours_desktop_").concat(i, ".png");
        img.srcset = "".concat(path, "/office_hours_desktop_").concat(i, ".png 2800w, ").concat(path, "/office_hours_mobile_").concat(i, ".png 1200w");
        img.sizes = '100vw';
        img.dataset.depth = i === 1 ? 0.1 : i * 0.2;
        this.container.insertAdjacentElement('beforeend', img);
      } // update lazy load classes


      var wrapper = this.container.closest('.unloaded');

      if (wrapper) {
        wrapper.classList.add('loaded');
        wrapper.classList.remove('unloaded');
        wrapper.classList.remove('preload');
      } // remove fallback image


      var pic = this.container.querySelector('picture') || this.container.querySelector('img');
      if (pic) this.container.removeChild(pic); // init parallax

      this.parallax = new Parallax(this.container);
    },
    arrangeHeader: function arrangeHeader() {
      var headshot = document.querySelector('.post-content .image--float:first-child');
      var info = headshot.nextElementSibling;
      var header = document.querySelector('.post-header__text');
      var headerContents = header.innerHTML;
      header.innerHTML = '';
      header.innerHTML = "<div class=\"office-hours__header\">".concat(headerContents, "</div>");
      var div = document.createElement('div');
      div.className = 'office-hours__expert';
      div.insertAdjacentElement('afterbegin', headshot);
      div.insertAdjacentElement('beforeend', info);
      header.insertAdjacentElement('beforeend', div);
      var img = headshot.querySelector('img');
      if (img) img.setAttribute('sizes', '(min-width: 992px) 200px, (min-width: 768px) 150px, 110px');
    },
    amendReadingHeader: function amendReadingHeader() {
      var readingHeader = document.querySelector('div.reading-header h2') || false;

      if (readingHeader) {
        var headerImg = document.querySelector('figure.post-header__image img') || false;

        if (headerImg) {
          var imgUrl = '';
          var interval = window.setInterval(function () {
            try {
              imgUrl = window.schema.NewsArticle.image.url;
              clearInterval(interval);
              OfficeHours.addImage(readingHeader, imgUrl);
            } catch (e) {}
          }, 300);
        }
      }
    },
    addImage: function addImage(el, imgUrl) {
      var div = document.createElement('div');
      div.id = 'office-hours-image';
      div.className = 'office-hours-image';
      div.innerHTML = "<img src=\"".concat(imgUrl, "\" srcset=\"").concat(this.srcset, "\" sizes=\"(min-width: 992px) 120px, 0px\"/>");
      el.parentNode.insertBefore(div, el);
    }
  };
  OfficeHours.init();
})();

},{"../../shared/utils/ajax":2}],2:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function ajax(url, success, failure) {
  var method = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'GET';
  var async = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : true;

  if (!success) {
    success = function success() {
      return;
    };
  }

  if (!failure) {
    failure = function failure() {
      console.log('request to ' + url + ' failed');
    };
  }

  var xhr = new XMLHttpRequest();

  xhr.onreadystatechange = function () {
    if (xhr.readyState === XMLHttpRequest.DONE) {
      if (xhr.status === 200) {
        success(xhr.response);
      } else {
        failure();
      }
    }
  };

  xhr.open(method, url, async);
  xhr.send();
}

var _default = ajax;
exports.default = _default;

},{}]},{},[1]);
