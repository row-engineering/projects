(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

var _template = _interopRequireDefault(require("./template"));

var _social = _interopRequireDefault(require("../../shared/social"));

var _ajax = _interopRequireDefault(require("../../shared/utils/ajax"));

require("../../shared/utils/template");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

/* eslint-disable */
// import './lib/jquery-3.5.1.slim.min.js'
// import './lib/draggabilly.pkgd.js'
// import './lib/modernizr.custom.js'
// import './lib/elastistack'

/* eslint-enable */
(function () {
  var SOTD = {
    init: function init() {
      this.socialBtns = _social.default;
      this.colors = this.shuffle(['#0043EF', '#0DCC6C', '#5FC9AF', '#A732D0', '#D231A0', '#EF7F31', '#D74E45']);
      this.updateStatVars(this.stats[0]);
      this.insertHTML(); // this.loadStackScripts()

      Sharing.customize();
      LazyLoad.observe();
      this.initStack();
      this.saveSelectors();
      this.addEventListeners();
    },
    updateStatVars: function updateStatVars(stat) {
      this.currentStat = stat;
      this.tags = this.getTags();
      this.tag = this.tags ? this.tags[0] : false;
    },
    getTags: function getTags() {
      var tags = this.currentStat.tags.split(',');
      return tags[0].trim().length ? tags : false;
    },
    insertHTML: function insertHTML() {
      var stackHTML = this.stackHTML();
      var relatedHTML = this.relatedHTML();
      var markup = {
        stackHTML: stackHTML,
        relatedHTML: relatedHTML
      };
      this.container.innerHTML = template(_template.default.main, markup);
    },
    // loadStackScripts() {
    //   ajax('/wp-content/projects/vendor/modernizr/modernizr.custom.js', this.hello)
    //   ajax('/wp-content/projects/vendor/draggabilly/draggabilly.pkgd.min.js', this.hello)
    //   ajax('/wp-content/projects/vendor/elastistack/elastistack.js', this.initStack)
    // },
    initStack: function initStack() {
      var _this = this;

      var opts = {
        onUpdateStack: this.updateCurrentStat.bind(this)
      };

      if (typeof ElastiStack !== 'undefined') {
        this.elastiStack = new ElastiStack(document.getElementById('elasticstack'), opts);
      } else {
        var interval = setInterval(function () {
          console.log('ElastiStack defined yet?');

          if (typeof ElastiStack !== 'undefined') {
            _this.elastiStack = new ElastiStack(document.getElementById('elasticstack'), opts);
            clearInterval(interval);
          }
        }, 200);
      }
    },
    saveSelectors: function saveSelectors() {
      this.topCard = this.container.getElementsByClassName('top-card');
      this.tagList = this.container.querySelector('.sotd-tagged__list');
      this.tagSelect = this.container.querySelector('.sotd-tagged__header-dropdown');
      this.relatedSection = this.container.querySelector('.sotd-section--related');
    },
    addEventListeners: function addEventListeners() {
      var _this2 = this;

      var nextBtn = this.container.querySelector('.sotd-cards__next');
      nextBtn.addEventListener('click', function () {
        return _this2.flingCard();
      });
      this.tagSelect.addEventListener('change', function (e) {
        _this2.tag = e.currentTarget.value;

        _this2.updateTags(e);
      });
    },
    // called by ElastiStack
    updateCurrentStat: function updateCurrentStat(card) {
      var slug = card.dataset.slug;
      var matchingStat = this.stats.filter(function (s) {
        return s.slug === slug;
      });
      var stat = matchingStat.length ? matchingStat[0] : false;

      if (stat) {
        this.updateStatVars(stat);
        this.updateTags();
        this.updateURL(slug);
        var newTagOpts = '';
        this.tags.forEach(function (t) {
          return newTagOpts += "<option value=\"".concat(t, "\">").concat(t, "</option>");
        });
        this.tagSelect.innerHTML = newTagOpts;
      }
    },
    updateURL: function updateURL(slug) {
      history.pushState({}, 'Stat of the Day', "/2020/stat-of-the-day/".concat(slug));
    },

    /************************************************************ stack ************************************************************/
    stackHTML: function stackHTML() {
      var _this3 = this;

      var cardsData = {
        cards: []
      };
      this.stats.forEach(function (c, i) {
        var color = _this3.colors[i % _this3.colors.length];
        var isFirst = i === 0;
        cardsData.cards.push(_this3.cardData(c, color, isFirst));
      });
      return template(_template.default.stack, cardsData);
    },
    cardData: function cardData(card, color, isFirst) {
      var source = card['source-link'] || false;
      var date = card.date || false;
      var meta = this.getMetaHTML(source, date);
      var fontSize = card.statistic.length < 5 ? 'lg' : card.statistic.length < 10 ? 'md' : 'sm';
      var colorStyle = "--bright:".concat(color, ";");
      var tags = card.tags.trim().length ? card.tags.split(',') : false;
      tags = tags ? tags.map(function (t) {
        return "#".concat(t);
      }).join(' ') : ''; // tag1,tag2 => #tag1 #tag2

      return {
        source: source,
        date: date,
        meta: meta,
        tags: tags,
        fontSize: fontSize,
        colorStyle: colorStyle,
        isFirst: isFirst,
        slug: card.slug,
        statistic: card.statistic,
        description: card.description,
        explanation: card.explanation,
        socialBtns: this.updateSocialLinks("".concat(card.statistic, " - ").concat(card.description))
      };
    },
    getMetaHTML: function getMetaHTML(source, date) {
      if (source) source = "<a href=\"".concat(source, "\" target=\"_blank\">source</a>");
      var meta = "(".concat(source ? date ? "".concat(source, " / ").concat(date) : source : date ? date : '', ")");
      return meta;
    },
    updateSocialLinks: function updateSocialLinks(headline) {
      var link = location.href + '?utm-source=sharing';
      var linkEncoded = encodeURIComponent(link);
      var headEncoded = encodeURIComponent(headline);
      var social = [];
      this.socialBtns.forEach(function (platform) {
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

        _this4.elastiStack._disableDragg();

        _this4.elastiStack._updateStackOrder(_this4.elastiStack.draggie);

        _this4.elastiStack._onEndTransFn(_this4.elastiStack.draggie);

        activeCard.classList.remove('fling');
      }, 250); // length of transition
    },

    /*********************************************************** related ***********************************************************/
    relatedHTML: function relatedHTML() {
      var _this5 = this;

      if (!this.tags) return '';
      var relatedData = {
        selectedTag: this.tag,
        tags: this.tags,
        stats: []
      };
      var relatedStats = this.getRelatedStats();
      var colors = this.shuffle(this.colors);
      relatedStats.forEach(function (c, i) {
        return relatedData.stats.push(_this5.relatedStatData(c, colors[i]));
      });
      return template(_template.default.related, relatedData);
    },
    getRelatedStats: function getRelatedStats() {
      var _this6 = this;

      var related = this.stats.filter(function (s) {
        var isRelated = s.tags.split(',').indexOf(_this6.tag) > -1;
        var isntTopCard = s.slug !== _this6.currentStat.slug;
        return isRelated && isntTopCard;
      }); // provide fallback 'none found' message if there are no related stats for the tag

      if (related.length) {
        related = this.shuffle(related).slice(0, 5);
      } else {
        related = [{
          statistic: '0',
          description: "<span class=\"no-relation\">Number of other stats tagged '".concat(this.tag, "'<span>(\u2299_\u2299)</span></span>")
        }];
      }

      return related;
    },
    relatedStatData: function relatedStatData(card, color) {
      var fontSize = card.statistic.length < 5 ? 'lg' : card.statistic.length < 10 ? 'md' : 'sm';
      return {
        color: color,
        fontSize: fontSize,
        statistic: card.statistic,
        description: card.description
      };
    },
    updateTags: function updateTags() {
      var _this7 = this;

      var relatedStats = this.getRelatedStats();
      var colors = this.shuffle(this.colors);
      var relatedHTML = '';
      relatedStats.forEach(function (c, i) {
        var statData = _this7.relatedStatData(c, colors[i]);

        relatedHTML += template(_template.default.relatedStat, statData);
      });
      this.tagList.innerHTML = relatedHTML;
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

    /*************************************************** loading & parsing data ***************************************************/
    loadData: function loadData() {
      LazyLoad.init();
      this.container = document.getElementById('blue-sky');
      if (!this.container) return;
      var statData = '/wp-content/projects/data/sotd/index.json';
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
      return stats.filter(function (stat) {
        return stat.publish.toUpperCase() === 'Y' && stat.slug !== '' && stat.statistic !== '' && stat.description !== '' && stat.explanation !== '';
      });
    }
  };
  SOTD.loadData();
  window.SOTD = SOTD;
})();

},{"../../shared/social":3,"../../shared/utils/ajax":4,"../../shared/utils/template":5,"./template":2}],2:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
window.Templates = {};
/********************************* MAIN *********************************/

