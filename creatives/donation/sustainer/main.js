/*
Personalized/Sustainer Donation Promo for Articles
*/

const PersonalizedPromo = {
	init() {
		const supportedTemplates = ['regular', 'medium', 'full', 'contributor']
		if ((_row.flags && (_row.flags.indexOf('hide-footer-promo') > -1)) || !supportedTemplates.includes(_row.template)) {
			return
		}

		const cacheString = window._row && window._row.cacheKey && window._row.cacheKey.projects ? '?cache=' + _row.cacheKey.projects : ''
		fetch(_row.cdn + '/wp-content/projects/creatives/donation/sustainer/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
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
		this.header = 'Support independent, nonprofit journalism'
		this.isPersonalized = false
		this.count = 0 // count of number of articles read in period. 0 on non-personalized promo
		this.checkPersonalization()

		this.insert(article)
	},

	checkPersonalization() {
		const history = JSON.parse(localStorage.getItem('row.article_history'))
		if (history && history.count >= 3) {
			let earliest = new Date();
			earliest.setDate(earliest.getDate() - 84); // set back 12 weeks
			earliest = earliest.getTime()
			let since = 0
			for (const week of history.weeks) {
				if (earliest <= week.week) { // check dates no earlier than 12 weeks
					this.count += week.count
					since = week.week
				} else {
					break
				}
			}
			if (this.count >= 3) {
				const timeDiff = new Date().getTime() - since;
				const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
				const weekDiff = Math.ceil(daysDiff / 7);
				const timeString = (weekDiff % 4 === 0) ? (`${weekDiff / 4 === 1 ? 'month' : weekDiff / 4 + ' months'}`) : ((weekDiff === 1) ? 'week' : weekDiff + ' weeks')
				this.isPersonalized = true
				this.header = `You have read <span>${this.count} stories</span> from us in the last <span>${timeString}</span>.`
			}
		}
	},

	insert(article) {
		const container = article.querySelector('.personalized-membership.promo')
		if (container) {
			const markup = `
			<div class="sustainer_campaign${this.isPersonalized ? ' personalized' : ''}">
				<a
				href="https://www.restofworld.org/donate/sustainer25?utm_source=direct&utm_medium=${this.isPersonalized ? 'article_promo_personalized' : 'article_promo_default'}&utm_campaign=2025sustainer_campaign"
				target="_parent"
				class="sustainer_campaign-head">
					<h3 class="subhead">${this.header}</h3>
				</a>
				<a
					href="https://www.restofworld.org/donate/sustainer25?utm_source=direct&utm_medium=${this.isPersonalized ? 'article_promo_personalized' : 'article_promo_default'}&utm_campaign=2025sustainer_campaign"
					target="_parent"
					class="sustainer_campaign-body">
					<p>
						${this.isPersonalized ? 'We rely on readers like you to support our independent, nonprofit tech journalism. A small monthly donation directly supports our writers, editors, and fact-checkers—ensuring vital global tech stories remain independent and accessible to all. If our work matters to you, help sustain it today.' : 'Join a community of readers who value in-depth and impactful tech reporting. A monthly donation directly supports our writers, editors, fact-checkers, and designers—bringing untold global tech stories to light. Support journalism that makes a difference.'}
					</p>
				</a>
				<div class="sustainer_campaign-bottom">
					<a
						target="_blank"
						class="sustainer_campaign-privacy-policy"
						href="/about/privacy-reading-activity/">
						<span>About this message</span>
					</a>
					<a
						class="button"
						target="_parent"
						href="https://www.restofworld.org/donate/sustainer25?utm_source=direct&utm_medium=${this.isPersonalized ? 'article_promo_personalized' : 'article_promo_default'}&utm_campaign=2025sustainer_campaign">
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