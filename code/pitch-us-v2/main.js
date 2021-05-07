(function() {
	var PitchUs = {
		init() {
			this.form = document.getElementById('pitch-form');
			this.heading = document.querySelector('.page-heading')
			this.createNav()
			
			if (!this.form) return
			
			this.fields = this.form.querySelectorAll('input[type="text"], textarea');
			this.submitBtn = this.form.querySelector('.pitch-form__submit input')

			this.addEventListeners()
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

		addEventListeners() {
			// adjust height of fields if content is taller than textarea
			const textareas = document.querySelectorAll('.pitch-form__field textarea');
			for (let i = 0, l = textareas.length; i < l; i++) {
				textareas[i].addEventListener('keyup', function() {
					if (this.scrollHeight > this.clientHeight) {
						this.style.height = (this.scrollHeight) + 'px'
					}
				})
			}

			// validate on submit
			this.form.addEventListener('submit', function(e) {
				e.preventDefault();
				PitchForm.validateForm();
			});
		},

		validateForm() {
			let params = [];
			let valid = true

			for (let i = 0, l = PitchForm.fields.length; i < l; i++) {
				const field = PitchForm.fields[i]

				if ( field.value === '' && field.name !== 'visual' && !field.getAttribute('data-optional') ) {
					field.parentElement.classList.add('form__field--invalid')
					valid = false
				} else {
					params.push( field.name + '=' + field.value );
				}
			}

			if (valid) {
				params = params.join('&') + '&submit=Submit';
				PitchForm.send(params)
				PitchForm.submitBtn.disabled = true
			} else {
				PitchForm.missingFieldsMsg(true)
				PitchForm.addInvalidListeners()
			}
		},

		addInvalidListeners() {
			const invalidEls = document.querySelectorAll('.form__field--invalid input, .form__field--invalid textarea')
			for (var i = 0, l = invalidEls.length; i < l; i++) {
				const el = invalidEls[i]

				// remove '*required' flag once user starts typing
				el.addEventListener('keyup', (e) => {
					if (e.currentTarget.value !== '') {
						e.currentTarget.parentElement.classList.remove('form__field--invalid')
					}
				})

				// once they click out of the field, then check again whether it's empty
				el.addEventListener('blur', (e) => {
					// empty? re-add the '*required' flag
					if (e.currentTarget.value === '') {
						e.currentTarget.parentElement.classList.add('form__field--invalid')
					} else {
						// filled in? see if there are any other invalid fields remaining.
						// if not, clear the error message at the bottom of the form
						if (document.querySelectorAll('.form__field--invalid').length === 0) {
							PitchForm.missingFieldsMsg(false)
						} else {
							PitchForm.missingFieldsMsg(true)
						}
					}
				})
			}
		},

		send(params) {
			let http = new XMLHttpRequest();

			http.open('POST', '/wp-content/projects/code/pitch-form/send.php', true);
			http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
			http.onreadystatechange = function() {
				if (http.readyState === 4 && http.status === 200) {
					PitchForm.afterSubmission( http.responseText );
				}
			}
			http.send(params);
		},

		missingFieldsMsg(visible) {
			document.querySelector('.form__submit__error').innerText = visible ? 'Please check required fields' : ''
		},

		afterSubmission(response) {
			response = JSON.parse(response)
			const message = response.message ? response.message : 'We tried to submit your pitch but something went wrong. Please contact us at <a href="mailto:hello@restofworld.org?subject=PITCH">hello@restofworld.org</a>.'
			document.querySelector('.pitch-form__submit__success').innerText = message
			PitchForm.submitBtn.value = 'Submitted'
			setTimeout(() => PitchForm.submitBtn.disabled = false, 1000)
		}
	}

	PitchUs.init()
})()