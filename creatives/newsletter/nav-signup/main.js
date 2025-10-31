/*
Global nav newsletter signup form
*/

const NavSignup = {
	init() {
		if (r.interaction) {
			this.run()
		} else {
			if (!r.interaction) {
				window.addEventListener('firstinteraction', () => { if (window.nlConfig) this.run() })
			}
			if (!window.nlConfig) {
				window.addEventListener('loadedNLConfig', () => { if (r.interaction) this.run() })
			}
		}
	},

	run() {
		this.insertNewsletterForm()
		this.initNewsletterForm()
	},

	insertNewsletterForm() {
		this.nlConfig = window.nlConfig['global']
		const markup = `
			<h5 class="stay-connected__subheader">
				Sign up for our newsletter
			</h5>
			<form data-newsletter-id="${this.nlConfig.id}" action="https://gmail.us20.list-manage.com/subscribe/post?u=c76200c89df50977d8e39d720&amp;id=${this.nlConfig.listId}" class="newsletter-form form form--short" method="post" data-location="Global Nav">
				<div class="newsletter-form__field form__field form__field--name">
					<label for="name-menu" aria-hidden="true">Name</label>
					<input aria-label="Name" id="name-menu" name="namenamefield-menu" type="text" autocomplete="name" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--body, white)'">
				</div>
				<div class="newsletter-form__field form__field form__field--email">
					<label for="email-menu" aria-label="Email" aria-hidden="true">Email</label>
					<input aria-label="Email" id="email-menu" name="email-menu" type="email" autocomplete="email" required="" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--body, white)'">
					<span class="form__field__error"></span>
				</div>
				<div class="newsletter-form__submit form__submit">
					<input class="form__submit__btn" type="submit" value="Sign Up">
					<input name="b_c76200c89df50977d8e39d720_b91e039431" tabindex="-1" value="" aria-hidden="true" type="hidden">
					<div class="newsletter-form__submit__success form__submit__success"></div>
				</div>
			</form>`
		const container = document.querySelector('.nav-signup')
		container.insertAdjacentHTML('beforeend', markup)
	},

	initNewsletterForm() {
		const form = document.querySelector('.nav-signup .newsletter-form')
		new NewsletterSignup(form)
	},
}
NavSignup.init()
