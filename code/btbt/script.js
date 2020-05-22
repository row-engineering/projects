(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

(function () {
  var BTBT = {
    init: function init() {
      this.img = this.getImg();
      if (!this.img) return;
      this.srcset = this.getImgSrcset();
      this.amendImage();
      this.amendByline();
      this.amendReadingHeader();
    },
    getImg: function getImg() {
      var img = document.querySelector('.post-header__image img') || false;
      return img;
    },
    getImgSrcset: function getImgSrcset() {
      var loaded = !!this.img.srcset;
      var srcset = loaded ? this.img.srcset : this.img.dataset.srcset;
      var imgUrl = srcset.match(/([\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}.(jpg|jpeg|png)\s[\d]+w/);
      var newSrcset = srcset;

      if (imgUrl) {
        var path = imgUrl[1];
        var ext = imgUrl[2];
        newSrcset = "\n\t\t\t\t\t".concat(path, "-1200x1200.").concat(ext, " 1200w,\n\t\t\t\t\t").concat(path, "-900x900.").concat(ext, " 900w,\n\t\t\t\t\t").concat(path, "-640x640.").concat(ext, " 640w,\n\t\t\t\t\t").concat(path, "-320x320.").concat(ext, " 320w,\n\t\t\t\t\t").concat(path, "-160x160.").concat(ext, " 160w\n\t\t\t\t");
      }

      return newSrcset;
    },
    amendImage: function amendImage() {
      var imgContainer = document.querySelector('.post-header__image');
      var loaded = !!this.img.srcset;

      if (loaded) {
        this.img.srcset = this.srcset;
      } else {
        this.img.dataset.srcset = this.srcset;
      }

      this.img.sizes = '(max-width: 480px) 100vw, 450px';
      imgContainer.style.display = 'block';
    },
    amendByline: function amendByline() {
      var el = document.querySelector('div.post-subheader__byline') || false;

      if (el) {
        el.innerHTML = el.innerHTML.replace('By ', 'As told to ');
      }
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
              BTBT.addImage(readingHeader, imgUrl);
            } catch (e) {}
          }, 300);
        }
      }
    },
    addImage: function addImage(el, imgUrl) {
      var div = document.createElement('div');
      div.id = 'btbt-image';
      div.className = 'btbt-image';
      div.innerHTML = "<img src=\"".concat(imgUrl, "\" srcset=\"").concat(this.srcset, "\" sizes=\"(min-width: 992px) 120px, 0px\"/>");
      el.parentNode.insertBefore(div, el);
    }
  };
  BTBT.init();
})();

},{}]},{},[1]);
