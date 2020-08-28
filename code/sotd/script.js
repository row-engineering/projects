(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

var _elastistack = _interopRequireDefault(require("../../vendor/elastistack/elastistack.row"));

var _template = _interopRequireDefault(require("./template"));

var _social = _interopRequireDefault(require("../../shared/social"));

require("../../shared/utils/template");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

(function () {
  var SOTD = {
    init: function init() {
      this.callWhenReady('LazyLoad');
      this.container = document.getElementById('blue-sky');
      if (!this.container || !window._items) return;
      document.documentElement.scrollTop = 0;
      this.adjustMasthead();
      this.adjustRecirc();
      this.socialBtns = _social.default;
      this.palettes = this.shuffle(['palette-10', 'palette-20', 'palette-30', 'palette-40', 'palette-50', 'palette-60', 'palette-70']);
      this.currentIdx = 0;
      this.loadScripts();
      this.setStats();
      this.updateStatVars();
      this.insertHTML();
      this.saveSelectors();
      this.addEventListeners();
    },
    adjustMasthead: function adjustMasthead() {
      document.body.classList.remove('masthead-state-1');
      document.body.classList.add('masthead-state-2');
      document.querySelector('.masthead').style.visibility = 'visible';
    },
    adjustRecirc: function adjustRecirc() {
      var recirc = document.querySelector('.post-recirc__blocks.block--grid');

      if (recirc) {
        recirc.classList.add('mobile-view');
        var header = document.querySelector('.post-recirc__header');
        if (header) header.innerHTML = 'Recent stories';
      }
    },
    loadScripts: function loadScripts() {
      ['draggabilly/draggabilly.pkgd.min.js', 'modernizr/modernizr.custom.js'].forEach(function (s) {
        var script = document.createElement('script');
        script.src = "/wp-content/projects/vendor/".concat(s);

        script.onerror = function () {
          return console.log('A required script failed to load');
        };

        script.onload = function () {
          return SOTD.initStack();
        };

        document.body.insertAdjacentElement('beforeend', script);
      });
    },
    initStack: function initStack() {
      if (typeof Draggabilly !== 'undefined' && typeof Modernizr !== 'undefined') {
        var opts = {
          stackSize: 2,
          itemsClassName: 'sotd-cards__card',
          onUpdateStack: this.updateStat.bind(this)
        };
        this.elastiStack = new _elastistack.default(document.getElementById('elasticstack'), opts);
      }
    },
    setStats: function setStats() {
      var path = location.pathname.replace(/^\/|\/$/g, ''); // trim leading & trailing slash

      var pathParts = path.split('/'); // ['2020', 'stat-of-the-day', 'bitcoin-argentina-high']

      var theSlug = pathParts[pathParts.length - 1];
      this.isLanding = theSlug === 'stat-of-the-day';
      var stats = Object.keys(window._items).map(function (key) {
        return window._items[key];
      });

      if (!this.isLanding) {
        var currentStat = window._items[theSlug];

        if (currentStat) {
          stats = [currentStat];
          delete window._items[theSlug];
          var restOfStats = Object.keys(window._items).map(function (key) {
            return window._items[key];
          });
          stats = stats.concat(this.shuffle(restOfStats));
        }
      }

      stats = this.tidyStats(stats);
      this.stats = stats;
    },
    updateStatVars: function updateStatVars() {
      this.currentStat = this.stats[this.currentIdx];
      this.tags = this.getTags();
      this.tag = this.tags ? this.tags[0] : false;
    },
    insertHTML: function insertHTML() {
      var header = this.isLanding ? '<h1>Stat of the day</h1>' : '<h2>Stat of the day</h2>';
      var stackHTML = this.stackHTML();
      var relatedHTML = this.relatedHTML();
      var markup = {
        header: header,
        stackHTML: stackHTML,
        relatedHTML: relatedHTML
      };
      this.container.innerHTML = template(_template.default.main, markup);
      this.callWhenReady('Sharing');
    },
    saveSelectors: function saveSelectors() {
      this.stack = this.container.querySelector('.sotd-cards');
      this.topCard = this.container.getElementsByClassName('top-card');
      this.prevCard = this.container.getElementsByClassName('prev-card');
      this.relatedSection = this.container.querySelector('.sotd-tagged');
      this.tagList = this.relatedSection.querySelector('.sotd-tagged__list');
      this.tagSelect = this.relatedSection.querySelector('.sotd-tagged__header-dropdown');
    },
    addEventListeners: function addEventListeners() {
      var _this = this;

      var nextBtn = this.container.querySelector('.sotd-cards__next');
      nextBtn.addEventListener('click', function () {
        return _this.flingCard();
      });
      var cardTags = this.stack.querySelectorAll('.sotd-cards__card-footer__tags button');
      cardTags.forEach(function (t) {
        return t.addEventListener('click', function (e) {
          location.href = '#related-list';
          _this.tagSelect.value = e.currentTarget.dataset.tag;

          _this.updateDropdown(e.currentTarget.dataset.tag);
        });
      });
      this.tagSelect.addEventListener('change', function (e) {
        return _this.updateDropdown(e.currentTarget.value);
      });
      var explanations = this.container.querySelectorAll('.sotd-cards__card-expl');
      explanations.forEach(function (exp) {
        return exp.addEventListener('click', function (e) {
          return _this.toggleExpl(e.currentTarget);
        });
      });
    },
    updateStat: function updateStat() {
      var _this2 = this;

      this.currentIdx++;
      if (this.currentIdx >= this.stats.length) this.currentIdx = 0;
      this.updateStatVars();
      this.updateURL();
      this.updateRelatedList();
      this.sendPageView();
      this.queueNewCard();
      var newTagOpts = '';

      if (this.tags) {
        this.tags.forEach(function (t) {
          return newTagOpts += "<option value=\"".concat(t, "\" ").concat(t === _this2.tag ? 'selected' : '', ">").concat(t, "</option>");
        });
      }

      this.tagSelect.innerHTML = newTagOpts;
    },
    updateURL: function updateURL() {
      history.pushState({}, 'Stat of the Day', "/2020/stat-of-the-day/".concat(this.currentStat.slug));
    },
    sendPageView: function sendPageView() {
      window.dataLayer.location = window.location.href.split('?')[0];
      window.dataLayer.title = this.currentStat.description;
      document.title = window.dataLayer.title + ' - Rest of World';
      window.ga('set', 'page', window.dataLayer.location);
      window.ga('send', 'pageview', window.dataLayer);
    },
    getTags: function getTags() {
      var tags = this.currentStat.tags.split(',');
      return tags[0].trim().length ? tags : false;
    },
    tidyStats: function tidyStats(stats) {
      return stats.filter(function (stat) {
        return stat.statistic !== '' && stat.description !== '' && stat.explanation !== '';
      });
    },

    /************************************************************ stack ************************************************************/
    stackHTML: function stackHTML() {
      var _this3 = this;

      var first10 = this.stats.slice(0, 10);
      var cardsData = {
        cards: []
      };
      first10.forEach(function (c, i) {
        var palette = _this3.palettes[i % _this3.palettes.length];
        var isFirst = i === 0;
        cardsData.cards.push(_this3.cardData(c, palette, isFirst));
      });
      return template(_template.default.stack, cardsData);
    },
    cardData: function cardData(card, palette, isFirst) {
      var _ref;

      var date = card.date || false;
      var source = this.getSourceHTML(card['source'], card['source-link']);
      var fontSize = card.statistic.length < 7 ? 'lg' : card.statistic.length < 10 ? 'md' : 'sm';
      var hTag = isFirst ? this.isLanding ? 'h2' : 'h1' : 'div';
      var tags = card.tags.trim().length ? card.tags.split(',') : [];
      return _ref = {
        source: source,
        date: date,
        tags: tags,
        fontSize: fontSize,
        palette: palette,
        isFirst: isFirst,
        hTag: hTag,
        slug: card.slug
      }, _defineProperty(_ref, "date", card.date), _defineProperty(_ref, "statistic", card.statistic), _defineProperty(_ref, "description", card.description), _defineProperty(_ref, "explanation", card.explanation), _defineProperty(_ref, "socialBtns", this.updateSocialLinks(card.slug, "".concat(card.statistic, " - ").concat(card.description), card.explanation)), _ref;
    },
    getSourceHTML: function getSourceHTML(source, sourceLink) {
      source = source || 'source';
      return sourceLink ? "<a href=\"".concat(sourceLink, "\" target=\"_blank\" rel=\"noopener noreferrer\">").concat(source, "</a>") : '';
    },
    toggleExpl: function toggleExpl(expl) {
      expl.classList.contains('expanded') ? expl.classList.remove('expanded') : expl.classList.add('expanded');
    },
    updateSocialLinks: function updateSocialLinks(slug, headline, explanation) {
      var link = "".concat(location.origin, "/2020/stat-of-the-day/").concat(slug, "?utm-source=sharing");
      var linkEncoded = encodeURIComponent(link);
      var headEncoded = encodeURIComponent(headline);
      var social = [];
      this.socialBtns.forEach(function (platform) {
        if (platform.medium === 'twitter') {
          platform.link = platform.link.replace('_HEAD_', '');
        }

        if (platform.medium === 'email') {
          var dot = explanation.length > 280 ? '...' : '';
          platform.link = platform.link.split('&subject')[0] + '&subject=' + encodeURIComponent('Stat of the day');
          platform.link = platform.link.replace(/_HEAD_%0D%0A%0D%0A/g, '_HEAD_%0D%0A%0D%0A' + encodeURIComponent(explanation.replace(/^(.{280}[^\s]*).*/, '$1')) + dot + '%0D%0A%0D%0A');
        }

        var href = platform.link;
        href = href.replace(/_LINK_/g, link);
        href = href.replace(/_ENCODEDLINK_/g, linkEncoded);
        href = href.replace(/_HEAD_/g, headEncoded);
        social.push({
          medium: platform.medium,
          link: href
        });
      });
      return social;
    },
    // animate the card away when using the 'NEXT' button
    flingCard: function flingCard() {
      var _this4 = this;

      var transformX = this.randomPosiNegiNumber(50, 100);
      var transformY = this.randomPosiNegiNumber(50, 100);
      var rotate = this.randomNumber(45, 270);
      var activeCard = this.topCard[0];
      activeCard.classList.add('fling');
      activeCard.style.transform = "translate3d(".concat(transformX, "vw, ").concat(transformY, "vw, 0px) rotate(").concat(rotate, "deg)");
      setTimeout(function () {
        _this4.elastiStack.draggie.position.x = 400;

        _this4.elastiStack.disableDragg();

        _this4.elastiStack.updateStackOrder(_this4.elastiStack.draggie);

        _this4.elastiStack.onEndTransFn(_this4.elastiStack.draggie);

        activeCard.classList.remove('fling');
      }, 250); // length of transition
    },
    queueNewCard: function queueNewCard() {
      var _this5 = this;

      var nextIdxUp = this.currentIdx + 9;
      var nextStatUp = nextIdxUp < this.stats.length ? this.stats[nextIdxUp] : this.stats[Math.abs(this.stats.length - nextIdxUp)];
      var palette = this.palettes[this.currentIdx % this.palettes.length];
      var cardData = this.cardData(nextStatUp, palette, false);
      var newCardHTML = template(_template.default.card, cardData);
      setTimeout(function () {
        _this5.prevCard[0].insertAdjacentHTML('afterend', newCardHTML);

        _this5.stack.removeChild(_this5.prevCard[0]);

        var newCard = _this5.stack.querySelector("[data-slug=\"".concat(cardData.slug, "\"]"));

        var explanation = newCard.querySelector('.sotd-cards__card-expl');
        var tags = newCard.querySelector('.sotd-cards__card-expl');
        Sharing.customize(newCard);
        explanation.addEventListener('click', function (e) {
          return _this5.toggleExpl(e.currentTarget);
        });
      }, 300);
    },

    /*********************************************************** related ***********************************************************/
    // render initial markup for related section - called only on first load
    relatedHTML: function relatedHTML() {
      var _this6 = this;

      var relatedStats = this.getRelatedForCard();
      var palettes = this.shuffle(this.palettes);
      var relatedData = {
        selectedTag: this.tag,
        tags: this.tags,
        stats: []
      };
      relatedStats.forEach(function (c, i) {
        return relatedData.stats.push(_this6.relatedStatData(c, palettes[i]));
      });
      return template(_template.default.related, relatedData);
    },
    // refresh the related tags when a card is flipped or a new tag is selected from the dropdown
    updateRelatedList: function updateRelatedList() {
      var _this7 = this;

      var dropdownEvt = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      var relatedHTML = '';

      if (this.tags) {
        if (!dropdownEvt) this.relatedSection.classList.remove('sotd-tagged--empty');
        var relatedStats = dropdownEvt ? this.getRelatedForTag() : this.getRelatedForCard();
        var palettes = this.shuffle(this.palettes);
        relatedStats.forEach(function (c, i) {
          var statData = _this7.relatedStatData(c, palettes[i]);

          relatedHTML += template(_template.default.relatedStat, statData);
        });
      } else {
        this.relatedSection.classList.add('sotd-tagged--empty');
      }

      this.tagList.innerHTML = relatedHTML;
    },
    getRelatedForCard: function getRelatedForCard() {
      if (!this.tags) return [];
      var relatedStats = this.getRelatedForTag(); // if the first listed tag has no related stats, check the other tags

      if (relatedStats[0].empty && this.tags.length > 1) {
        for (var i = 1, l = this.tags.length; i < l; i++) {
          var getRelated = this.getRelatedForTag(this.tags[i]);

          if (!getRelated[0].empty) {
            if (relatedStats[0].empty || getRelated.length > relatedStats.length) {
              this.tag = this.tags[i];
              relatedStats = getRelated;
            }
          }
        }
      }

      return relatedStats;
    },
    getRelatedForTag: function getRelatedForTag() {
      var _this8 = this;

      var tag = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.tag;
      var related = this.stats.filter(function (s) {
        var isRelated = s.tags.split(',').indexOf(tag) > -1;
        var isntTopCard = s.slug !== _this8.currentStat.slug;
        return isRelated && isntTopCard;
      }); // provide fallback 'none found' message if there are no related stats for the tag

      if (related.length) {
        related = this.shuffle(related).slice(0, 5);
      } else {
        related = [{
          statistic: '0',
          description: "<span class=\"no-relation\">Number of other stats tagged '".concat(this.tag, "'<span>(\u2299_\u2299)</span></span>"),
          date: '',
          empty: true
        }];
      }

      return related;
    },
    relatedStatData: function relatedStatData(card, palette) {
      var fontSize = card.statistic.length < 5 ? 'lg' : card.statistic.length < 10 ? 'md' : 'sm';
      return {
        palette: palette,
        fontSize: fontSize,
        date: card.date,
        slug: card.slug,
        statistic: card.statistic,
        description: card.description
      };
    },
    updateDropdown: function updateDropdown(value) {
      this.tag = value;
      this.updateRelatedList(true);
    },

    /********************************************************** utilities **********************************************************/
    shuffle: function shuffle(array) {
      for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * i);
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
      }

      return array;
    },
    randomNumber: function randomNumber(min, max) {
      return Math.random() * (max - min) + min;
    },
    randomPosiNegiNumber: function randomPosiNegiNumber(min, max) {
      // if min = 50 & max = 100, return number between 50 & 100 or -50 & -100
      return this.randomNumber(min, max) * (Math.random() > .5 ? -1 : 1);
    },
    callWhenReady: function callWhenReady(lateToTheParty) {
      var interval = setInterval(function () {
        var success = true;

        try {
          switch (lateToTheParty) {
            case 'LazyLoad':
              LazyLoad.observe();

            case 'Sharing':
              Sharing.customize();
          }
        } catch (e) {
          success = false;
        }

        if (success) {
          clearInterval(interval);
        }
      }, 200);
    }
  };
  SOTD.init();
  window.SOTD = SOTD;
})();

},{"../../shared/social":3,"../../shared/utils/template":4,"../../vendor/elastistack/elastistack.row":5,"./template":2}],2:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
window.Templates = {};
/********************************* MAIN *********************************/

