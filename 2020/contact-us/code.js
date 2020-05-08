console.log('Test 1');

var ContactUs = {

	init: function() {
		console.log('Contact Us');
		this.el = document.getElementById('row-contact-us') || false;
		if (this.el) {
			this.insertForm();
			this.addEvents();
		}
	},

	insertForm: function() {
		var html = [
			'<div class="feedback-box__content" id="feedback-box-content">',
				'<form class="feedback-box__form form" method="post">',
					'<div class="feedback-box__form-field form__field form__field--wide">',
						'<input name="contact-email" placeholder="Your email address" tabindex="0" style="background: transparent; height: 2em; font-size: 14px; width: 50%; min-width: 300px;">',
					'</div>',
					'<div class="feedback-box__form-field">',
						'<textarea name="contact-message" placeholder="Questions? Got a story idea? Found a bug? Share more here." tabindex="1" style="background: transparent; height: 8em; font-size: 14px;"></textarea>',
					'</div>',
					'<input name="contact-source" type="hidden" value="contact-us">',
					'<button class="form__submit" type="submit" tabindex="2" disabled="" style="margin-top: 6px;">Send</button>',
				'</form>',
			'</div>'
		].join('');
		this.el.innerHTML = html;
	},

	send ( el ) {
		var formEls = this.el.querySelectorAll('textarea, input');
		var len = formEls.length;
		if (len > 0) {
			var self = this;
			var http = new XMLHttpRequest();
			var params = [];
			for (var i = 0; i < len; i++) {
				params.push( formEls[i].name + '=' + formEls[i].value );
			}
			http.open('POST', '/wp-content/projects/2020/contact-us/send.php', true);
			http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
			http.onreadystatechange = function() {
				if (http.readyState === 4 && http.status === 200) {
					self.afterSubmission( http.responseText );
				}
			}
			http.send( params.join('&') );
		}
	},

	afterSubmission ( responseText ) {
		console.log('afterSubmission', responseText );
		var response = JSON.parse( responseText ) || {};
		if (response.status) {
			if (response.status == 200) {
				document.getElementById('row-contact-us').innerHTML = '<h4>Got it, thanks.</h4>';
			} else {
				console.log(response);
			}
		}
	},

	addEvents ( el ) {
		var self = this;
		var sendEl = this.el.querySelector('[type="submit"]') || false;
		var inputEl = this.el.querySelector('input') || false;
		var textareaEl = this.el.querySelector('textarea') || false;

		inputEl.addEventListener('keyup', event => {
			self.toggleSubmit( inputEl, textareaEl );
		});

		textareaEl.addEventListener('keyup', event => {
			self.toggleSubmit( inputEl, textareaEl );
		});

		sendEl.addEventListener('click', function(e) {
			self.send( el );
			e.preventDefault();
			return false;
		}, false);
	},

	toggleSubmit: function(inputEl, textareaEl) {
		var isValidEmail = this.validateEmail( inputEl.value );
		var button = this.el.querySelector('button');
		if (textareaEl.value.length > 3 && isValidEmail) {
			button.removeAttribute('disabled');
		} else {
			button.setAttribute('disabled', 'true');
		}
	},

 	validateEmail: function (email) {
        var re = /\S+@\S+\.\S+/;
        return re.test(email);
    }
};
ContactUs.init();