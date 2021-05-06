var ContactUs = {

	init: function() {
		console.log('Contact Us');
		this.el = document.getElementById('row-contact-us')
		this.heading = document.querySelector('.page-heading')
		this.createNav()
		if (this.el) {
			this.insertForm();
			this.addEvents();
		}
	},

	createNav() {
		if (this.heading) {
			this.heading.insertAdjacentHTML('afterend', '<nav class="about-nav"></nav>')

			const menu = document.querySelector('#menu-about-pages')
			const nav = document.querySelector('.about-nav')
			const headingText = document.querySelector('h1').innerText

			nav && nav.insertAdjacentHTML(
				'afterbegin',
				`<h3 class="visible-hed" aria-hidden="true">${headingText}</h3>
				 <button class="menu-button" type="button" aria-label="toggle menu">
					 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
						 <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
					 </svg>
				 </button>
				`
			)
			nav && menu && nav.insertAdjacentElement('beforeend', menu)

			const button = document.querySelector('.about-nav .menu-button')

			if (button) {
				button.addEventListener('click', (e) => {
					if (window.matchMedia('(max-width: 768px)').matches) {
						e.currentTarget.nextElementSibling.classList.toggle('expanded')
						if (e.currentTarget.nextElementSibling.classList.contains('expanded')) {
							e.currentTarget.children[0].style.transform = 'rotate(180deg)'
						} else {
							e.currentTarget.children[0].style.transform = 'rotate(0deg)'
						}
					}
				})
			}
		}
	},

	insertForm: function() {
		var html = [
			'<div class="feedback-box__content" id="feedback-box-content">',
				'<form class="feedback-box__form form form--long" method="post">',
					'<div class="feedback-box__form-field form__field">',
						'<label for="contact-email">Your email address</label>',
						'<input name="contact-email" tabindex="0" style="background-image:none;" onfocus="this.style.zIndex=\'3\'" onblur="if (this.value===\'\') { this.style.zIndex=\'1\' }">',
					'</div>',
					'<div class="feedback-box__form-field form__field form__textarea--md">',
						'<label for="contact-message">Questions? Got a story idea? Found a bug? Share more here.</label>',
						'<textarea name="contact-message" tabindex="1"  style="background-image:none;" onfocus="this.style.zIndex=\'3\'" onblur="if (this.value===\'\') { this.style.zIndex=\'1\' }"></textarea>',
					'</div>',
					'<input name="contact-source" type="hidden" value="contact-us">',
					'<button class="form__submit__btn" type="submit" tabindex="2" disabled="" style="margin-top: 6px;">Send</button>',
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
			http.open('POST', '/wp-content/projects/code/contact-us/send.php', true);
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
		var response = JSON.parse( responseText ) || {};
		if (response.status) {
			if (response.status === 200) {
				document.getElementById('row-contact-us').innerHTML = '<h3>Got it, thanks.</h3>';
				this.congrats();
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
	},
	
	congrats: function () {

		var canvas = document.createElement('canvas');
		canvas.id = 'camnvas';
		canvas.style = [
			'overflow-x: hidden;',
			'width: 100%;',
			'margin: 0;',
			'position: fixed;',
			'top: 0;',
			'z-index: -50;',
		].join('');

		var targetEl = document.querySelector('main.main');
		targetEl.style = [
			'z-index: 100;',
    		'position: relative;',
		].join('');
		targetEl.parentNode.insertBefore(canvas, targetEl);

		var W = window.innerWidth;
		var H = window.innerHeight;
		var context = canvas.getContext('2d');
		var maxConfettis = 150;
		var particles = [];
		var possibleColors = [
			'DodgerBlue', 'OliveDrab', 'Gold',
			'Pink', 'SlateBlue', 'LightBlue',
			'Gold', 'Violet', 'PaleGreen',
			'SteelBlue', 'SandyBrown', 'Chocolate',
			'Crimson'
		];

		function randomFromTo(from, to) {
			return Math.floor(Math.random() * (to - from + 1) + from);
		}

		function confettiParticle() {
			this.x = Math.random() * W; // x
			this.y = Math.random() * H - H; // y
			this.r = randomFromTo(11, 33); // radius
			this.d = Math.random() * maxConfettis + 11;
			this.color = possibleColors[Math.floor(Math.random() * possibleColors.length)];
			this.tilt = Math.floor(Math.random() * 33) - 11;
			this.tiltAngleIncremental = Math.random() * 0.07 + 0.05;
			this.tiltAngle = 0;
	
			this.draw = function() {
				context.beginPath();
				context.lineWidth = this.r / 2;
				context.strokeStyle = this.color;
				context.moveTo(this.x + this.tilt + this.r / 3, this.y);
				context.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 5);
				return context.stroke();
			};
		}
	
		function Draw() {
			var results = [];
			requestAnimationFrame(Draw);
			context.clearRect(0, 0, W, window.innerHeight);
			for (var i = 0; i < maxConfettis; i++) {
				results.push(particles[i].draw());
			}
			var particle = {};
			var remainingFlakes = 0;
			for (var i = 0; i < maxConfettis; i++) {
				particle = particles[i];
	
				particle.tiltAngle += particle.tiltAngleIncremental;
				particle.y += (Math.cos(particle.d) + 3 + particle.r / 2) / 2;
				particle.tilt = Math.sin(particle.tiltAngle - i / 3) * 15;
				if (particle.y <= H) remainingFlakes++;
				if (particle.x > W + 30 || particle.x < -30 || particle.y > H) {
				particle.x = Math.random() * W;
				particle.y = -30;
				particle.tilt = Math.floor(Math.random() * 10) - 20;
				}
			}
			return results;
		}
	
		window.addEventListener(
			'resize',
			function() {
				W = window.innerWidth;
				H = window.innerHeight;
				canvas.width = window.innerWidth;
				canvas.height = window.innerHeight;
			},
			false
		);
		for (var i = 0; i < maxConfettis; i++) {
			particles.push(new confettiParticle());
		}
		canvas.width = W;
		canvas.height = H;
		Draw();
	}
};
ContactUs.init();