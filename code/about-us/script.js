(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

(function () {
  var AboutUs = {
    init: function init() {
      this.people = window.people || this.peopleDefs;
      this.insertMarkup();
      this.addSocialListeners();
    },
    insertMarkup: function insertMarkup() {
      this.insertHeads();
      this.container = document.querySelector('.roster');

      if (this.container) {
        this.insertTeam();
        this.insertFellows();
      }
    },
    addSocialListeners: function addSocialListeners() {
      var _this = this;

      var contactBtns = document.querySelectorAll('.contact-btn');
      contactBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          return _this.contact(e);
        });
      });
    },
    insertHeads: function insertHeads() {
      var _this2 = this;

      var people = Object.keys(this.people.heads);
      people.forEach(function (p) {
        var container = document.querySelector(".person-".concat(p));

        if (container) {
          container.innerHTML = _this2.personMarkup(_this2.people.heads[p]);
          container.className += ' person person-headshot';
        }
      });
    },
    insertTeam: function insertTeam() {
      var _this3 = this;

      var peopleHTML = '';
      var people = this.people.team;
      people.forEach(function (p) {
        peopleHTML += "<div class=\"person\">".concat(_this3.personMarkup(p), "</div>");
      });
      this.container.innerHTML += "\n\t\t\t\t<div class=\"team\">\n\t\t\t\t\t".concat(peopleHTML, "\n\t\t\t\t</div>\n\t\t\t");
    },
    insertFellows: function insertFellows() {
      var _this4 = this;

      var fellows = this.people.fellows || false;

      if (fellows) {
        var peopleHTML = '';
        fellows.forEach(function (p) {
          peopleHTML += "<div class=\"person\">".concat(_this4.personMarkup(p), "</div>");
        });
        this.container.innerHTML += "\n\t\t\t\t\t<h3 class=\"team-header\">2020-21 Reporting Fellows</h3>\n\t\t\t\t\t<div class=\"team\">\n\t\t\t\t\t\t".concat(peopleHTML, "\n\t\t\t\t\t</div>\n\t\t\t\t");
      }
    },
    personMarkup: function personMarkup(person) {
      var name = person.name ? "<h3 class=\"name\">".concat(person.name, "</h3>") : '';
      var title = person.title ? "<span class=\"title\">".concat(person.title, "</span>") : '';
      var city = person.city ? "<span class=\"city meta\">".concat(person.city, "</span>") : '';
      var email = '';
      var twitter = '';

      if (person.contact) {
        if (person.contact.email) email = this.getContactLink('email', person.contact.email);
        if (person.contact.twitter) twitter = this.getContactLink('twitter', person.contact.twitter);
      }

      return "\n\t\t\t\t".concat(name, "\n\t\t\t\t").concat(title, "\n\t\t\t\t").concat(city, "\n\t\t\t\t<span class=\"contact\">\n\t\t\t\t\t").concat(email, "\n\t\t\t\t\t").concat(twitter, "\n\t\t\t\t</span>\n\t\t\t");
    },
    getContactLink: function getContactLink(platform, handle) {
      return "\n\t\t\t\t<span class=\"".concat(platform, " contact-btn social-icon\" role=\"link\" tabindex=\"0\" data-platform=\"").concat(platform, "\" data-handle=\"").concat(handle, "\">\n\t\t\t\t\t<svg><use xlink:href=\"#").concat(platform, "\"></use></svg>\n\t\t\t\t</span>\n\t\t\t");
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
    },
    peopleDefs: {
      'heads': {
        'sophie': {
          'name': 'Sophie Schmidt',
          'title': 'Founder & CEO',
          'contact': {
            'email': 'sophie@'
          }
        },
        'anup': {
          'name': 'Anup Kaphle',
          'title': 'Editor in Chief',
          'contact': {
            'email': 'anup@',
            'twitter': ''
          }
        },
        'michael': {
          'name': 'Michael Donohoe',
          'title': 'Head of Product',
          'contact': {
            'email': 'donohoe@',
            'twitter': ''
          }
        }
      },
      'team': [{
        'name': 'Siddhartha Mahanta',
        'title': 'Managing Editor',
        'city': 'New York City, USA',
        'contact': {
          'email': 'mahanta@'
        }
      }, {
        'name': 'Jessica Loudis',
        'title': 'Features Editor',
        'city': 'Berlin, Germany',
        'contact': {
          'email': 'jess@'
        }
      }, {
        'name': 'Tamerra Griffin',
        'title': 'Africa Editor',
        'city': 'Nairobi, Kenya',
        'contact': {
          'email': 'tamerra@'
        }
      }, {
        'name': 'Tekendra Parmar',
        'title': 'Reporter & Fact-Checking Lead',
        'city': 'New York City, USA',
        'contact': {
          'email': 'tekendra@'
        }
      }, {
        'name': 'Andrew Deck',
        'title': 'Reporter-researcher',
        'city': 'New York City, USA',
        'contact': {
          'email': 'andrew@'
        }
      }, {
        'name': 'Tori Elliott',
        'title': 'Reporter-Researcher',
        'city': 'New York City, USA',
        'contact': {
          'email': 'elliotv@'
        }
      }, {
        'name': 'Meaghan Tobin',
        'title': 'Reporter-Researcher',
        'city': 'New York City, USA',
        'contact': {
          'email': 'meaghan@'
        }
      }, {
        'name': 'Devi Lockwood',
        'title': 'Reporter-Researcher',
        'city': 'New York City, USA',
        'contact': {
          'email': 'devi@'
        }
      }, {
        'name': 'Eli Berger',
        'title': 'Chief of Staff',
        'city': 'New York City, USA',
        'contact': {
          'email': 'eli@'
        }
      }, {
        'name': 'Gabriel Boylan',
        'title': 'Audience Development Lead',
        'city': 'New York City, USA',
        'contact': {
          'email': 'gabriel.boylan@'
        }
      }, {
        'name': 'Anna Rasshivkina',
        'title': 'Senior Developer',
        'city': 'New York City, USA',
        'contact': {
          'email': 'anna@'
        }
      }, {
        'name': 'Jody Mak',
        'title': 'Product & Design Lead',
        'city': 'New York City, USA',
        'contact': {
          'email': 'jody@'
        }
      }],
      'fellows': [{
        'name': 'Lorem Ipsum',
        'city': 'Krakow, Poland',
        'contact': {
          'email': 'lorem@'
        }
      }, {
        'name': 'Dolor Sit',
        'city': 'Dubai, UAE',
        'contact': {
          'email': 'dolor@'
        }
      }, {
        'name': 'Amet Consecteteur',
        'city': 'Caracas, Venezuela',
        'contact': {
          'email': 'amet@'
        }
      }]
    }
  };
  AboutUs.init();
})();

},{}]},{},[1]);
