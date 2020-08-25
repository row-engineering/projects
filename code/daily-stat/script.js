(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

var _ajax = _interopRequireDefault(require("../../shared/utils/ajax"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

(function () {
  var SOTD = {
    loadData: function loadData(container) {
      this.getUrlVars();
      this.container = document.getElementById(container);
      var statData = '/wp-content/projects/data/stat-of-the-day/latest.js';
      (0, _ajax.default)(statData, this.parse.bind(this));
    },
    parse: function parse(data) {
      this.stats = false;

      try {
        this.stats = this.tidyStats(JSON.parse(data));
      } catch (e) {
        console.log('failed to parse Stat of the Day data');
      }

      if (this.stats) {
        this.init();
      }
    },
    tidyStats: function tidyStats(stats) {
      var s = [];
      var slug = this.params['sotd'] || false;

      for (var key in stats) {
        var stat = stats[key];

        if (stat.statistic !== '' && stat.description !== '' && stat.explanation !== '') {
          if (slug === stat.slug) {
            s.unshift(stat);
          } else {
            s.push(stat);
          }
        }
      }

      return s;
    },
    init: function init() {
      this.output();
      this.addListeners();
      this.checkForQuizAnswer();
      this.idx = 0;
      this.total = this.stats.length;
      this.statCaro = document.querySelector('.sotd-stats');
      this.statDeets = document.querySelector('.sotd-details');
      this.statNav = document.querySelector('.sotd-nav__list');
    },
    output: function output() {
      // TO DO: accessibility
      var statsList = '';
      var deetsList = '';
      var statNav = '';
      this.stats.forEach(function (stat, idx) {
        var source = stat['source-link'] ? "(<a href=\"".concat(stat['source-link'], "\" target=\"_blank\">source</a>)") : '';
        var statFont = stat.statistic.length < 5 ? 'lg' : stat.statistic.length < 10 ? 'md' : 'sm';
        statsList += "<li class=\"sotd-stats__item sotd-stats__item--".concat(statFont, "\"><a href=\"").concat(stat.path, "\">").concat(stat.statistic, "</a></li>");
        deetsList += "\n          <li class=\"sotd-details__item ".concat(idx === 0 ? 'sotd-details__item--active' : '', "\" data-idx=\"").concat(idx, "\">\n\t\t\t<div class=\"sotd-details__item__desc\">\n\t\t\t  <a href=\"").concat(stat.path, "\">").concat(stat.description, "</a>\n\t\t\t</div>\n            <div class=\"sotd-details__item__expl\">").concat(stat.explanation, " ").concat(source, "</div>\n          </li>\n        ");
        statNav += "<button class=\"sotd-nav__list__item ".concat(idx === 0 ? 'sotd-nav__list__item--active' : '', "\" data-idx=\"").concat(idx, "\" arial-label=\"navigate to stat ").concat(idx, "\"></button>");
      });
      var nav = '';

      if (this.stats.length > 1) {
        nav = "\n          <div class=\"sotd-nav\">\n            <button class=\"sotd-nav__btn sotd-nav__btn--prev\"><</button>\n            <ul class=\"sotd-nav__list\">".concat(statNav, "</ul>\n            <button class=\"sotd-nav__btn sotd-nav__btn--next\">></button>\n          </div>\n        ");
      }

      this.container.innerHTML += "\n\t\t<section class=\"sotd\">\n\t\t  <div id=\"sotd-quiz\"></div>\n          <header class=\"sotd-header\"><a href=\"/2020/stat-of-the-day/\">Stat of the day</a></header>\n          <div class=\"sotd-content\">\n            <div class=\"sotd-stats__wrapper\">\n              <ul class=\"sotd-stats\">".concat(statsList, "</ul>\n            </div>\n\t\t\t<ul class=\"sotd-details\">").concat(deetsList, "</ul>\n          </div>\n          ").concat(nav, "\n\t\t  <span class='sotd-link'><a href=\"/2020/stat-of-the-day/\">Explore more Stats ></a></span>\n        </section>\n      ");
    },
    addListeners: function addListeners() {
      var _this = this;

      this.container.querySelector('.sotd-nav__btn--prev').addEventListener('click', function () {
        return _this.navigate('prev');
      });
      this.container.querySelector('.sotd-nav__btn--next').addEventListener('click', function () {
        return _this.navigate('next');
      });
      var sotdNavIcons = this.container.querySelectorAll('.sotd-nav__list__item');

      for (var i = 0, l = sotdNavIcons.length; i < l; i++) {
        var btn = sotdNavIcons[i];
        btn.addEventListener('click', function (e) {
          return _this.clickThrough(e);
        });
      }
    },
    navigate: function navigate(dir) {
      if (dir === 'prev') {
        this.idx = (this.idx === 0 ? this.total : this.idx) - 1;
      } else {
        this.idx = this.idx < this.total - 1 ? this.idx + 1 : 0;
      }

      this.update();
    },
    clickThrough: function clickThrough(e) {
      this.idx = e.currentTarget.dataset.idx;
      this.update();
    },
    update: function update() {
      this.statCaro.style.transform = "translateX(".concat(this.idx * -100, "%)");
      this.statDeets.querySelector('.sotd-details__item--active').classList.remove('sotd-details__item--active');
      this.statDeets.querySelector(".sotd-details__item[data-idx=\"".concat(this.idx, "\"]")).classList.add('sotd-details__item--active');
      this.statNav.querySelector('.sotd-nav__list__item--active').classList.remove('sotd-nav__list__item--active');
      this.statNav.querySelector(".sotd-nav__list__item[data-idx=\"".concat(this.idx, "\"]")).classList.add('sotd-nav__list__item--active');
    },
    checkForQuizAnswer: function checkForQuizAnswer() {
      var answer = this.params['sotd-quiz'] || false;

      if (answer) {
        this.outputResults(answer);
      }
    },
    outputResults: function outputResults(answer) {
      var html = '';
      var correct = ['Well done! You’re a regular quizmaster.', 'That\'s right! Check out all these other amazing stats.', 'Nice one. Or as they say in Japan, よくがんばったね！'];
      var incorrect = ['Almost. Check out the right answer below.', 'So close! You’ll get it next time.', '&#x1F629 Sorry! Try again next week.'];

      if (answer === 'c') {
        html = '<h3>&#x1F3C6 ' + correct[Math.floor(Math.random() * correct.length)] + '</h3>';
      } else {
        html = '<h3>' + incorrect[Math.floor(Math.random() * incorrect.length)] + '</h3>';
      }

      document.getElementById('sotd-quiz').innerHTML = html;
      setTimeout(function () {
        document.getElementById('sotd-quiz').scrollIntoView();
      }, 498);
    },
    getUrlVars: function getUrlVars() {
      var vars = {};
      var p = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, k, v) {
        vars[k] = v.split('#')[0];
      });
      this.params = vars;
    }
  };
  SOTD.loadData('freeform-sotd');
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
