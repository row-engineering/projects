(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

(function () {
  var Lingo = {
    init: function init() {
      // custom header
      this.header = document.querySelector('.post-header');
      this.headerImg = document.createElement('div');
      this.headerImg.className = 'post-header__image';
      this.header.insertAdjacentElement('beforeend', this.headerImg); // other customizations

      this.moveFeaturedImage();
      this.switchMasthead();
      this.moveMeta(); // init intersection listeners for desktop scroll

      var isDesktop = window.matchMedia('(min-width: 992px)').matches;
      if (isDesktop) this.initStickyImage();
      this.addResizeListener(); // init lazy-loading

      LazyLoad.observe();
    },
    moveFeaturedImage: function moveFeaturedImage() {
      var img = document.querySelector('.post-content > .image--inline:first-child');
      img.dataset.idx = 0;
      this.headerImg.insertAdjacentElement('afterbegin', img);
    },
    switchMasthead: function switchMasthead() {
      document.body.classList.remove('masthead-state-1');
      document.body.classList.add('masthead-state-2');
      document.querySelector('.masthead').style.visibility = 'visible';
    },
    moveMeta: function moveMeta() {
      var meta = document.querySelector('.post-subheader');
      var introEnd = document.querySelector('.chapter_break');
      introEnd.insertAdjacentElement('beforebegin', meta);
    },
    initStickyImage: function initStickyImage() {
      this.groupEntries();
      this.copyImagesToHeader();
      this.addObserver();
    },
    groupEntries: function groupEntries() {
      var dividers = document.querySelectorAll('.chapter_break');
      dividers.forEach(function (d) {
        return d.innerHTML = '';
      }); // remove hidden SVG diacritics

      var content = document.querySelector('.post-content');
      var entries = content.innerHTML.split('<span class="chapter_break"></span>');
      var count = 1;
      entries.forEach(function (e, i) {
        if (i === 0) {
          // lingo intro
          entries[i] = "<div class=\"lingo-intro lingo-entry\" data-idx=\"0\">".concat(e, "</div>");
        } else if (e.indexOf('</h2>') >= 0) {
          // lingo entry
          entries[i] = "<div class=\"lingo-entry\" data-idx=\"".concat(count, "\">").concat(e, "</div>");
          count++;
        }
      });
      content.innerHTML = entries.join('<span class="chapter_break"></span>');
      this.entries = document.querySelectorAll('.lingo-entry');
    },
    copyImagesToHeader: function copyImagesToHeader() {
      var _this = this;

      this.entries.forEach(function (e) {
        var figure = e.querySelector('.image--inline');

        if (figure) {
          var idx = figure.parentElement.dataset.idx;
          figure.dataset.idx = idx;
          _this.headerImg.innerHTML += figure.outerHTML;
        }
      });
    },
    addObserver: function addObserver() {
      var _this2 = this;

      var rootMargin = '-40% 0px -55%';
      this.observer = this.observer || new IntersectionObserver(this.onEntry, {
        rootMargin: rootMargin
      });
      this.entries.forEach(function (e) {
        return _this2.observer.observe(e);
      });
    },
    onEntry: function onEntry(entries) {
      entries.forEach(function (entry) {
        if (entry.intersectionRatio > 0) {
          Lingo.updateActiveEntry(entry.target);
        }
      });
    },
    updateActiveEntry: function updateActiveEntry(entry) {
      var idx = entry.dataset.idx; // update active image

      var entryImg = this.headerImg.querySelector("figure[data-idx=\"".concat(idx, "\"]"));

      if (entryImg) {
        var activeImg = this.headerImg.querySelector('figure.lingo-active') || false;
        if (activeImg) activeImg.classList.remove('lingo-active');
        entryImg.classList.add('lingo-active');
      } // update active entry


      var activeEntry = document.querySelector('.lingo-entry.lingo-active') || false;
      if (activeEntry) activeEntry.classList.remove('lingo-active');
      entry.classList.add('lingo-active');
    },
    addResizeListener: function addResizeListener() {
      var _this3 = this;

      window.addEventListener('resize', function () {
        var isDesktop = window.matchMedia('(min-width: 992px)').matches;

        if (isDesktop) {
          _this3.entries ? _this3.addObserver() : _this3.initStickyImage();
        } else {
          if (_this3.entries) {
            _this3.entries.forEach(function (e) {
              return _this3.observer.unobserve(e);
            });
          }
        }
      });
    }
  };
  Lingo.init();
})();

},{}]},{},[1]);
