/*
WhatsApp Promo for Articles
*/

const WhatsAppPromo = {
	init() {
		if (r.isMobile()) {
			if (_row.flags && (_row.flags.indexOf('hide-social-promo') > -1 || _row.flags.indexOf('hide-telegram-promo') > -1)) {
				return
			}
			const cacheString = window._row && window._row.cacheKey && window._row.cacheKey.projects ? '?cache=' + _row.cacheKey.projects : ''
			fetch('/wp-content/projects/creatives/whatsapp/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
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
		this.insert(article)
		this.trackViews(article)
	},

	insert(article) {
		this.currentArticle = document.querySelector('article.post:last-of-type')
		const container = article.querySelector('div.placement.whatsapp')
		if (container) {
			const markup = `
				<a class="whatsapp-promo" href="https://www.whatsapp.com/channel/0029VaEyYMH5kg766q2xVC29" target="_blank" data-action="click_whatsapp_promo">
					<div class="whatsapp-promo__content">
						<div class="whatsapp-promo__logo whatsapp-promo__logo">
              <img src="${_row.fastlyCDN}/projects/creatives/whatsapp/assets/whatsapp.png" aria-label="WhatsApp logo" loading="lazy">
						</div>
						<div class="whatsapp-promo__copy">
            Join our WhatsApp channel to follow our biggest stories.
						</div>
          </div>
          <svg class="whatsapp-promo__arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--primary)" stroke-width="2"></path></svg>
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
					gtag('event', `view_promo`, {
						type: 'whatsapp',
						non_interaction: true
					})
					const el = entry.target
					observer.unobserve(el)
				})
			}
			const observer = new IntersectionObserver((entries) => fireGAViewEvent(entries))
			observer.observe(container)

			const links = container.querySelectorAll('a')
			links.forEach((link) => {
				link.addEventListener('click', () => {
					gtag('event', 'click_promo', {
						type: 'whatsapp',
						link_url: link.href,
						link_text: link.innerText
					})
				})
			})
		}
	}
}

WhatsAppPromo.init()