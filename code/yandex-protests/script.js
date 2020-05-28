(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

(function () {
  var MarkMadness = {
    init: function init() {
      this.imageContainer = document.querySelector('.post-header__image .image__wrapper');

      if (this.imageContainer) {
        this.markers = document.getElementsByClassName('satnav-marker');
        this.disableParallax();
        this.setParams();
        setTimeout(function () {
          return MarkMadness.placeMarkers();
        }, 300);
      }
    },
    setParams: function setParams() {
      this.hasHover = 'onmouseover' in window;
      this.numMarkers = 0;
      this.rangeTop = [];
      this.rangeLeft = [];

      if (window.innerWidth < 768) {
        this.numMarkers = 200;
        this.rangeTop = [35, 90];
        this.rangeLeft = [10, 90];
      } else if (window.innerWidth < 992) {
        this.numMarkers = 250;
        this.rangeTop = [35, 90];
        this.rangeLeft = [30, 65];
      } else {
        this.numMarkers = 350;
        this.rangeTop = [40, 90];
        this.rangeLeft = [35, 65];
      }
    },
    disableParallax: function disableParallax() {
      this.imageContainer.querySelector('img').dataset.depth = '0';
    },
    placeMarkers: function placeMarkers() {
      var _this = this;

      for (var i = 0, l = this.numMarkers; i < l; i++) {
        setTimeout(function () {
          var iconCont = document.createElement('span');
          iconCont.className = 'satnav-marker';
          iconCont.style = ["top: ".concat(_this.randomNumber(_this.rangeTop[0], _this.rangeTop[1]), "%;"), "left: ".concat(_this.randomNumber(_this.rangeLeft[0], _this.rangeLeft[1]), "%;")].join('');
          iconCont.innerHTML = _this.icon; // if (this.comments[i]) {
          // 	iconCont.className += ' comment'
          // 	iconCont.innerHTML += `<span>${this.comments[i]}</span>`
          // }

          MarkMadness.imageContainer.appendChild(iconCont);

          if (_this.hasHover) {
            iconCont.addEventListener('mouseover', function (e) {
              return _this.sidestep(e.currentTarget);
            });
          } // if (i === l / 2) {
          // 	requestAnimationFrame(this.bustle)
          // }

        }, this.randomNumber(6 * i, 30 * i));
      }
    },
    sidestep: function sidestep(iconCont) {
      if (iconCont.classList.contains('shake')) {}

      var top = parseInt(iconCont.style.top, 10);
      var left = parseInt(iconCont.style.left, 10); // top = this.randomNumber( (top - 2), (top + 2) ) + '%';
      // left = this.randomNumber( (left - 2), (left + 2) ) + '%';

      top = this.randomNumber(-20, 120) + '%';
      left = this.randomNumber(-20, 120) + '%';
      iconCont.style.top = top;
      iconCont.style.left = left;
      iconCont.classList.add('shake');
      setTimeout(function () {
        return iconCont.classList.remove('shake');
      }, 1000);
    },
    // bustle() {
    // 	const num = MarkMadness.randomNumber(1, MarkMadness.markers.length)
    // 	const marker = MarkMadness.imageContainer.querySelector(`.satnav-marker:nth-of-type(${num})`)
    // 	marker.classList.add('shake')
    // 	setTimeout(() => marker.classList.remove('shake'), 500)
    // 	requestAnimationFrame(MarkMadness.bustle)
    // },
    randomNumber: function randomNumber(min, max) {
      return Math.floor(Math.random() * (max - min) + min);
    },
    icon: '<svg xmlns="http://www.w3.org/2000/svg" class="comment-icon" width="44" height="51" viewBox="0 0 44 51" fill="#666" style="z-index:1"><path d="M22.356 39.67a.348.348 0 0 1-.347.33.352.352 0 0 1-.365-.33c-.112-2.235-1.385-3.638-3.818-4.21C11.018 33.62 6 27.396 6 20c0-8.837 7.163-16 16-16s16 7.163 16 16c0 7.396-5.018 13.62-11.835 15.453-2.424.58-3.697 1.982-3.809 4.217z"/><g fill="#fff" transform="translate(13,30) scale(0.00138,-0.0015)"><path d="m6485,13154c-1057,-55 -2034,-292 -2939,-715c-756,-353 -1397,-805 -1966,-1385c-452,-461 -783,-927 -1055,-1488c-454,-935 -608,-1930 -454,-2946c124,-820 468,-1625 992,-2326c361,-484 789,-908 1301,-1288l78,-58l-5,-307c-6,-322 -16,-432 -63,-654c-143,-676 -498,-1153 -1074,-1442c-180,-90 -230,-151 -230,-281c0,-79 26,-139 82,-190c70,-63 94,-69 263,-67c997,14 2037,484 2953,1334c177,164 222,201 314,255c158,93 388,152 549,140c42,-3 154,-19 250,-35c667,-114 1306,-145 1979,-95c2912,214 5355,1993 6044,4399c240,839 255,1709 45,2563c-86,351 -209,684 -384,1037c-207,418 -423,748 -741,1130c-147,177 -555,583 -743,739c-1155,961 -2562,1521 -4176,1661c-170,15 -852,28 -1020,19zm-2520,-4764c178,-48 362,-157 490,-291c397,-416 390,-1063 -16,-1471c-133,-134 -311,-233 -499,-281c-103,-26 -358,-31 -450,-9c-164,40 -302,102 -415,187c-246,184 -396,449 -424,746c-50,535 301,1014 829,1130c118,26 368,20 485,-11zm3082,15c164,-31 308,-95 440,-194c402,-303 533,-844 313,-1296c-137,-285 -377,-479 -698,-567c-113,-31 -382,-31 -495,0c-240,66 -429,186 -573,365c-76,95 -163,265 -193,377c-96,359 -3,734 249,1003c147,158 348,268 566,311c95,19 294,19 391,1zm3163,-1c428,-81 761,-419 840,-853c17,-97 13,-292 -9,-397c-39,-187 -130,-361 -261,-498c-94,-99 -167,-155 -274,-212c-283,-151 -618,-164 -912,-36c-302,130 -514,383 -607,722c-16,62 -20,104 -20,240c0,146 3,176 26,262c62,232 199,437 387,580c119,91 332,181 475,201c78,11 279,6 355,-9z"/></g></svg>',
    comments: {
      30: 'Верните попкорн и чавкающих зрителей!',
      // Bring back the popcorn and the (snacking crowds?)!
      43: 'Не ставьте уведомления рядом со мной, сохраняйте дистанцию',
      // Don't put your comments next to mine, keep your distance
      67: 'Всех покемонов поймали?',
      // Did you catch all the Pokemons?
      79: 'Хочу гулять',
      // I want to take a walk
      94: 'Гражгане, разойдитесь по домам. Не нарушайте режим самоизоляции!',
      // Citizens, go home. Don't break the social distancing rules!
      112: 'Скайрим для нордов!!!',
      // Skyrim belongs to the Nords!!!
      140: 'Нет денег заплатить кредиты! Что нам делать?',
      // There's no money to pay off loans! What are we supposed to do?
      154: 'Отменяйте тогда налоги, кредиты и тп',
      // OK, so cancel taxes, loans, etc
      173: 'Режим ЧС или хватит ограничивать людей' // Declare a state of emergency or stop restricting people

    }
  };
  MarkMadness.init();
})();

},{}]},{},[1]);
