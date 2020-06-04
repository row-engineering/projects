(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

(function () {
  var AboutUs = {
    init: function init() {
      this.people = window.people || this.peopleDefs;
      this.insertHeads();
      this.insertTeam();
      this.addSocialListeners();
    },
    insertHeads: function insertHeads() {
      var _this = this;

      var people = document.querySelectorAll('ul.person-head');
      people.forEach(function (list) {
        var markup = _this.getMarkup(list, 'person person-headshot');

        list.parentElement.replaceChild(markup, list);
      });
    },
    insertTeam: function insertTeam() {
      var _this2 = this;

      var containers = document.querySelectorAll('.team');
      containers.forEach(function (c) {
        var people = c.querySelectorAll('ul');
        var div = document.createElement('div');
        people.forEach(function (list) {
          var markup = _this2.getMarkup(list, 'person');

          div.insertAdjacentElement('beforeend', markup);
        });
        div.className = 'team';
        c.parentElement.replaceChild(div, c);
      });
    },
    getMarkup: function getMarkup(list, personClass) {
      var info = this.extractInfo(list);
      var div = false;

      if (info.name) {
        div = document.createElement('div');
        div.className = personClass;
        div.dataset.name = info.name.replace(' ', '-');
        div.innerHTML = this.personMarkup(info);
      }

      return div;
    },
    extractInfo: function extractInfo(list) {
      var info = {};
      var lis = list.children;

      for (var i = 0, l = lis.length; i < l; i++) {
        var li = lis[i];
        var kv = li.innerText.split(':'); // title: Founder & CEO

        if (kv.length === 2) {
          var key = kv[0].trim().toLowerCase(); // title

          var value = kv[1].trim(); // Founder & CEO

          info[key] = value;
        }
      }

      return info;
    },
    insertFellows: function insertFellows() {
      var _this3 = this;

      var fellows = this.people.fellows || false;

      if (fellows) {
        var peopleHTML = '';
        fellows.forEach(function (p) {
          peopleHTML += "<div class=\"person\">".concat(_this3.personMarkup(p), "</div>");
        });
        this.container.innerHTML += "\n\t\t\t\t\t<h3 class=\"team-header\">2020-21 Reporting Fellows</h3>\n\t\t\t\t\t<div class=\"team\">\n\t\t\t\t\t\t".concat(peopleHTML, "\n\t\t\t\t\t</div>\n\t\t\t\t");
      }
    },
    personMarkup: function personMarkup(person) {
      var name = person.name ? "<h3 class=\"name\">".concat(person.name, "</h3>") : '';
      var title = person.title ? "<span class=\"title\">".concat(person.title, "</span>") : '';
      var city = person.city ? "<span class=\"city meta\">".concat(person.city, "</span>") : '';
      var email = person.email ? this.getContactLink('email', person.email) : '';
      var twitter = person.twitter ? this.getContactLink('twitter', person.twitter) : '';
      return "\n\t\t\t\t".concat(name, "\n\t\t\t\t").concat(title, "\n\t\t\t\t").concat(city, "\n\t\t\t\t<span class=\"contact\">\n\t\t\t\t\t").concat(email, "\n\t\t\t\t\t").concat(twitter, "\n\t\t\t\t</span>\n\t\t\t");
    },
    getContactLink: function getContactLink(platform, handle) {
      return "\n\t\t\t\t<span class=\"".concat(platform, " contact-btn social-icon\" role=\"link\" tabindex=\"0\" data-platform=\"").concat(platform, "\" data-handle=\"").concat(handle, "\">\n\t\t\t\t\t<svg><use xlink:href=\"#").concat(platform, "\"></use></svg>\n\t\t\t\t</span>\n\t\t\t");
    },
    addSocialListeners: function addSocialListeners() {
      var _this4 = this;

      var contactBtns = document.querySelectorAll('.contact-btn');
      contactBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          return _this4.contact(e);
        });
      });
    },
    contact: function contact(e) {
      var btn = e.currentTarget;
      var platform = btn.dataset.platform;
      var handle = btn.dataset.handle;

      if (platform && handle) {
        var url = false;

        switch (platform) {
          case 'email':
            url = "mailto:".concat(handle, "restofworld.org");
            break;

          case 'twitter':
            url = "https://www.twitter.com/".concat(handle);
        }

        if (url) {
          window.open(url, '_blank');
        }
      }
    }
  };
  AboutUs.init();
})();

},{}]},{},[1]);
