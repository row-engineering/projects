/*
Telegram Promo for Articles
*/

const TelegramPromo = {
	init() {
		if (r.isMobile()) {
			if (_row.flags && (_row.flags.indexOf('hide-social-promo') > -1 || _row.flags.indexOf('hide-telegram-promo') > -1)) {
				return
			}
			const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
			fetch(`${_row.cdn}/wp-content/projects/creatives/telegram/style.css${cacheString}`).then(response => response.text()).then(stylesheet => {
				var styleElement = document.createElement('style');
				styleElement.textContent = stylesheet;
				document.head.append(styleElement);
			})
	
			if (r.interaction) {
				this.run()
			} else {
				window.addEventListener('firstinteraction', () => this.run())
			}

			window.addEventListener('inserted_article', (e) => this.run(e.detail.article))
		}
	},

	run(article = document.body) {
		this.version = Math.random() < 0.5 ? 'logo' : 'duck'

		this.insert(article)
		this.trackViews(article)
	},

	insert(article) {
		const container = article.querySelector('div.placement.telegram')
		if (container) {
      const imgSrc = `${_row.fastlyCDN}/projects/creatives/telegram/assets/${this.version === 'duck' ? 'telegram-duck.gif' : 'telegram.png'}`
      const imgAlt = this.version === 'duck' ? 'Cute GIF of the Telegram duck throwing a paper airplane' : 'Telegram logo'
      const externalLink = `https://restofworld.org/go/${this.version === 'duck' ? 'telegram-duck' : 'telegram-icon'}`
      const markup = `
				<a class="telegram-promo" href="${externalLink}" target="_blank" data-version="${this.version}" data-action="click_telegram_promo">
					<div class="telegram-promo__content">
						<div class="telegram-promo__logo telegram-promo__logo--${this.version}">
              <img src="${imgSrc}" aria-label="${imgAlt}" loading="lazy">
						</div>
						<div class="telegram-promo__copy">
							Follow us on Telegram and get our stories wherever you are.
						</div>
          </div>
          <svg class="telegram-promo__arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--primary)" stroke-width="2"></path></svg>
				</a>
			`
      container.insertAdjacentHTML('beforeend', markup)
      container.style.display = 'block'
		}
	},

	trackViews(article) {
		const container = article.querySelector('.whatsapp-promo')
		if (container) {
			const fireGAViewEvent = function (entries) {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						gtag('event', 'view_promo', {
							type: 'telegram',
							non_interaction: true
						})
						observer.unobserve(entry.target)
					}
				})
			}
			const observer = new IntersectionObserver((entries) => fireGAViewEvent(entries))
			observer.observe(container)

			const links = container.querySelectorAll('a')
			links.forEach((link) => {
				link.addEventListener('click', () => {
					gtag('event', 'click_promo', {
						type: 'telegram',
						link_url: link.href,
						link_text: link.innerText
					})
				})
			})
		}
	}
}
TelegramPromo.init()