/*
Personalized/Sustainer Donation Promo for Articles
*/

const PersonalizedPromo = {
	init() {
		const supportedTemplates = ['regular', 'medium', 'full', 'contributor']
		if ((_row.flags && (_row.flags.indexOf('hide-footer-promo') > -1)) || !supportedTemplates.includes(_row.template)) {
			return
		}

		const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
		fetch(`${_row.cdn}/wp-content/projects/creatives/donation/sustainer/style.css${cacheString}`).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})

		if (r.interaction) {
			this.run()
		} else {
			window.addEventListener('firstinteraction', () => this.run())
		}
	},

	run(article = document.body) {
		this.count = 0 // count of number of articles read in period to determine whether to display personalized promo
		this.isPersonalized = false
		this.header = 'Help us raise $30,000 by December 31.'

		this.checkPersonalization()
		this.insert(article)
	},

	checkPersonalization() {
		const history = JSON.parse(localStorage.getItem('row.article_history'))
		if (history && history.count >= 5) {
			const earliest = (new Date('January 1, 2025')).getTime()
			for (const week of history.weeks) {
				if (week.week >= earliest) {
					this.count += week.count
				} else {
					break
				}
			}
			if (this.count >= 5) {
				this.isPersonalized = true
				this.header = `You’ve read <span>${this.count} stories</span> from us this year.`
			}
		}
	},

	insert(article) {
		const container = article.querySelector('.personalized-membership.promo')
		if (container) {
			const link = `https://www.restofworld.org/donate/eoy-2025?utm_source=direct&utm_medium=article_promo_${this.isPersonalized ?  'personalized' : 'default'}&utm_campaign=eoy2025`
			const desc = this.isPersonalized ? 'Our independent reporting is powered by readers like you. We’re trying to raise $30,000 by Dec 31 so we can keep reporting on how AI and tech are shaping everyday life for people around the world. If you care about these stories, help us keep telling them.' : 'Help us report on how AI and technology are transforming lives worldwide. Your donation powers independent, nonprofit journalism that examines tech’s true global impact.'

			const markup = `
				<div class="sustainer_campaign${this.isPersonalized ? 'personalized' : 'default'}">
					<a class="sustainer_campaign-head" href="${link}" target="_parent">
						<h3 class="subhead">${this.header}</h3>
					</a>
					<a class="sustainer_campaign-body" href="${link}" target="_parent">
						<p>${desc}</p>
					</a>
					<div class="sustainer_campaign-bottom">
						<a class="sustainer_campaign-privacy-policy" href="/about/privacy-reading-activity/" target="_blank">
							<span>About this message</span>
						</a>
						<a class="button" href="${link}" target="_parent">
							<span>Support us</span>
						</a>
					</div>
				</div>
			`
			container.insertAdjacentHTML('beforeend', markup)
			const footerTextDonatePromo = article.querySelector('.post-footer__donate')
			if (footerTextDonatePromo) {
				footerTextDonatePromo.style.display = 'none'
			}

			this.trackViews(article)
		}
	},

	trackViews(article) {
		const container = article.querySelector('.sustainer_campaign')
		if (container) {
			const fireGAViewEvent = function (entries) {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						gtag('event', 'view_promo', {
							type: 'donor',
							count: this.count,
							type: this.isPersonalized ? 'Personalized' : 'Default',
						})
						const el = entry.target
						observer.unobserve(el)
					}
				})
			}
			const options = { rootMargin: '0px 0px 0px 0px', threshold: 0.5 }

			const observer = new IntersectionObserver(fireGAViewEvent.bind(this), options)
			observer.observe(container)

			const links = container.querySelectorAll('a')
			links.forEach((link) => {
				link.addEventListener('click', () => {
					gtag('event', 'click_promo', {
						type: 'donor',
						count: this.count,
						link_url: link.href,
						link_text: link.innerText.split(/[\n|\t]+/)[0],
						type: this.isPersonalized ? 'Personalized' : 'Default',
					})
				})
			})
		}
	}
}

PersonalizedPromo.init()