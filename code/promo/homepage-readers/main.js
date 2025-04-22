(function() {
	const ReaderPromo = {
		init() {
			this.container = document.getElementById('freeform-reader-promo')
			if (!this.container) {
				return
			}

			this.insertPromo()
		},

		insertPromo() {
			const promoHTML = `
				<div class="readers-promo">
					<div class="readers-promo__container">
						<h5>Our stories are trusted by readers across the tech industry</h5>
						<picture class="image unloaded">
							<source media="(min-width: 768px)" srcset="${_row.fastlyCDN}/projects/code/promo/homepage-readers/assets/companies-desktop.webp">
							<source srcset="${_row.fastlyCDN}/projects/code/promo/homepage-readers/assets/companies-mobile.webp">
							<img src="${_row.fastlyCDN}/projects/code/promo/homepage-readers/assets/companies-desktop.webp" alt="Logos from common companies where our readers work: Meta, Microsoft, Amazon, Open AI, Nvidia, GitHub, ByteDance, TSMC" loading="lazy">
						</picture>
						<p>Receive the next story they read in your inbox</p>
						<form data-newsletter-id="global" data-action="subscribe_global" class="newsletter-form form form--short form--flex newsletter-form--confetti" action="https://restofworld.us20.list-manage.com/subscribe/post?u=c76200c89df50977d8e39d720&amp;id=b91e039431" method="post" data-location="Homepage Logos">
							<div class="newsletter-form__field form__field form__field--email">
								<label for="email-hp" aria-label="Email" aria-hidden="true">Email</label>
								<input aria-label="Email" id="email-hp" name="email-hp" type="email" autocomplete="email" required="" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--body, white)'" style="background: transparent;">
								<div data-lastpass-icon-root="" style="position: relative !important; height: 0px !important; width: 0px !important; float: left !important;"></div><span class="form__field__error"></span>
							</div>
							<div class="newsletter-form__submit form__submit">
								<input class="form__submit__btn" type="submit" value="Subscribe">
								<input name="b_c76200c89df50977d8e39d720_b91e039431" tabindex="-1" value="" aria-hidden="true" type="hidden">
								<div class="newsletter-form__submit__success form__submit__success"></div>
							</div>
						</form>
					</div>
				</div>
			`
			this.container.insertAdjacentHTML('afterbegin', promoHTML)
		}
	}

	window.addEventListener('DOMContentLoaded', () => {
		ReaderPromo.init()
	})
}())