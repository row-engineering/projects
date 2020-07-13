(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

(function () {
  var NominationForm = {
    init: function init() {
      this.form = document.getElementById('nomination-form');
      if (!this.form) return;
      this.fields = this.form.querySelectorAll('input[type="text"], textarea, select');
      this.submitBtn = this.form.querySelector('.nomination-form__submit input');
      this.addEventListeners();
    },
    addEventListeners: function addEventListeners() {
      // adjust height of fields if content is taller than textarea
      var textareas = document.querySelectorAll('.nomination-form__field textarea');

      for (var i = 0, l = textareas.length; i < l; i++) {
        textareas[i].addEventListener('keyup', function () {
          if (this.scrollHeight > this.clientHeight) {
            this.style.height = this.scrollHeight + 'px';
          }
        });
      } // validate on submit


      this.form.addEventListener('submit', function (e) {
        e.preventDefault();
        NominationForm.validateForm();
      });
    },
    validateForm: function validateForm() {
      var params = [];
      var valid = true;

      for (var i = 0, l = NominationForm.fields.length; i < l; i++) {
        var field = NominationForm.fields[i];

        if (field.value === '' && field.name !== 'visual') {
          field.parentElement.classList.add('form__field--invalid');
          valid = false;
        } else {
          params.push(field.name + '=' + field.value);
        }
      }

      if (valid) {
        params = params.join('&') + '&submit=Submit';
        NominationForm.send(params);
        NominationForm.submitBtn.disabled = true;
      } else {
        NominationForm.missingFieldsMsg(true);
        NominationForm.addInvalidListeners();
      }
    },
    addInvalidListeners: function addInvalidListeners() {
      var invalidEls = document.querySelectorAll('.form__field--invalid input, .form__field--invalid textarea');

      for (var i = 0, l = invalidEls.length; i < l; i++) {
        var el = invalidEls[i]; // remove '*required' flag once user starts typing

        el.addEventListener('keyup', function (e) {
          if (e.currentTarget.value !== '') {
            e.currentTarget.parentElement.classList.remove('form__field--invalid');
          }
        }); // once they click out of the field, then check again whether it's empty

        el.addEventListener('blur', function (e) {
          // empty? re-add the '*required' flag
          if (e.currentTarget.value === '') {
            e.currentTarget.parentElement.classList.add('form__field--invalid');
          } else {
            // filled in? see if there are any other invalid fields remaining.
            // if not, clear the error message at the bottom of the form
            if (document.querySelectorAll('.form__field--invalid').length === 0) {
              NominationForm.missingFieldsMsg(false);
            } else {
              NominationForm.missingFieldsMsg(true);
            }
          }
        });
      }
    },
    send: function send(params) {
      var http = new XMLHttpRequest();
      http.open('POST', '/wp-content/projects/code/form-nomination/send.php', true);
      http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');

      http.onreadystatechange = function () {
        if (http.readyState === 4 && http.status === 200) {
          NominationForm.afterSubmission(http.responseText);
        }
      };

      http.send(params);
    },
    missingFieldsMsg: function missingFieldsMsg(visible) {
      document.querySelector('.form__submit__error').innerText = visible ? 'Please check required fields' : '';
    },
    afterSubmission: function afterSubmission(response) {
      response = JSON.parse(response);
      var message = response.message ? response.message : 'We tried to submit your nomination but something went wrong. Please contact us at <a href="mailto:hello@restofworld.org?subject=PITCH">hello@restofworld.org</a>.';
      document.querySelector('.nomination-form__submit__success').innerText = message;
      NominationForm.submitBtn.value = 'Submitted';
      setTimeout(function () {
        return NominationForm.submitBtn.disabled = false;
      }, 1000);
    }
  };
  NominationForm.init();
})();

},{}]},{},[1]);