Templates.main = "\n\t<header class=\"sotd-header\"><h1>Stat of the Day</h1></header>\n\t<div class=\"sotd-section sotd-section--stack\">\n\t\t<% this.stackHTML %>\n\t\t<button class=\"sotd-cards__next meta\">Next Stat Plz</button>\n\t</div>\n\t<div class=\"sotd-section sotd-section--related\">\n\t\t<% this.relatedHTML %>\n\t</div>\n";
/********************************* STACK *********************************/

Templates.stack = "\n\t<ul id=\"elasticstack\" class=\"elasticstack sotd-cards\">\n\t\t<%= for (var i = 0, l = this.cards.length; i < l; i++) { %>\n\t\t\t<% template(Templates.card, this.cards[i]) %>\n\t\t<%= } %>\n\t</ul>\n";
Templates.card = "\n\t<%=\n\tvar cardClass = '';\n\tif (this.isFirst) {\n\t\tthis.colorStyle = '';\n\t\tcardClass = 'top-card';\n\t}\n\t%>\n\t<li class=\"sotd-cards__card <% cardClass %>\" style=\"<% this.colorStyle %>\" data-slug=\"<% this.slug %>\">\n\t\t<div class=\"sotd-cards__card-info\">\n\t\t\t<div class=\"sotd-cards__card-stat sotd-stat sotd-cards__card-stat--<% this.fontSize %>\"><% this.statistic %></div>\n\t\t\t<div class=\"sotd-cards__card-desc sotd-desc\"><% this.description %></div>\n\t\t\t<div class=\"sotd-cards__card-expl\"><% this.explanation %> <% this.meta %></div>\n\t\t</div>\n\t\t<div class=\"sotd-cards__card-footer\">\n\t\t\t<div class=\"sotd-cards__card-footer__social\">\n\t\t\t\t<%= for (var i = 0, l = this.socialBtns.length; i < l; i++) { %>\n\t\t\t\t\t<% template(Templates.socialBtn, this.socialBtns[i]) %>\n\t\t\t\t<%= } %>\n\t\t\t</div>\n\t\t\t<div class=\"sotd-cards__card-footer__tags\"><% this.tags %></div>\n\t\t</div>\n\t</li>\n";
/********************************* RELATED *********************************/

