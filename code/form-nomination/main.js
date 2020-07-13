(function() {
	var NominationForm = {
		init() {
			this.form = document.getElementById('nomination-form');
			if (!this.form) return
			this.fields = this.form.querySelectorAll('input[type="text"], textarea, select');
			this.submitBtn = this.form.querySelector('.nomination-form__submit input')
			this.addEventListeners()
		},

		addEventListeners() {
			// adjust height of fields if content is taller than textarea
			const textareas = document.querySelectorAll('.nomination-form__field textarea');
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
				NominationForm.validateForm();
			});
		},

		validateForm() {
			let params = [];
			let valid = true

			for (let i = 0, l = NominationForm.fields.length; i < l; i++) {
				const field = NominationForm.fields[i]
				if (field.value === '' && field.name !== 'visual') {
					field.parentElement.classList.add('form__field--invalid')
					valid = false
				} else {
					params.push( field.name + '=' + field.value );
				}
			}

			if (valid) {
				params = params.join('&') + '&submit=Submit';
				NominationForm.send(params)
				NominationForm.submitBtn.disabled = true
			} else {
				NominationForm.missingFieldsMsg(true)
				NominationForm.addInvalidListeners()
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
							NominationForm.missingFieldsMsg(false)
						} else {
							NominationForm.missingFieldsMsg(true)
						}
					}
				})
			}
		},

		send(params) {
			let http = new XMLHttpRequest();
			http.open('POST', '/wp-content/projects/code/form-nomination/send.php', true);
			http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
			http.onreadystatechange = function() {
				if (http.readyState === 4 && http.status === 200) {
					NominationForm.afterSubmission( http.responseText );
				}
			}
			http.send(params);
		},

		missingFieldsMsg(visible) {
			document.querySelector('.form__submit__error').innerText = visible ? 'Please check required fields' : ''
		},

		afterSubmission(response) {
			response = JSON.parse(response)
			const message = response.message ? response.message : 'We tried to submit your nomination but something went wrong. Please contact us at <a href="mailto:hello@restofworld.org?subject=PITCH">hello@restofworld.org</a>.'
			document.querySelector('.nomination-form__submit__success').innerText = message
			NominationForm.submitBtn.value = 'Submitted'
			setTimeout(() => NominationForm.submitBtn.disabled = false, 1000)
		}
	}

	NominationForm.init()
})()