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
        return stat.publish.toUpperCase() === 'Y' && stat.statistic !== '' && stat.description !== '' && stat.explanation !== '';
      });
    },
    init: function init() {
      this.socialBtns = _social.default;
      this.colors = this.shuffle(['#0043EF', '#0DCC6C', '#5FC9AF', '#A732D0', '#D231A0', '#EF7F31', '#D74E45']);
      this.currentStat = this.stats[0];
      this.tags = this.getTags();
      this.tag = this.tags ? this.tags[0] : false;
      this.insertHTML(); // this.loadStackScripts()

      Sharing.customize();
      this.initStack();
      this.addEventListeners();
    },
    insertHTML: function insertHTML() {
      var stackHTML = this.stackHTML();
      var taggedHTML = this.taggedHTML();
      var markup = {
        stackHTML: stackHTML,
        taggedHTML: taggedHTML
      };
      this.container.innerHTML = template(_template.default.main, markup);
    },
    stackHTML: function stackHTML() {
      var _this = this;

      var stackHTML = '';
      this.stats.forEach(function (c, i) {
        var color = _this.colors[i % _this.colors.length];
        var isFirst = i === 0;
        stackHTML += _this.getCardHTML(c, color, isFirst);
      });
      return "\n\t\t    <ul id=\"elasticstack\" class=\"elasticstack sotd-cards\">\n          ".concat(stackHTML, "\n        </ul>\n      ");
    },
    taggedHTML: function taggedHTML() {
      var _this2 = this;

      if (!this.tags) return '';
      var tagOptions = '<select class="sotd-tagged__header-dropdown">';
      this.tags.forEach(function (t) {
        return tagOptions += "<option value=\"".concat(t, "\" ").concat(t === _this2.tag ? 'selected' : '', ">").concat(t, "</option>");
      });
      tagOptions += '</select>';
      var taggedHTML = this.taggedListHTML();
      return "\n        <div class=\"sotd-tagged\">\n          <h4 class=\"sotd-tagged__header\">\n            More stats on ".concat(tagOptions, "\n          </h4>\n          <ul class=\"sotd-tagged__list\">\n            ").concat(taggedHTML, "\n          </ul>\n        </div>\n      ");
    },
    taggedListHTML: function taggedListHTML() {
      var _this3 = this;

      var taggedStats = this.getTaggedStats(this.tag);
      var taggedHTML = '';
      taggedStats.forEach(function (c, i) {
        return taggedHTML += _this3.getTaggedHTML(c, _this3.colors[i]);
      });
      return taggedHTML;
    },
    getCardHTML: function getCardHTML(card, color, isFirst) {
      var source = card['source-link'] || false;
      var date = card.date || false;
      var meta = this.getMetaHTML(source, date);
      var fontSize = card.statistic.length < 5 ? 'lg' : card.statistic.length < 10 ? 'md' : 'sm';
      var colorStyle = "--bright:".concat(color, ";");
      var tags = card.tags.trim().length ? card.tags.split(',') : false;
      tags = tags ? tags.map(function (t) {
        return "#".concat(t);
      }).join(' ') : ''; // tag1,tag2 => #tag1 #tag2

      var data = {
        source: source,
        date: date,
        meta: meta,
        tags: tags,
        fontSize: fontSize,
        colorStyle: colorStyle,
        isFirst: isFirst,
        statistic: card.statistic,
        description: card.description,
        explanation: card.explanation,
        socialBtns: this.updateSocialLinks("".concat(card.statistic, " - ").concat(card.description))
      };
      return template(_template.default.card, data);
    },
    getTaggedHTML: function getTaggedHTML(card, color) {
      var fontSize = card.statistic.length < 5 ? 'lg' : card.statistic.length < 10 ? 'md' : 'sm';
      return "\n        <li class=\"sotd-tagged__list-item\" style=\"--bright:".concat(color, ";\">\n          <div class=\"sotd-tagged__list-item__stat sotd-stat sotd-tagged__list-item__stat--").concat(fontSize, "\">").concat(card.statistic, "</div>\n          <div class=\"sotd-tagged__list-item__desc sotd-desc\">").concat(card.description, "</div>\n        </li>\n      ");
    },
    getMetaHTML: function getMetaHTML(source, date) {
      if (source) source = "<a href=\"".concat(source, "\" target=\"_blank\">source</a>");
      var meta = '';

      if (source || date) {
        meta += '(';

        if (source && date) {
          meta += "".concat(source, " / ").concat(date);
        } else if (source) {
          meta += source;
        } else if (date) {
          meta += date;
        }

        meta += ')';
      }

      return meta;
    },
    // loadStackScripts() {
    //   ajax('/wp-content/projects/vendor/modernizr/modernizr.custom.js', this.hello)
    //   ajax('/wp-content/projects/vendor/draggabilly/draggabilly.pkgd.min.js', this.hello)
    //   ajax('/wp-content/projects/vendor/elastistack/elastistack.js', this.initStack)
    // },
    getTags: function getTags() {
      var tags = this.currentStat.tags.split(',');
      return tags[0].trim().length ? tags : false;
    },
    getTaggedStats: function getTaggedStats(tag) {
      var _this4 = this;

      var related = this.stats.filter(function (s) {
        var isRelated = s.tags.split(',').indexOf(tag) > -1;
        var isntTopCard = s.slug !== _this4.stats[0].slug;
        return isRelated && isntTopCard;
      });
      related = this.shuffle(related).slice(0, 5);
      return related;
    },
    updateTags: function updateTags(e) {
      this.tag = e.currentTarget.value;
      var tagList = document.querySelector('.sotd-tagged__list');
      tagList.innerHTML = this.taggedListHTML();
    },
    addEventListeners: function addEventListeners() {
      var _this5 = this;

      var nextBtn = this.container.querySelector('.sotd-cards__next');
      nextBtn.addEventListener('click', function () {
        return _this5.flingCard();
      });
      var tagSelect = this.container.querySelector('.sotd-tagged__header-dropdown');

      if (tagSelect) {
        tagSelect.addEventListener('change', function (e) {
          return _this5.updateTags(e);
        });
      }
    },
    initStack: function initStack() {
      if (typeof ElastiStack !== 'undefined') {
        this.elastiStack = new ElastiStack(document.getElementById('elasticstack'));
      } else {
        var interval = setInterval(function () {
          console.log('ElastiStack defined?');

          if (typeof ElastiStack !== 'undefined') {
            this.elastiStack = new ElastiStack(document.getElementById('elasticstack'));
            clearInterval(interval);
          }
        }.bind(this), 200);
      }
    },
    flingCard: function flingCard() {
      var activeCard = this.container.querySelector('.sotd-cards__card.top-card');
      var transformX = this.randomNumber(50, 100) * (Math.random() > .5 ? -1 : 1);
      var transformY = this.randomNumber(50, 100) * (Math.random() > .5 ? -1 : 1);
      var rotate = this.randomNumber(45, 270);
      activeCard.classList.add('fling');
      activeCard.style.transform = "translate3d(".concat(transformX, "vw, ").concat(transformY, "vw, 0px) rotate(").concat(rotate, "deg)");
      setTimeout(function () {
        this.elastiStack.draggie.position.x = 400;

        this.elastiStack._disableDragg();

        this.elastiStack._updateStackOrder(this.elastiStack.draggie);

        activeCard.classList.remove('fling');
      }.bind(this), 300); // length of transition
    },
    // hello() {
    //   console.log('test')
    // },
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
    }
  };
  SOTD.loadData();
})();

},{"../../shared/social":3,"../../shared/utils/ajax":4,"../../shared/utils/template":5,"./template":2}],2:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
window.Templates = {};
/********************************* MAIN *********************************/