Templates.related = "\n\t<div class=\"sotd-tagged\">\n\t\t<h4 class=\"sotd-tagged__header\">\n\t\t\tMore stats on\n\t\t\t<select class=\"sotd-tagged__header-dropdown\">\n\t\t\t\t<%= for (var i = 0, l = this.tags.length; i < l; i++) { %>\n\t\t\t\t\t<%= var selectedAttr = this.tags[i] === this.selectedTag ? 'selected' : ''; %>\n\t\t\t\t\t<option value=\"<% this.tags[i] %>\" <% selectedAttr %>><% this.tags[i] %></option>\n\t\t\t\t<%= } %>\n\t\t\t</select>\n\t\t</h4>\n\t\t<ul class=\"sotd-tagged__list\">\n\t\t\t<%= for (var i = 0, l = this.stats.length; i < l; i++) { %>\n\t\t\t\t<% template(Templates.relatedStat, this.stats[i]) %>\n\t\t\t<%= } %>\n\t\t</ul>\n\t</div>\n";
Templates.relatedStat = "\n\t<li class=\"sotd-tagged__list-item\" style=\"--bright:<% this.color %>;\">\n\t\t<div class=\"sotd-tagged__list-item__stat sotd-stat sotd-tagged__list-item__stat--<% this.fontSize %>\"><% this.statistic %></div>\n\t\t<div class=\"sotd-tagged__list-item__desc sotd-desc\"><% this.description %></div>\n\t</li>\n";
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

},{}],5:[function(require,module,exports){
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

},{}]},{},[1]);
