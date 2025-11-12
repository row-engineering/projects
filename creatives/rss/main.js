/*
RSS Feeds Promo for Articles
*/

const RSSPromo = {
	init() {
		if (_row.flags && (_row.flags.indexOf('hide-social-promo') > -1 || _row.flags.indexOf('hide-rss-promo') > -1)) {
			return
		}

		const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
		fetch(`${_row.cdn}/wp-content/projects/creatives/rss/style.css${cacheString}`).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style')
			styleElement.textContent = stylesheet
			document.head.append(styleElement)
		})

		if (r.interaction) {
			this.run()
		} else {
			window.addEventListener('firstinteraction', () => this.run())
		}

		window.addEventListener('inserted_article', (e) => this.run(e.detail.article))
	},

	run(article = document.body) {
		this.insert(article)
		this.trackViews(article)
	},

	insert(article) {
		const container = article.querySelector('div.placement.rss')
		if (container) {
      const markup = `
				<a class="rss-promo" href="/feed/latest/" target="_blank" data-action="click_rss_promo">
					<div class="rss-promo__content">
						<div class="rss-promo__logo">
              <img src="${_row.fastlyCDN}/projects/creatives/rss/assets/rss.png" aria-label="RSS icon" loading="lazy">
						</div>
						<div class="rss-promo__copy">
							Subscribe to our RSS feed and get the latest stories wherever you are.
						</div>
          </div>
          <svg class="rss-promo__arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--primary)" stroke-width="2"></path></svg>
				</a>
			`
      container.insertAdjacentHTML('beforeend', markup)
      container.style.display = 'block'
		}
	},

	trackViews(article) {
		const container = article.querySelector('.rss-promo')
		if (container) {
			const fireGAViewEvent = function (entries) {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						gtag('event', 'view_promo', {
							type: 'rss',
							referrer: document.referrer,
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
						type: 'rss',
						referrer: document.referrer,
						link_url: link.href,
						link_text: link.innerText
					})
				})
			})
		}
	}
}
RSSPromo.init()