Templates.main = "\n\t<header class=\"sotd-header\"><a href=\"/2020/stat-of-the-day/\"><% this.header %></a></header>\n\t<div class=\"sotd-section sotd-section--stack\">\n\t\t<% this.stackHTML %>\n\t\t<button class=\"sotd-cards__next meta\">Next Stat Plz</button>\n\t</div>\n\t<div class=\"sotd-section sotd-section--related\">\n\t\t<% this.relatedHTML %>\n\t</div>\n";
/********************************* STACK *********************************/

Templates.stack = "\n\t<ul id=\"elasticstack\" class=\"elasticstack sotd-cards\">\n\t\t<%= for (var i = 0, l = this.cards.length; i < l; i++) { %>\n\t\t\t<% template(Templates.card, this.cards[i]) %>\n\t\t<%= } %>\n\t</ul>\n";
Templates.card = "\n\t<%= var cardClass = this.isFirst ? 'top-card' : this.palette; %>\n\t<li class=\"sotd-cards__card <% cardClass %>\" data-slug=\"<% this.slug %>\" tabindex=\"0\">\n\t\t<div class=\"sotd-cards__card-info\">\n\t\t\t<div class=\"sotd-cards__card-stat sotd-stat sotd-cards__card-stat--<% this.fontSize %>\"><% this.statistic %></div>\n\t\t\t<<% this.hTag %> class=\"sotd-cards__card-desc sotd-desc\"><% this.description %></<% this.hTag %>>\n\t\t\t<div class=\"sotd-cards__card-expl\"><% this.explanation %></div> \n\t\t\t<div class=\"sotd-cards__card-meta\">\n\t\t\t\t<span class=\"sotd-date meta\"><% this.date %></span>\n\t\t\t\t<span class=\"sotd-src\"><% this.source %></span>\n\t\t\t</div>\n\t\t</div>\n\t\t<div class=\"sotd-cards__card-footer\">\n\t\t\t<div class=\"sotd-cards__card-footer__social\">\n\t\t\t\t<%= for (var i = 0, l = this.socialBtns.length; i < l; i++) { %>\n\t\t\t\t\t<% template(Templates.socialBtn, this.socialBtns[i]) %>\n\t\t\t\t<%= } %>\n\t\t\t</div>\n\t\t\t<div class=\"sotd-cards__card-footer__tags\">\n\t\t\t\t\t<%= for (var i = 0, l = this.tags.length; (i < l && i < 3); i++) { %>\n\t\t\t\t\t\t<%= var tag = this.tags[i]; %>\n\t\t\t\t\t\t<button data-tag=\"<% tag %>\" aria-label=\"See more stats tagged <% tag %>\">#<% tag %></button>\n\t\t\t\t\t<%= } %>\n\t\t\t</div>\n\t\t</div>\n\t\t<button class=\"screen-reader-text\" onclick=\"document.querySelector('.sotd-tagged__header-dropdown').focus();\">\n\t\t\tRelated Stats\n\t\t</button>\n\t\t<button class=\"screen-reader-text\" onclick=\"SOTD.flingCard();setTimeout(function(){document.querySelector('.top-card').focus()},300);\">\n\t\t\tNext Stat Please\n\t\t</button>\n\t</li>\n";
/********************************* RELATED *********************************/

