(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

(function () {
  var OfficeHours = {
    init: function init() {
      this.container = document.querySelector('.image__wrapper.parallax');
      if (!this.container) return;
      this.switchMasthead();
      this.parallax();
      this.arrangeHeader();
      this.amendReadingHeader();
    },
    switchMasthead: function switchMasthead() {
      document.body.classList.remove('masthead-state-1');
      document.body.classList.add('masthead-state-2');
      document.querySelector('.masthead').style.visibility = 'visible';
    },
    parallax: function parallax() {
      // if the connection is slow, skip parallax to keep the page lightweight
      var connection = navigator.connection || false;
      var slowNetwork = connection && (connection.effectiveType.indexOf('3g') > -1 || connection.effectiveType.indexOf('2g') > -1); // if the user has selected that they prefer reduced motion, skip parallax

      var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (slowNetwork || reducedMotion) {
        this.handleFallbackImg();
        return;
      }

      var min = location.host.split('.')[1] === 'org' ? '.min' : '';
      var path = "/wp-content/themes/orbis/static-assets/js/vendor/parallax".concat(min, ".js");
      var script = document.createElement('script');
      script.src = path;
      script.onload = this.addParallaxLayers.bind(this);
      document.body.insertAdjacentElement('beforeend', script);
    },
    addParallaxLayers: function addParallaxLayers() {
      // add layers
      var layersCount = 6;
      var layerMvmts = [.05, .35, .2, .45, 1, .05];

      for (var i = 1; i <= layersCount; i++) {
        var img = document.createElement('img');
        var path = '/wp-content/projects/code/office-hours/assets';
        var ext = i === 1 ? 'jpg' : 'png';
        img.src = "".concat(path, "/office_hours_desktop-").concat(i, ".").concat(ext);
        img.srcset = "".concat(path, "/office_hours_desktop-").concat(i, ".").concat(ext, " 2800w, ").concat(path, "/office_hours_mobile-").concat(i, ".").concat(ext, " 1200w");
        img.sizes = '100vw';
        img.dataset.depth = layerMvmts[i - 1];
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

      this.parallax = new Parallax(this.container, {
        scalarX: 5,
        scalarY: 3,
        frictionX: .05,
        frictionY: .03
      });
    },
    arrangeHeader: function arrangeHeader() {
      // fetch elements
      var headshot = document.querySelector('.post-content .image--float:first-child');
      var info = headshot.nextElementSibling;
      var header = document.querySelector('.post-header__text'); // wrap rubric, title & dek in container div

      var headerContents = header.innerHTML;
      header.innerHTML = '';
      header.innerHTML = "<div class=\"office-hours__header\">".concat(headerContents, "</div>"); // move expert headshot & info into the header

      var div = document.createElement('div');
      div.className = 'office-hours__expert';
      div.insertAdjacentElement('afterbegin', headshot);
      div.insertAdjacentElement('beforeend', info);
      header.insertAdjacentElement('beforeend', div); // update the headshot sizes attribute

      var img = headshot.querySelector('img');
      if (img) img.setAttribute('sizes', '(min-width: 992px) 200px, (min-width: 768px) 150px, 110px');
    },
    amendReadingHeader: function amendReadingHeader() {
      var readingHeader = document.querySelector('div.reading-header h2') || false;

      if (readingHeader) {
        var headshot = document.querySelector('.office-hours__expert img') || false;

        if (headshot) {
          var src = headshot.src || headshot.dataset.src;
          var srcset = headshot.srcset || headshot.dataset.srcset;
          var div = document.createElement('div');
          div.className = 'reading-header__image';
          div.innerHTML = "<img src=\"".concat(src, "\" srcset=\"").concat(srcset, "\" sizes=\"(min-width: 992px) 120px, 0px\"/>");
          readingHeader.parentNode.insertBefore(div, readingHeader);
        }
      }
    },
    handleFallbackImg: function handleFallbackImg() {
      var path = '/wp-content/projects/code/office-hours/assets';
      this.container.innerHTML = "\n\t\t\t\t<img src=\"".concat(path, "/office_hours_mobile.jpg\"\n\t\t\t\t\t\t srcset=\"").concat(path, "/office_hours_desktop.jpg 2800w, ").concat(path, "/office_hours_mobile.jpg 800w\"\n\t\t\t\t\t\t sizes=\"100vw\"\n\t\t\t\t/>\n\t\t\t");
      var wrapper = document.querySelector('.post-header__image');

      if (wrapper.classList.contains('unloaded')) {
        wrapper.classList.remove('unloaded');
        wrapper.classList.remove('preload');
        wrapper.classList.add('loaded');
      }

      var headerText = document.querySelector('.post-header__text');
      headerText.classList.add('no-parallax');
      wrapper.classList.add('no-parallax');
    }
  };
  OfficeHours.init();
})();

},{}]},{},[1]);
