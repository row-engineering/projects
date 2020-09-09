(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

var _templates = _interopRequireDefault(require("./templates"));

var _social = _interopRequireDefault(require("../../shared/social"));

var _ajax = _interopRequireDefault(require("../../shared/utils/ajax"));

require("../../shared/utils/template");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

(function () {
  var Influencers = {
    loadData: function loadData() {
      this.key = 'influencer';

      if (window.mtiConfig && mtiConfig.key) {
        this.key = mtiConfig.key;
      }

      var indexData = "/wp-content/projects/data/".concat(this.key, "/index.json");
      (0, _ajax.default)(indexData, this.init.bind(this), this.redirect404);
    },
    init: function init(data) {
      var _this = this;

      this.container = document.getElementById('blue-sky');
      this.data = {
        influencers: {},
        socialBtns: {
          social: _social.default
        }
      };
      this.html = {};
      this.hed = document.querySelector('.post-header__text__title').innerText || 'Meet the influencers';
      this.mtiRecirc = this.setMTIRecirc();

      try {
        this.tidyInfluencerData(JSON.parse(data));
      } catch (e) {
        this.redirect404();
      }

      this.loadPage();
      window.addEventListener('popstate', function () {
        return _this.loadPage();
      });
    },
    tidyInfluencerData: function tidyInfluencerData(data) {
      data = data.filter(function (inf) {
        return inf.handle !== '' && inf.link !== '' && inf.platform !== '' && inf.name !== '' && inf.followers !== '' && inf['intro-bio'] !== '' && inf['profile-image'] !== '' && inf['profile-image-thumbnail'] !== '' && inf['profile-image-preload'] !== '' && (inf.city !== '' || inf.country !== '');
      });
      data.map(function (inf) {
        return inf.websafeHandle = inf.handle.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
      });
      this.data.influencers = data;
    },
    loadPage: function loadPage() {
      if (!window.location.hash) {
        this.showLanding(false);
      } else {
        var influencer = this.getHashParam();
        influencer ? this.loadInfluencer(influencer, false) : this.showLanding(true);
      }
    },
    loadInfluencer: function loadInfluencer(influencer, updateHistory) {
      var _this2 = this;

      if (this.html[influencer]) {// TO DO: create data cache
      } else {
        var influencerData = "/wp-content/projects/data/".concat(this.key, "/").concat(influencer, ".json");
        (0, _ajax.default)(influencerData, this.showInfluencer.bind(this, influencer, updateHistory), function () {
          return _this2.showLanding(true);
        });
      }
    },
    showLanding: function showLanding(updateHistory) {
      if (this.html.landingPage) {
        this.container.innerHTML = this.html.landingPage;
      } else {
        var emojiClass = window.mtiConfig && mtiConfig.emoji ? mtiConfig.emoji : 'hearts';
        var data = {
          hed: this.hed,
          dek: document.querySelector('.post-header__text__dek').innerText,
          byline: document.querySelector('.post-subheader__byline').innerHTML,
          influencers: this.data.influencers,
          mtiRecirc: this.mtiRecirc,
          socialBtns: {
            social: this.updateSocialLinks(this.hed)
          },
          emojiClass: emojiClass
        };
        var landingPageHTML = template(_templates.default.landingPage, data);
        this.container.innerHTML = landingPageHTML;
        this.html.landingPage = landingPageHTML.replace('emoji animate', 'emoji'); // this means the emoji will only animate on the first visit to the landing page
      }

      var linksSelector = '.landing-index__item';
      this.initPage('landing', linksSelector);

      if (updateHistory) {
        var title = 'Meet the Influencer';
        var hash = ' ';
        this.updateHistory(title, hash);
      }
    },
    showInfluencer: function showInfluencer(influencer, updateHistory, response) {
      var content = JSON.parse(response);
      var info = this.data.influencers.filter(function (i) {
        return i.websafeHandle === influencer;
      })[0];
      var qTotal = content.filter(function (i) {
        return i.type.toLowerCase() === 'question';
      }).length;
      var data = {
        index: this.data.influencers,
        socialBtns: {
          social: this.updateSocialLinks("".concat(influencer, " | ").concat(this.hed))
        },
        influencer: {
          content: content,
          info: info,
          qTotal: qTotal
        }
      };
      this.container.innerHTML = template(_templates.default.influencerPage, data);
      var linksSelector = '.influencer-nav__list-item';
      this.initPage('influencer', linksSelector);

      if (updateHistory) {
        var title = "Meet the Influencer - ".concat(data.influencer.info.name);
        var hash = "#/influencer/".concat(data.influencer.info.websafeHandle);
        this.updateHistory(title, hash);
      } // set active influencer in nav


      document.querySelector(".influencer-nav__list-item[data-id=\"".concat(influencer, "\"]")).classList.add('active');
    },
    initPage: function initPage(pageType, linksSelector) {
      var _this3 = this;

      if (pageType === 'landing') {
        // initiate newsletter signup form
        var newsletterForm = document.querySelector('.landing-footer__newsletter-form');
        new NewsletterSignup(newsletterForm);
      } else if (pageType === 'influencer') {
        // add event listener for link back to landing page
        document.querySelector('.influencer__landing-link').addEventListener('click', function () {
          return _this3.showLanding(true);
        });
      }

      document.documentElement.scrollTop = 0;
      this.addInfluencerLinkListeners(linksSelector);
      LazyLoad.observe();
      Sharing.customize();
    },
    updateHistory: function updateHistory(title, hash) {
      history.pushState(null, title, hash);
    },
    addInfluencerLinkListeners: function addInfluencerLinkListeners(selector) {
      var _this4 = this;

      var infLinks = document.querySelectorAll(selector);

      for (var i = 0, l = infLinks.length; i < l; i++) {
        var inf = infLinks[i];
        inf.addEventListener('click', function (e) {
          return _this4.loadInfluencer(e.currentTarget.dataset.id, true);
        });
      }
    },
    updateSocialLinks: function updateSocialLinks(headline) {
      var link = location.href + '?utm-source=sharing';
      var linkEncoded = encodeURIComponent(link);
      var headEncoded = encodeURIComponent(headline);
      var social = [];
      this.data.socialBtns.social.forEach(function (platform) {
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
    setMTIRecirc: function setMTIRecirc() {
      var recircs = [];
      var mtiRecirc = {
        'influencer': {
          text: 'Meet our first round of influencers',
          link: '/2020/meet-the-influencers/'
        },
        'influencer-activists': {
          text: 'Meet our second round of influencers - activists',
          link: '/2020/meet-the-influencers-activists'
        }
      };
      delete mtiRecirc[this.key];

      for (var mti in mtiRecirc) {
        if (mtiRecirc.hasOwnProperty(mti)) {
          recircs.push(mtiRecirc[mti]);
        }
      }

      return recircs;
    },
    getHashParam: function getHashParam() {
      var hash = window.location.hash.substring(1);
      var matches = hash.match(/influencer\/([\w-_]+)/);
      return matches ? matches[1] : false;
    },
    redirect404: function redirect404() {
      document.getElementById('blue-sky').style.display = 'none';
      document.querySelector('.post-container').style.display = 'block';
    }
  };
  Influencers.loadData();
})();

},{"../../shared/social":3,"../../shared/utils/ajax":4,"../../shared/utils/template":5,"./templates":2}],2:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
window.Templates = {};
/********************************* LANDING PAGE *********************************/

Templates.landingPage = "\n  <article class=\"landing mti\">\n    <header class=\"landing-header\">\n      <h1 class=\"landing-header__headline\"><% this.hed %></h1>\n      <div class=\"landing-header__byline\"><% this.byline %></div>\n      <div class=\"landing-header__dek\"><% this.dek %></div>\n    </header>\n    <section class=\"landing-index\">\n      <%= for (var i = 0, l = this.influencers.length; i < l; i++) { %>\n        <% template(Templates.influencerIndex, this.influencers[i]) %>\n      <%= } %>\n    </section>\n    <footer class=\"landing-footer\">\n      <div class=\"landing-footer__more\">\n        <div class=\"landing-footer__more-mti\">\n          <% template(Templates.metaHeader, {text: 'See More'}) %>\n          <%= for (var i = 0, l = this.mtiRecirc.length; i < l; i++) { %>\n            <a class=\"meta\" href=\"<% this.mtiRecirc[i].link %>?utm-source=mti-mtiRecirc\"><% this.mtiRecirc[i].text %></a>\n          <%= } %>\n        </div>\n        <% template(Templates.socialShare, this.socialBtns) %>\n      </div>\n      <div class=\"landing-footer__newsletter\">\n        <% template(Templates.metaHeader, {text: 'Get the Newsletter'}) %>\n        <form class=\"landing-footer__newsletter-form newsletter-form form form--short\">\n          <div class=\"landing-footer__newsletter-form__field form__field form__field--name\">\n            <label for=\"name\">Name</label>\n            <input id=\"name\" name=\"name\" type=\"text\" onblur=\"if(this.value==''){this.style.background='transparent';}\" onfocus=\"this.style.background='var(--body, white)'\">\n          </div>\n          <div class=\"landing-footer__newsletter-form__field form__field form__field--email\">\n            <label for=\"email\">Email</label>\n            <input id=\"email\" name=\"email\" type=\"text\" required onblur=\"if(this.value==''){this.style.background='transparent';}\" onfocus=\"this.style.background='var(--body, white)'\">\n\t\t        <span class=\"form__field__error\"></span>\n          </div>\n          <div class=\"landing-footer__newsletter-form__submit newsletter-form__submit form__submit\">\n            <input class=\"form__submit__btn mti-btn\" type=\"submit\" value=\"Sign Up\">\n            <input name=\"b_c76200c89df50977d8e39d720_b91e039431\" tabindex=\"-1\" value=\"\" aria-hidden=\"true\" type=\"hidden\">\n            <div class=\"landing-footer__newsletter-form__feedback form__submit__success\"></div>\n          </div>\n        </form>\n      </div>\n    </footer>\n    <div class=\"emoji animate <% this.emojiClass %>\">\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n      <span class=\"emoji__swell\"></span>\n    </div>\n  </article>\n";
Templates.influencerIndex = "\n  <button class=\"landing-index__item\" data-id=\"<% this.websafeHandle %>\" aria-label=\"Read our Q&A with <% this.handle %>\">\n    <figure class=\"landing-index__item__img-container image unloaded preload\">\n      <div class=\"landing-index__item__img image__container\">\n        <div class=\"image__wrapper\">\n          <img\n            src=\"<% this['profile-image-preload'] %>\"\n            data-src=\"<% this['profile-image'] %>\"\n            alt=\"<% this.handle %>\"\n          />\n        </div>\n      </div>\n    </figure>\n    <div class=\"landing-index__item__text\">\n      <%= var location = this.country ? this.country : this.city; %>\n      <span class=\"landing-index__item__country mono\"><span><% location %></span></span>\n      <h3 class=\"landing-index__item__handle\"><span><% this.handle %></span></h3>\n    </div>\n  </button>\n";
/********************************* INFLUENCER PAGE *********************************/

Templates.influencerPage = "\n  <article class=\"influencer mti\">\n    <button class=\"influencer__landing-link\" aria-label=\"Return to the 'Meet the influencers' index\">\n      <span class=\"influencer__landing-link--mobile\">&#8592;</span>\n      <span class=\"influencer__landing-link--desktop\">Meet the influencers</span>\n    </button>\n    <div class=\"influencer-nav__wrapper\">\n      <nav class=\"influencer-nav\">\n        <ul class=\"influencer-nav__section influencer-nav__list\">\n          <%= for (var i = 0, l = this.index.length; i < l; i++) { %>\n            <% template(Templates.influencersList, this.index[i]) %>\n          <%= } %>\n        </ul>\n        <div class=\"influencer-nav__section influencer-nav__social\">\n          <%= for (var i = 0, l = this.socialBtns.social.length; i < l; i++) { %>\n            <% template(Templates.socialBtn, this.socialBtns.social[i]) %>\n          <%= } %>\n        </div>\n      </nav>\n    </div>\n    <section class=\"influencer-main\">\n      <%= var info = this.influencer.info; %>\n      <%= var content = this.influencer.content; %>\n      <div class=\"influencer-main__column column--image\">\n        <%= for (var i = 0, l = content.length; i < l; i++) { %>\n          <%= if (content[i].type.toLowerCase() === 'image') { %>\n            <div class=\"influencer-content__img-flexwrapper\">\n              <% template(Templates.influencerImage, content[i]) %>\n            </div>\n          <%= } %>\n        <%= } %>\n      </div>\n      <div class=\"influencer-main__column column--primary\">\n        <header class=\"influencer-header\">\n          <div class=\"influencer-header__person\">\n            <h1 class=\"influencer-header__person-handle\"><% info.handle %></h1>\n            <span class=\"influencer-header__person-info\"><span class=\"name\"><% info.name %></span><span class=\"age\"><% info.age %></span></span>\n          </div>\n          <div class=\"influencer-header__meta meta\">\n            <% info.followers %> <span class=\"influencer-header__meta-followers\">Followers on</span> <% info.platform %>\n            <span class=\"influencer-header__meta-location\">\n              <span class=\"city\"><% info.city %></span><span class=\"country\"><% info.country %></span>\n            </span>\n          </div>\n          <h2 class=\"influencer-header__bio\"><% info['intro-bio'] %></h2>\n        </header>\n        <section class=\"influencer-content\">\n          <%= var qCount = 1; %>\n          <%= for (var i = 0, l = content.length; i < l; i++) { %>\n            <%= if (content[i].type.toLowerCase() === 'question') { %>\n              <div class=\"influencer-content__qa\">\n                <div class=\"influencer-content__count meta\"><% qCount %>/<% this.influencer.qTotal %></div>\n                <h3 class=\"influencer-content__question\"><% content[i].question %></h3>\n                <div class=\"influencer-content__answer\"><% content[i].answer %></div>\n              </div>\n              <%= qCount++; %>\n            <%= } else if (content[i].type.toLowerCase() === 'image') { %>\n              <% template(Templates.influencerImage, content[i]) %>\n            <%= } %>\n          <%= } %>\n        </section>\n        <footer class=\"influencer-footer\">\n          <div class=\"influencer-footer__meta\">\n            <div class=\"influencer-footer__meta-profile\">\n              Find more of <% info['name'] %> on <% info['platform'] %>,\n              <a href=\"<% info['link'] %>\" target=\"_blank\" alt=\"Find more of <% info['name'] %> on <% info['platform'] %>\"><% info['handle'] %></a>\n            </div>\n            <div class=\"influencer-footer__meta-reporting meta\">\n              <span class=\"influencer-footer__meta-reporting__date\"><% info['updated'] %></span>\n              <%= var contribs = info['additional-contributors']; %>\n              <%= if (contribs) { %>\n                <span class=\"influencer-footer__meta-reporting__contribs\">\n                  Interview by <span><% contribs %></span>\n                </span>\n              <%= } %>\n            </div>\n            <%= var correction = info.correction; %>\n            <%= if (correction) { %>\n              <div class=\"influencer-footer__meta-correction post-footer__corrections meta\">\n                <strong>Correction:</strong> <% correction %>\n              </div>\n            <%= } %>\n          </div>\n          <% template(Templates.socialShare, this.socialBtns) %>\n        </footer>\n      </div>\n    </section>\n  </article>\n";
Templates.influencersList = "\n  <button class=\"influencer-nav__list-item\" data-id=\"<% this.websafeHandle %>\" aria-label=\"Read our Q & A with <% this.websafeHandle %>\">\n    <div class=\"influencer-nav__list-item__img-wrapper\">\n      <div class=\"influencer-nav__list-item__img\" style=\"background-image: url(<% this['profile-image-thumbnail'] %>)\"></div>\n    </div>\n    <span class=\"influencer-nav__list-item__handle\"><% this.handle %></span>\n  </button>\n";
Templates.influencerImage = "\n  <figure class=\"influencer-content__img-container image unloaded preload\">\n    <div class=\"influencer-content__img image__container\">\n      <%= var altCaption = this.caption.substring(0,200); %>\n      <div class=\"image__wrapper\">\n        <img\n          src=\"<% this['preload-image-url'] %>\"\n          data-src=\"<% this['image-url'] %>\"\n          alt=\"<% altCaption %>\"\n        />\n      </div>\n    </div>\n    <figcaption class=\"influencer-content__img__text\">\n      <div class=\"influencer-content__img__credit meta\"><% this.credit %></div>\n      <div class=\"influencer-content__img__caption\">\n        <span class=\"influencer-content__img__caption-likes meta\"><% this.likes %></span>\n        <% this.caption %>\n      </div>\n    </figcaption>\n  </figure>\n";
/********************************* SHARED *********************************/

Templates.metaHeader = "\n  <div class=\"meta-header\">\n    <span class=\"meta-header__text\"><% this.text %></span>\n    <span class=\"meta-header__rule\"></span>\n  </div>\n";
Templates.socialBtn = "\n  <a href=\"<% this.link %>\" title=\"Share on <% this.medium %>\" data-platform=\"<% this.medium %>\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"share-btns__btn share-icon share-icon--<% this.medium %>\">\n    <svg><use xlink:href=\"#<% this.medium %>\"></use></svg>\n  </a>\n";
Templates.socialShare = "\n  <div class=\"footer-share\">\n    <% template(Templates.metaHeader, {text: 'Share This'}) %>\n    <ul class=\"footer-share__btns share-btns\">\n      <%= for (var i = 0, l = this.social.length; i < l; i++) { %>\n        <% template(Templates.socialBtn, this.social[i]) %>\n      <%= } %>\n    </ul>\n  </div>\n";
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