Templates.related = "\n\t<%= var emptyClass = this.tags === false ? 'sotd-tagged--empty' : ''; %>\n\t<div class=\"sotd-tagged <% emptyClass %>\">\n\t\t<div id=\"related-list\"></div>\n\t\t<h4 class=\"sotd-tagged__header\">\n\t\t\tMore stats on\n\t\t\t<select class=\"sotd-tagged__header-dropdown\">\n\t\t\t\t<%= for (var i = 0, l = this.tags.length; i < l; i++) { %>\n\t\t\t\t\t<%= var selectedAttr = this.tags[i] === this.selectedTag ? 'selected' : ''; %>\n\t\t\t\t\t<option value=\"<% this.tags[i] %>\" <% selectedAttr %>>#<% this.tags[i] %></option>\n\t\t\t\t<%= } %>\n\t\t\t</select>\n\t\t</h4>\n\t\t<ul class=\"sotd-tagged__list\">\n\t\t\t<%= for (var i = 0, l = this.stats.length; i < l; i++) { %>\n\t\t\t\t<% template(Templates.relatedStat, this.stats[i]) %>\n\t\t\t<%= } %>\n\t\t</ul>\n\t\t<button class=\"screen-reader-text\" onclick=\"SOTD.flingCard();setTimeout(function(){document.querySelector('.top-card').focus()},300);\">\n\t\t\tNext Stat Please\n\t\t</button>\n\t</div>\n";
Templates.relatedStat = "\n\t<a class=\"sotd-tagged__list-item <% this.palette %>\" href=\"/2020/stat-of-the-day/<% this.slug %>\">\n\t\t<div class=\"sotd-tagged__list-item__stat sotd-stat sotd-tagged__list-item__stat--<% this.fontSize %>\"><% this.statistic %></div>\n\t\t<div class=\"sotd-tagged__list-item__info\">\n\t\t\t<div class=\"sotd-tagged__list-item__desc sotd-desc\"><% this.description %></div>\n\t\t\t<div class=\"sotd-tagged__list-item__date sotd-date meta\"><% this.date %></div>\n\t\t</div>\n\t</a>\n";
/********************************* SOCIAL *********************************/