Templates.main = "\n\t<div class=\"sotd-section sotd-section--stack\">\n\t\t<% this.stackHTML %>\n\t\t<button class=\"sotd-cards__next meta\">Next Plz</button>\n\t</div>\n\t<div class=\"sotd-section sotd-section--related\">\n\t\t<% this.taggedHTML %>\n\t</div>\n";
/********************************* CARD *********************************/

Templates.card = "\n\t<%=\n\tvar cardClass = '';\n\tif (this.isFirst) {\n\t\tthis.colorStyle = '';\n\t\tcardClass = 'top-card';\n\t}\n\t%>\n\t<li class=\"sotd-cards__card <% cardClass %>\" style=\"<% this.colorStyle %>\">\n\t\t<div class=\"sotd-cards__card-stat sotd-stat sotd-cards__card-stat--<% this.fontSize %>\"><% this.statistic %></div>\n\t\t<div class=\"sotd-cards__card-desc sotd-desc\"><% this.description %></div>\n\t\t<div class=\"sotd-cards__card-expl\"><% this.explanation %> <% this.meta %></div>\n\t\t<div class=\"sotd-cards__card-footer\">\n\t\t\t<div class=\"sotd-cards__card-footer__social\">\n\t\t\t\t<%= for (var i = 0, l = this.socialBtns.length; i < l; i++) { %>\n\t\t\t\t\t<% template(Templates.socialBtn, this.socialBtns[i]) %>\n\t\t\t\t<%= } %>\n\t\t\t</div>\n\t\t\t<div class=\"sotd-cards__card-footer__tags\"><% this.tags %></div>\n\t\t</div>\n\t</li>\n";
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