Templates.socialBtn = "\n  <a href=\"<% this.link %>\" title=\"Share on <% this.medium %>\" data-platform=\"<% this.medium %>\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"share-btns__btn share-icon share-icon--<% this.medium %>\">\n    <svg><use xlink:href=\"#<% this.medium %>\"></use></svg>\n  </a>\n";
var _default = Templates;
exports.default = _default;

},{}],3:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var social = [{
  medium: 'twitter',
  link: 'https://twitter.com/intent/tweet?text=_HEAD_&url=_ENCODEDLINK_&via=restofworld'
}, {
  medium: 'facebook',
  link: 'https://www.facebook.com/sharer/sharer.php?u=_LINK_&t=_HEAD_'
}, {
  medium: 'linkedin',
  link: 'https://www.linkedin.com/shareArticle?mini=true&url=_LINK_&title=_HEAD_&summary=&source='
}, {
  medium: 'email',
  link: 'mailto:?body=_HEAD_%0D%0A%0D%0A_ENCODEDLINK_&subject=Rest of World: _HEAD_'
}, {
  medium: 'message',
  link: 'sms:?&body=_ENCODEDLINK_'
}, {
  medium: 'whatsapp',
  link: 'https://wa.me/?text=_HEAD_%20_ENCODEDLINK_'
}, {
  medium: 'weibo',
  link: 'https://service.weibo.com/share/share.php?url=_ENCODEDLINK_&appkey=&title=_HEAD_%20_ENCODEDLINK_&pic=&ralateUid='
}, {
  medium: 'line',
  link: 'https://lineit.line.me/share/ui?url=_ENCODEDLINK_&text=_HEAD_%20_ENCODEDLINK'
}, {
  medium: 'telegram',
  link: 'https://telegram.me/share/url?url=_ENCODEDLINK_&text=_HEAD_&to='
}, {
  medium: 'reddit',
  link: 'http://www.reddit.com/submit?url=_ENCODEDLINK_&title=_HEAD_'
}];
var _default = social;
exports.default = _default;

},{}],4:[function(require,module,exports){
"use strict";

/*************************************** USAGE ***************************************
 * 
 * Use this template engine to write HTML templates with JS in them!
 *  - if outputting a string: 
 *      <% this.city %>
 *      <% template(Templates.socialBtn, this.social[i]) %>
 *  - if containing logic, variable assignment, or any other JS that isn't meant to be printed:
 *      <%= for (var i = 0, l = this.social.length; i < l; i++) { %>
 *      <%= } %>
 *      <%= var counter = 1; %>
 * 
 * Important Notes!
 *  - data passed to this function needs to be referenced using `this`
 *      e.g. if data = {city: 'Doha', country: 'Qatar'} then reference with <% this.city %>
 *  - remember JS written in these templates does not get transpiled, so whatever you put in there needs to be compatible with all our browsers
 *  - there is no syntax-checking, etc. forgetting a semicolon or a closing curly brace will break things. on the bright side, it'll break very
 *    visibly, so you probably won't accidentally deploy the broken thing to production!
 * 
 * EXAMPLE USAGE
 * 
 * // templates.js //
 * 
 * window.Templates = {}    <--- necessary if you want nested templates
 * 
 * Templates.socialBtn = `
 *  <a href="<% this.link %>" alt="Share via <% this.platform %>" class="share-btns__btn" target="_blank"></a>
 * `
 * Templates.socialBtns = `
 *  <ul class="share-btns">
 *    <%= for (var i = 0, l = this.social.length; i < l; i++) { %>
 *      <% template(Templates.socialBtn, this.social[i]) %>           <--- this is why you need window.Templates...and also window.template
 *    <%= } %>
 *  </ul>
 * `
 * 
 * // main.js //
 * 
 * const socialBtns = {social: [{link: '...', platform: 'Twitter'}, {link: '...', platform: 'Weibo'}, ...]}
 * document.querySelector('.social-btns').innerHTML = template(Templates.socialBtns, socialBtns)
 * 
 * ---------------
 * 
 * Adapted from:
 * https://krasimirtsonev.com/blog/article/Javascript-template-engine-in-just-20-line
 * 
 * ---------------
 * 
 * @param {string} html   template string
 * @param {object} data   data object
 * 
 * @returns {string}      string of html with all the logic parsed & the variables swapped out
 * 
*/
window.template = function (html, data) {
  var regex = /<%=?([^%>]+)?%>/g;
  var code = 'var r=[];\n';
  var cursor = 0;
  var match;

  var add = function add(line, js, exec) {
    if (js) {
      code += exec ? line : 'r.push(' + line + ');\n';
    } else {
      code += line !== '' ? 'r.push("' + line.replace(/"/g, '\\"') + '");\n' : '';
    }

    return add;
  };

  while (match = regex.exec(html)) {
    var exec = match[0].indexOf('<%=') === 0;
    add(html.slice(cursor, match.index))(match[1], true, exec);
    cursor = match.index + match[0].length;
  }

  add(html.substr(cursor, html.length - cursor));
  code += 'return r.join("");';
  return new Function(code.replace(/[\r\t\n]/g, '')).apply(data);
};

},{}],5:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

/**
 * elastiStack.js v1.0.0
 * http://www.codrops.com
 *
 * Licensed under the MIT license.
 * http://www.opensource.org/licenses/mit-license.php
 *
 * Copyright 2013, Codrops
 * http://www.codrops.com
 */
function extend(a, b) {
  for (var key in b) {
    if (b.hasOwnProperty(key)) {
      a[key] = b[key];
    }
  }

  return a;
}

function setTransformStyle(el, tval) {
  el.style.WebkitTransform = tval;
  el.style.msTransform = tval;
  el.style.transform = tval;
}

var ElastiStack = /*#__PURE__*/function () {
  function ElastiStack(el, options) {
    _classCallCheck(this, ElastiStack);

    this.options = {
      // stackSize: how many cards to drag along, including the top one [1 - 4]
      stackSize: 3,
      // distDragBack: [distDragBack]px dragging distance required for the card to move away when you let go (instead of returning to stack)
      distDragBackMobile: 100,
      distDragBackDesktop: 200,
      // distDragMax: [distDragMax]px dragging distance required for the card to move away automatically
      distDragMaxMobile: 200,
      distDragMaxDesktop: 600,
      // itemsClassName: optional className for selecting stack cards
      itemsClassName: false,
      // callback
      onUpdateStack: function onUpdateStack(current) {
        return false;
      }
    };

    if (options.stackSize) {
      options.stackSize = options.stackSize < 1 ? 1 : options.stackSize > 4 ? 4 : options.stackSize;
    }

    extend(this.options, options);
    this.container = el;
    this.items = this.options.itemsClassName ? el.getElementsByClassName(this.options.itemsClassName) : [].slice.call(el.children);
    this.itemsCount = this.items.length;
    this.current = 0;
    if (this.itemsCount > 1) this.init();
  }

  _createClass(ElastiStack, [{
    key: "init",
    value: function init() {
      // set drag distances based on breakpoint
      this.setDragDists(); // set browser support for transitions & 3D transform

      this.setSupportVars(); // set initial styles

      this.setStackStyle(); // add dragging capability

      this.initDragg(); // init drag events

      this.initEvents(); // add to global namespace

      window.ElastiStack = this;
    }
  }, {
    key: "setDragDists",
    value: function setDragDists() {
      var isMobile = window.matchMedia('(max-width: 768px)').matches;
      this.options.distDragBack = isMobile ? this.options.distDragBackMobile : this.options.distDragBackDesktop;
      this.options.distDragMax = isMobile ? this.options.distDragMaxMobile : this.options.distDragMaxDesktop;
    }
  }, {
    key: "setSupportVars",
    value: function setSupportVars() {
      var transEndEventNames = {
        'WebkitTransition': 'webkitTransitionEnd',
        'MozTransition': 'transitionend',
        'OTransition': 'oTransitionEnd',
        'msTransition': 'MSTransitionEnd',
        'transition': 'transitionend'
      };
      this.transEndEventName = transEndEventNames[Modernizr.prefixed('transition')];
      this.supportTransitions = Modernizr.csstransitions;
      this.is3d = !!Modernizr.csstransforms3d;
    }
  }, {
    key: "initEvents",
    value: function initEvents() {
      var self = this;
      this.draggie.on('dragStart', function (e, p) {
        self.onDragStart(e, p, this);
      });
      this.draggie.on('dragMove', function (e, p) {
        self.onDragMove(e, p, this);
      });
      this.draggie.on('dragEnd', function (e, p) {
        self.onDragEnd(e, p, this);
      });
    }
  }, {
    key: "setStackStyle",
    value: function setStackStyle() {
      var items = [this.firstItem(), this.getItem(2), this.getItem(3), this.getItem(4)];

      for (var i = 0, l = items.length; i < l; i++) {
        this.setCardStyle(items[i], i);
      }
    }
  }, {
    key: "setCardStyle",
    value: function setCardStyle(item, idx) {
      if (item) {
        var zTransform = idx * -60; // 0 => 0px; 1 => -60px; 2 => -120px;

        item.style.opacity = 1;
        item.style.zIndex = 4 - idx; // 0 => 4; 1 => 3; 2 => 2;

        this.setTranslateVal(item, 0, 0, zTransform);
      }
    }
  }, {
    key: "moveBack",
    value: function moveBack(instance) {
      var item2 = this.getItem(2),
          item3 = this.getItem(3),
          item4 = this.getItem(4);
      this.addClasses([instance.element, item2, item3, item4], ['move-back', 'animate']);
      this.setTranslateVal(instance.element, 0, 0, 0);
      instance.element.style.left = '0px';
      instance.element.style.top = '0px';
      this.setTranslateVal(item2, 0, 0, -60);
      this.setTranslateVal(item3, 0, 0, -120);
      this.setTranslateVal(item4, 0, 0, -180);
    }
  }, {
    key: "moveAway",
    value: function moveAway(instance) {
      // disable drag
      this.disableDragg(); // add class "animate"

      instance.element.classList.add('animate'); // calculate how much to translate in the x and y axis

      var tVal = this.getTranslateVal(instance); // apply it

      this.setTranslateVal(instance.element, tVal.x, tVal.y, 0); // item also fades out

      instance.element.style.opacity = 0; // update stack with new order

      this.updateStackOrder(); // after transition ends..

      var self = this;

      var transCallback = function transCallback() {
        instance.element.removeEventListener(self.transEndEventName, transCallback);
        self.onEndTransFn(instance);
      };

      this.supportTransitions ? instance.element.addEventListener(this.transEndEventName, transCallback) : transCallback.call();
    }
  }, {
    key: "updateStackOrder",
    value: function updateStackOrder() {
      // other items move back to the front of stack
      var item2 = this.getItem(2),
          item3 = this.getItem(3),
          item4 = this.getItem(4);
      this.addClasses([item2, item3, item4], ['move-back', 'animate']);
      this.setTranslateVal(item2, 0, 0, -60);
      this.setTranslateVal(item3, 0, 0, -120);
      this.setTranslateVal(item4, 0, 0, -180);
    }
  }, {
    key: "onEndTransFn",
    value: function onEndTransFn(instance) {
      // move top card to the back of the stack
      this.setTranslateVal(instance.element, 0, 0, -180);
      instance.element.style.left = instance.element.style.top = '0px';
      instance.element.style.zIndex = -1;
      this.removeClasses([instance.element], ['top-card', 'animate']); // remove in-motion classes

      var item2 = this.getItem(2),
          item3 = this.getItem(3),
          item4 = this.getItem(4);
      this.removeClasses([instance.element, item2, item3, item4], ['drag-along', 'move-back']); // update 'previous card' class

      this.prevItem().classList.remove('prev-card');
      instance.element.classList.add('prev-card'); // reorder stack

      this.current = this.current < this.itemsCount - 1 ? this.current + 1 : 0;
      this.firstItem().classList.add('top-card'); // move the next card into place

      var self = this;
      setTimeout(function () {
        self.lastItem().classList.add('animate');
        self.setStackStyle();
      }, 25); // init drag on new current item

      this.initDragg();
      this.initEvents(); // callback

      this.options.onUpdateStack(this.firstItem());
    }
  }, {
    key: "onDragStart",
    value: function onDragStart(event, pointer, instance) {
      // remove transition classes if any
      var item2 = this.getItem(2),
          item3 = this.getItem(3),
          item4 = this.getItem(4);
      this.removeClasses([instance.element, item2, item3, item4], ['move-back', 'animate']);
    }
  }, {
    key: "onDragMove",
    value: function onDragMove(event, pointer, instance) {
      if (this.outOfBounds(instance)) {
        this.moveAway(instance);
      } else {
        // the second and third items drag along behind the first
        var item2 = this.getItem(2),
            item3 = this.getItem(3),
            item4 = this.getItem(4);
        var posX, posY;
        this.addClasses([instance.element, item2, item3, item4], ['drag-along']);
        posX = instance.position.x * .8;
        posY = instance.position.y * .8;
        this.setTranslateVal(item2, posX, posY, -60);
        posX = instance.position.x * .6;
        posY = instance.position.y * .6;
        this.setTranslateVal(item3, posX, posY, -120);
        posX = instance.position.x * .4;
        posY = instance.position.y * .4;
        this.setTranslateVal(item4, posX, posY, -180);
      }
    }
  }, {
    key: "onDragEnd",
    value: function onDragEnd(event, pointer, instance) {
      if (this.outOfBounds(instance)) return;
      this.outOfSight(instance) ? this.moveAway(instance) : this.moveBack(instance);
    }
  }, {
    key: "addClasses",
    value: function addClasses() {
      var els = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
      var classes = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];

      for (var i = 0, l = els.length; i < l; i++) {
        for (var i2 = 0, l2 = classes.length; i2 < l2; i2++) {
          if (els[i]) {
            els[i].classList.add(classes[i2]);
          }
        }
      }
    }
  }, {
    key: "removeClasses",
    value: function removeClasses() {
      var els = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
      var classes = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];

      for (var i = 0, l = els.length; i < l; i++) {
        for (var i2 = 0, l2 = classes.length; i2 < l2; i2++) {
          if (els[i]) {
            els[i].classList.remove(classes[i2]);
          }
        }
      }
    }
  }, {
    key: "getTranslateVal",
    value: function getTranslateVal(el) {
      var h = Math.sqrt(Math.pow(el.position.x, 2) + Math.pow(el.position.y, 2)),
          a = Math.asin(Math.abs(el.position.y) / h) / (Math.PI / 180),
          hL = h + this.options.distDragBack,
          dx = Math.cos(a * (Math.PI / 180)) * hL,
          dy = Math.sin(a * (Math.PI / 180)) * hL,
          tx = dx - Math.abs(el.position.x),
          ty = dy - Math.abs(el.position.y);
      return {
        x: el.position.x > 0 ? tx : tx * -1,
        y: el.position.y > 0 ? ty : ty * -1
      };
    }
  }, {
    key: "setTranslateVal",
    value: function setTranslateVal(item) {
      var x = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var y = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      var z = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;

      if (item) {
        x += 'px';
        y += 'px';
        z += 'px';
        var transVal = this.is3d ? 'translate3d(' + x + ',' + y + ',' + z + ')' : 'translate(' + x + ',' + y + ')';
        setTransformStyle(item, transVal);
      }
    }
  }, {
    key: "initDragg",
    value: function initDragg() {
      this.draggie = new Draggabilly(this.items[this.current]);
    }
  }, {
    key: "disableDragg",
    value: function disableDragg() {
      this.draggie.disable();
    } // return true if x or y is bigger than distDragMax

  }, {
    key: "outOfBounds",
    value: function outOfBounds(el) {
      return Math.abs(el.position.x) > this.options.distDragMax || Math.abs(el.position.y) > this.options.distDragMax;
    } // returns true if x or y is bigger than distDragBack

  }, {
    key: "outOfSight",
    value: function outOfSight(el) {
      return Math.abs(el.position.x) > this.options.distDragBack || Math.abs(el.position.y) > this.options.distDragBack;
    } // returns the first item in the stack

  }, {
    key: "firstItem",
    value: function firstItem() {
      return this.items[this.current];
    } // returns one of the drag-along items in the stack

  }, {
    key: "getItem",
    value: function getItem(pos) {
      if (this.itemsCount >= pos && this.options.stackSize >= pos) {
        var idx = this.current + pos - 1;
        return idx < this.itemsCount ? this.items[idx] : this.items[Math.abs(this.itemsCount - idx)];
      }
    } // returns the previous top card

  }, {
    key: "prevItem",
    value: function prevItem() {
      var idx = this.current - 1;
      return idx >= 0 ? this.items[idx] : this.items[this.itemsCount - 1];
    } // returns the last draggable item in the stack

  }, {
    key: "lastItem",
    value: function lastItem() {
      var stackSize = this.options.stackSize;
      return this.itemsCount >= stackSize ? this.getItem(stackSize) : this.items[this.items.length - 1];
    }
  }]);

  return ElastiStack;
}();

exports.default = ElastiStack;

},{}]},{},[1]);
